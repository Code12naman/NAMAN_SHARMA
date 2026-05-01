import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import clsx from 'clsx';

gsap.registerPlugin(ScrollTrigger);

const SplitText = ({
  text,
  className,
  delay = 0,
  duration = 1,
  ease = "power4.out",
  from = { opacity: 0, y: 50 },
  to = { opacity: 1, y: 0 },
  splitType = "chars",
  playOnLoad = false,
  stagger = 0.05,
  onComplete
}) => {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const elements = containerRef.current.children;
    let ctx = gsap.context(() => {
      const animationConfig = {
        ...to,
        duration,
        ease,
        delay: delay / 1000, // Assuming delay was passed in ms based on user's 60
        stagger: stagger,
        onComplete: onComplete
      };

      if (playOnLoad) {
        gsap.fromTo(elements, from, animationConfig);
      } else {
        gsap.fromTo(elements, from, {
          ...animationConfig,
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          }
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, [text, delay, duration, ease, from, to, playOnLoad, stagger, onComplete]);

  // Split text into characters or words
  const words = text.split(' ');
  
  return (
    <div ref={containerRef} className={clsx("flex flex-wrap", className)} style={{ perspective: "1000px" }}>
      {splitType === 'chars' ? (
        text.split('').map((char, index) => (
          <span 
            key={index} 
            className={clsx("inline-block", char === ' ' && "w-[0.3em]")}
            style={{ transformOrigin: "bottom" }}
          >
            {char}
          </span>
        ))
      ) : (
        words.map((word, index) => (
          <span key={index} className="inline-block mr-[0.3em] last:mr-0">
            {word}
          </span>
        ))
      )}
    </div>
  );
};

export default SplitText;
