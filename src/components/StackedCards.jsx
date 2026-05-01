import React, { useRef, useState, useCallback, useEffect } from 'react';
import { motion, useMotionValue, useTransform, animate } from 'framer-motion';

/* ─────────────────────────────────────────────────────────────────────────────
   STACKED CARDS
   • images   : array of { src, alt }
   • colors   : [string] – glow accent colours from the project
   • glowIntensity: number
   ───────────────────────────────────────────────────────────────────────────── */

// Per-slot layout config for up to 3 cards
const SLOT_CONFIG = [
  // Front
  { rotateZ: -2,  x:   0,  y:   0,  scale: 1,    zIndex: 30, opacity: 1,    blur: 0   },
  // Middle
  { rotateZ:  6,  x:  38,  y: -28,  scale: 0.91,  zIndex: 20, opacity: 0.72, blur: 2.5 },
  // Back
  { rotateZ: 13,  x:  72,  y: -54,  scale: 0.82,  zIndex: 10, opacity: 0.48, blur: 6   },
];

// Spring preset – elastic, premium feel
const SPRING = { type: 'spring', stiffness: 280, damping: 26, mass: 0.8 };

/* ─── Single draggable / clickable card ──────────────────────────────────────*/
function Card({ image, slotIndex, totalCards, glowColor, onBringToFront, isDragging, setIsDragging }) {
  const cfg    = SLOT_CONFIG[Math.min(slotIndex, SLOT_CONFIG.length - 1)];
  const cardRef = useRef(null);
  const dragX  = useMotionValue(0);
  const dragY  = useMotionValue(0);

  // Mouse-tilt parallax (only for the front card)
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const rotateYVal = useTransform(tiltX, [-150, 150], [-12, 12]);
  const rotateXVal = useTransform(tiltY, [-150, 150],  [10, -10]);

  const handleMouseMove = useCallback((e) => {
    if (slotIndex !== 0) return;
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    tiltX.set(e.clientX - rect.left - rect.width / 2);
    tiltY.set(e.clientY - rect.top  - rect.height / 2);
  }, [slotIndex]);

  const handleMouseLeave = useCallback(() => {
    animate(tiltX, 0, { ...SPRING });
    animate(tiltY, 0, { ...SPRING });
  }, []);

  // Drag threshold – if dragged > 60px, bring to front
  const handleDragEnd = useCallback((_, info) => {
    setIsDragging(false);
    const dist = Math.sqrt(info.offset.x ** 2 + info.offset.y ** 2);
    // Snap back regardless; only trigger reorder if substantially dragged
    animate(dragX, 0, SPRING);
    animate(dragY, 0, SPRING);
    if (dist > 55 && slotIndex !== 0) {
      onBringToFront();
    }
  }, [slotIndex, onBringToFront]);

  const isFront  = slotIndex === 0;
  const canDrag  = slotIndex !== 0;  // only non-front cards are draggable

  return (
    <motion.div
      ref={cardRef}
      data-slot={slotIndex}
      // Slot-based layout
      animate={{
        x:       cfg.x,
        y:       cfg.y,
        scale:   cfg.scale,
        rotateZ: cfg.rotateZ,
        zIndex:  cfg.zIndex,
        opacity: cfg.opacity,
        filter:  cfg.blur > 0 ? `blur(${cfg.blur}px)` : 'blur(0px)',
      }}
      // 3-D tilt for front card
      style={{
        rotateY: isFront ? rotateYVal : 0,
        rotateX: isFront ? rotateXVal : 0,
        x: dragX,
        y: dragY,
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        transformOrigin: 'center center',
        transformStyle: 'preserve-3d',
        cursor: isFront ? 'default' : 'grab',
      }}
      transition={SPRING}
      // Mouse-tilt events (front only)
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      // Click → bring to front (non-front cards)
      onClick={() => { if (!isDragging && !isFront) onBringToFront(); }}
      // Drag (non-front cards)
      drag={canDrag}
      dragConstraints={{ top: -80, bottom: 80, left: -80, right: 80 }}
      dragElastic={0.25}
      onDragStart={() => setIsDragging(true)}
      onDragEnd={handleDragEnd}
      whileHover={
        !isFront
          ? { scale: cfg.scale * 1.04, transition: { duration: 0.25 } }
          : undefined
      }
    >
      {/* Card surface */}
      <motion.div
        style={{
          borderRadius: 20,
          overflow: 'hidden',
          aspectRatio: '16/10',
          boxShadow: isFront
            ? `0 32px 80px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.08), 0 0 40px ${glowColor}33`
            : `0 16px 40px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.05)`,
          position: 'relative',
        }}
        whileHover={isFront ? { boxShadow: `0 40px 100px rgba(0,0,0,0.75), 0 0 60px ${glowColor}55` } : {}}
        transition={{ duration: 0.4 }}
      >
        <img
          src={image.src}
          alt={image.alt}
          draggable={false}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
            userSelect: 'none',
            pointerEvents: 'none',
          }}
        />

        {/* Front-card subtle gradient overlay */}
        {isFront && (
          <div style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(135deg, rgba(255,255,255,0.04) 0%, transparent 60%)',
            pointerEvents: 'none', borderRadius: 20,
          }} />
        )}

        {/* Non-front tap hint */}
        {!isFront && (
          <motion.div
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            transition={{ duration: 0.2 }}
            style={{
              position: 'absolute', inset: 0, borderRadius: 20,
              background: 'rgba(0,0,0,0.35)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <span style={{
              color: 'white', fontSize: 12, fontWeight: 700,
              letterSpacing: '0.15em', textTransform: 'uppercase',
              background: 'rgba(0,0,0,0.5)', padding: '6px 14px', borderRadius: 999,
              backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.15)',
            }}>
              {canDrag ? 'Click or drag' : 'Click'}
            </span>
          </motion.div>
        )}
      </motion.div>

      {/* Reflection beneath card (front only) */}
      {isFront && (
        <div style={{
          position: 'absolute', bottom: -28, left: '10%', right: '10%', height: 24,
          background: `radial-gradient(ellipse at 50% 0%, ${glowColor}40, transparent 70%)`,
          filter: 'blur(8px)', pointerEvents: 'none',
        }} />
      )}
    </motion.div>
  );
}

