import { useRef, useEffect } from 'react';

const STAR_COUNT = 180;
const SHOOTING_STAR_INTERVAL = 4000; // ms between shooting stars

function randomBetween(a, b) {
  return a + Math.random() * (b - a);
}

function createStar(W, H) {
  const layer = Math.random() < 0.4 ? 'near' : 'far'; // 40% near, 60% far
  return {
    x: Math.random() * W,
    y: Math.random() * H,
    radius: layer === 'near' ? randomBetween(0.8, 2.2) : randomBetween(0.3, 1.0),
    drift: randomBetween(0.02, layer === 'near' ? 0.12 : 0.05),
    twinkleSpeed: randomBetween(0.005, 0.02),
    twinklePhase: Math.random() * Math.PI * 2,
    baseOpacity: layer === 'near' ? randomBetween(0.5, 1.0) : randomBetween(0.15, 0.55),
    opacity: 0.8,
    layer,
    // Parallax weight — near stars move more with mouse
    parallaxWeight: layer === 'near' ? randomBetween(0.02, 0.06) : randomBetween(0.005, 0.015),
  };
}

function createShootingStar(W, H) {
  const angle = randomBetween(10, 40); // degrees
  const rad = (angle * Math.PI) / 180;
  return {
    x: randomBetween(0, W * 0.8),
    y: randomBetween(0, H * 0.3),
    length: randomBetween(80, 220),
    speed: randomBetween(12, 22),
    opacity: 1,
    angle: rad,
    vx: Math.cos(rad),
    vy: Math.sin(rad),
    alive: true,
  };
}

export default function StarBackground() {
  const canvasRef = useRef(null);
  const starsRef = useRef([]);
  const shootingRef = useRef([]);
  const mouseRef = useRef({ x: 0, y: 0 });
  const animFrameRef = useRef(null);
  const timeRef = useRef(0);
  const shootTimerRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      // Regenerate stars on resize
      starsRef.current = Array.from({ length: STAR_COUNT }, () =>
        createStar(canvas.width, canvas.height)
      );
    };

    resize();
    window.addEventListener('resize', resize);

    // Mouse parallax tracker
    const onMouseMove = (e) => {
      // Normalize -0.5 → 0.5
      mouseRef.current = {
        x: e.clientX / window.innerWidth - 0.5,
        y: e.clientY / window.innerHeight - 0.5,
      };
    };
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    // Periodic shooting star spawner
    const spawnShooter = () => {
      shootingRef.current.push(createShootingStar(canvas.width, canvas.height));
      shootTimerRef.current = setTimeout(spawnShooter, randomBetween(SHOOTING_STAR_INTERVAL * 0.6, SHOOTING_STAR_INTERVAL * 1.4));
    };
    shootTimerRef.current = setTimeout(spawnShooter, 2000);

    // ── DRAW LOOP ──
    const draw = () => {
      const W = canvas.width;
      const H = canvas.height;
      timeRef.current += 1;

      // Clear with deep-space gradient background
      ctx.clearRect(0, 0, W, H);
      const bg = ctx.createRadialGradient(W / 2, H * 0.4, 0, W / 2, H * 0.4, Math.max(W, H) * 0.8);
      bg.addColorStop(0, '#0d0520');
      bg.addColorStop(0.5, '#060010');
      bg.addColorStop(1, '#020008');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      // ── Draw stars ──
      starsRef.current.forEach((s) => {
        // Drift upward slowly, reset at top
        s.y -= s.drift;
        if (s.y < -2) { s.y = H + 2; s.x = Math.random() * W; }

        // Twinkle
        s.opacity = s.baseOpacity + Math.sin(timeRef.current * s.twinkleSpeed + s.twinklePhase) * 0.25;
        s.opacity = Math.max(0, Math.min(1, s.opacity));

        // Parallax offset
        const px = s.x + mx * s.parallaxWeight * W;
        const py = s.y + my * s.parallaxWeight * H;

        // Draw glow for near-layer stars
        if (s.layer === 'near') {
          const grd = ctx.createRadialGradient(px, py, 0, px, py, s.radius * 4);
          grd.addColorStop(0, `rgba(200,180,255,${s.opacity * 0.6})`);
          grd.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.beginPath();
          ctx.arc(px, py, s.radius * 4, 0, Math.PI * 2);
          ctx.fillStyle = grd;
          ctx.fill();
        }

        // Draw star core
        ctx.beginPath();
        ctx.arc(px, py, s.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(230,220,255,${s.opacity})`;
        ctx.fill();
      });

      // ── Draw shooting stars ──
      shootingRef.current = shootingRef.current.filter((ss) => ss.alive);
      shootingRef.current.forEach((ss) => {
        ss.x += ss.vx * ss.speed;
        ss.y += ss.vy * ss.speed;
        ss.opacity -= 0.022;
        if (ss.opacity <= 0) { ss.alive = false; return; }

        const tailX = ss.x - ss.vx * ss.length;
        const tailY = ss.y - ss.vy * ss.length;

        const grad = ctx.createLinearGradient(tailX, tailY, ss.x, ss.y);
        grad.addColorStop(0, `rgba(255,255,255,0)`);
        grad.addColorStop(0.6, `rgba(200,180,255,${ss.opacity * 0.6})`);
        grad.addColorStop(1, `rgba(255,255,255,${ss.opacity})`);

        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(ss.x, ss.y);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.5;
        ctx.lineCap = 'round';
        ctx.stroke();

        // Head flare
        ctx.beginPath();
        ctx.arc(ss.x, ss.y, 1.8, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${ss.opacity})`;
        ctx.fill();
      });

      animFrameRef.current = requestAnimationFrame(draw);
    };

    animFrameRef.current = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(animFrameRef.current);
      clearTimeout(shootTimerRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 0 }}
    />
  );
}
