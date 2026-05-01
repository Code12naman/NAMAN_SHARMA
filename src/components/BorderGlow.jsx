import React, { useRef, useState } from "react";
import clsx from "clsx";

export default function BorderGlow({
  children,
  colors = ["#a855f7", "#ec4899", "#38bdf8"],
  borderRadius = 24,
  glowRadius = 250,
  glowIntensity = 1,
  className,
}) {
  const containerRef = useRef(null);
  const [mouse, setMouse] = useState({ x: -1000, y: -1000 });
  const [isHovered, setIsHovered] = useState(false);

  // We track the mouse directly on the wrapper
  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setMouse({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={clsx(
        "relative p-[1px] group transition-transform duration-300 ease-out hover:scale-[1.02] overflow-hidden",
        className
      )}
      style={{
        borderRadius: `${borderRadius}px`,
        backgroundColor: "rgba(255, 255, 255, 0.05)", // Default idle border 
      }}
    >
      {/* Reactive Multi-Stop Gradient Glow layer */}
      <div
        className={clsx(
          "absolute inset-0 z-0 transition-opacity duration-500 pointer-events-none",
          isHovered ? "opacity-100" : "opacity-0"
        )}
        style={{
          background: `radial-gradient(${glowRadius * glowIntensity}px circle at ${mouse.x}px ${mouse.y}px, ${colors[0]} 0%, ${colors[1]} 50%, transparent 100%)`,
          borderRadius: `${borderRadius}px`,
        }}
      />
      
      {/* Inner Dark Glass Background Block */}
      <div
        className="relative z-10 w-full h-full bg-[#060010] overflow-hidden shadow-[inset_0_0_40px_rgba(255,255,255,0.01)]"
        style={{ borderRadius: `${borderRadius - 1}px` }}
      >
        {children}
      </div>
    </div>
  );
}
