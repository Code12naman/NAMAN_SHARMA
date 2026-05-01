import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const GlobeMesh = () => {
  const meshRef = useRef(null);
  
  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.12;
      meshRef.current.rotation.z += delta * 0.05;
      
      // Slight smooth parallax based on cursor
      meshRef.current.position.x = THREE.MathUtils.lerp(meshRef.current.position.x, state.mouse.x * 0.6, 0.05);
      meshRef.current.position.y = THREE.MathUtils.lerp(meshRef.current.position.y, state.mouse.y * 0.4, 0.05);
    }
  });

  return (
    <group ref={meshRef}>
      {/* Outer Wireframe Grid layer */}
      <mesh>
        <icosahedronGeometry args={[2, 4]} />
        <meshBasicMaterial 
          color="#3b82f6" // Electric blue accent
          wireframe={true}
          transparent={true}
          opacity={0.3}
        />
      </mesh>
      
      {/* Middle glowing solid to hide backface wireframes and give volume */}
      <mesh scale={0.98}>
        <sphereGeometry args={[2, 32, 32]} />
        <meshBasicMaterial color="#050505" />
      </mesh>
      
      {/* Additional floating particles/nodes orbiting the globe could be added here */}
      <mesh scale={1.05}>
         <icosahedronGeometry args={[2, 1]} />
         <pointsMaterial size={0.03} color="#ffffff" transparent opacity={0.4} />
      </mesh>
    </group>
  );
};

export default function WireframeGlobe() {
  return (
    <div className="absolute inset-0 pointer-events-none rounded-3xl overflow-hidden opacity-80 mix-blend-screen">
      <Canvas 
        camera={{ position: [0, 0, 4.5], fov: 45 }}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={1} />
        <GlobeMesh />
      </Canvas>
      {/* Custom radial gradient overlay to fade the edges of the globe perfectly into the card */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.8)_100%)] pointer-events-none" />
    </div>
  );
}