/* ─── Main export ─────────────────────────────────────────────────────────── */
export default function StackedCards({ images = [], glowColors = ['#3b82f6'] }) {
  // Clamp to max 3 cards
  const clamped = images.slice(0, 3);

  // order[0] = index of currently-front image, order[1] = middle, order[2] = back
  const [order, setOrder] = useState(() => clamped.map((_, i) => i));
  const [isDragging, setIsDragging] = useState(false);

  const glowColor = glowColors[0] ?? '#3b82f6';

  const bringToFront = useCallback((imgIndex) => {
    setOrder(prev => {
      const next = prev.filter(i => i !== imgIndex);
      return [imgIndex, ...next];
    });
  }, []);

  return (
    <div style={{
      position: 'relative',
      width: '100%',
      // Extra height to accommodate offset stack
      paddingBottom: '82%',
      perspective: '1400px',
      perspectiveOrigin: '50% 40%',
    }}>
      {/* Render in reverse so higher z-index cards paint on top */}
      {[...order].reverse().map((imgIndex, reversedSlot) => {
        const slot = order.length - 1 - reversedSlot; // actual slot (0=front)
        return (
          <Card
            key={imgIndex}
            image={clamped[imgIndex]}
            slotIndex={slot}
            totalCards={clamped.length}
            glowColor={glowColor}
            onBringToFront={() => bringToFront(imgIndex)}
            isDragging={isDragging}
            setIsDragging={setIsDragging}
          />
        );
      })}

      {/* Slot dots indicator */}
      <div style={{
        position: 'absolute', bottom: -8, left: '50%', transform: 'translateX(-50%)',
        display: 'flex', gap: 6, alignItems: 'center',
      }}>
        {order.map((_, slot) => (
          <div
            key={slot}
            onClick={() => slot !== 0 && bringToFront(order[slot])}
            style={{
              width: slot === 0 ? 20 : 6,
              height: 6,
              borderRadius: 999,
              background: slot === 0 ? glowColor : 'rgba(255,255,255,0.2)',
              cursor: slot === 0 ? 'default' : 'pointer',
              transition: 'all 0.4s cubic-bezier(0.34,1.56,0.64,1)',
              boxShadow: slot === 0 ? `0 0 8px ${glowColor}80` : 'none',
            }}
          />
        ))}
      </div>
    </div>
  );
}
