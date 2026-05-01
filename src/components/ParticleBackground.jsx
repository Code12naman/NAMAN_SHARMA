import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as random from 'maath/random/dist/maath-random.esm';

const ParticleSphere = (props) => {
  const ref = useRef();
  // Generate 5000 random points in a sphere
  const sphere = useMemo(() => random.inSphere(new Float32Array(5000), { radius: 1.5 }), []);

  useFrame((state, delta) => {
    if (ref.current) {
      // Base rotation
      ref.current.rotation.x -= delta / 10;
      ref.current.rotation.y -= delta / 15;

      // Mouse Parallax Effect (subtle)
      const targetX = (state.mouse.x * Math.PI) / 8;
      const targetY = (state.mouse.y * Math.PI) / 8;
      
      // Interpolate for smooth parallax
      ref.current.rotation.x += (targetY - ref.current.rotation.x) * 0.02;
      ref.current.rotation.y += (targetX - ref.current.rotation.y) * 0.02;
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled={false} {...props}>
        <PointMaterial
          transparent
          color="#3b82f6"
          size={0.005}
          sizeAttenuation={true}
          depthWrite={false}
        />
      </Points>
    </group>
  );
};

export const ParticleBackground = () => {
  return (
    <div className="absolute inset-0 w-full h-full z-0 opacity-60">
      <Canvas camera={{ position: [0, 0, 1] }}>
        <ParticleSphere />
      </Canvas>
    </div>
  );
};

export default ParticleBackground;
