import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import clsx from 'clsx';

export default function Magnetic({ children, className, disabled = false }) {
  const magnetic = useRef(null);

  useEffect(() => {
    if (disabled || !magnetic.current) return;

    // Use GSAP's quickTo for ultimate performance
    const xTo = gsap.quickTo(magnetic.current, "x", { duration: 1, ease: "elastic.out(1, 0.3)" });
    const yTo = gsap.quickTo(magnetic.current, "y", { duration: 1, ease: "elastic.out(1, 0.3)" });

    const mouseMove = (e) => {
      const { clientX, clientY } = e;
      const { height, width, left, top } = magnetic.current.getBoundingClientRect();
      const x = clientX - (left + width / 2);
      const y = clientY - (top + height / 2);
      
      // The pull strength mapping
      xTo(x * 0.35);
      yTo(y * 0.35);
    };

    const mouseLeave = () => {
      gsap.to(magnetic.current, { x: 0, duration: 1, ease: "elastic.out(1, 0.3)" });
      gsap.to(magnetic.current, { y: 0, duration: 1, ease: "elastic.out(1, 0.3)" });
      xTo(0);
      yTo(0);
    };

    magnetic.current.addEventListener("mousemove", mouseMove);
    magnetic.current.addEventListener("mouseleave", mouseLeave);

    return () => {
      if (magnetic.current) {
        magnetic.current.removeEventListener("mousemove", mouseMove);
        magnetic.current.removeEventListener("mouseleave", mouseLeave);
      }
    };
  }, [disabled]);

  return (
    <div ref={magnetic} className={clsx("inline-block", className)}>
      {children}
    </div>
  );
}
