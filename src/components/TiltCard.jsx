import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import clsx from 'clsx';

export default function TiltCard({ children, className }) {
  const ref = useRef(null);

  // Frame values for Mouse XY
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Smooth the raw mouse values to buttery spring animations
  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });

  // Map the mouse delta (-0.5 to +0.5) to an actual rotation angle
  // X-axis rotates based on Y-mouse. Y-axis rotates based on X-mouse.
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["6deg", "-6deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-6deg", "6deg"]);

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    // Set normalized values (-0.5 center, limits at 0.5)
    x.set(mouseX / width - 0.5);
    y.set(mouseY / height - 0.5);
  };

  const handleMouseLeave = () => {
    // Reset firmly back to zero on mouse leave
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d", // Required for inner elements z-translation
      }}
      className={clsx(
        "relative rounded-3xl transition-transform duration-500",
        className
      )}
    >
      <div 
        style={{ transform: "translateZ(30px)" }} 
        className="w-full h-full flex flex-col"
      >
        {children}
      </div>
    </motion.div>
  );
}
