import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ParticleBackground } from './ParticleBackground';
import SplitText from './SplitText';
import clsx from 'clsx';
import { motion } from 'framer-motion';
import { MapPin, Layers } from 'lucide-react';

const Hero = () => {
  const line1Ref = useRef(null);
  const line2Ref = useRef(null);
  const scrollIndicatorRef = useRef(null);
  const leftSectionRef = useRef(null);
  const rightSectionRef = useRef(null);

  // Trigger subtext animation explicitly after name.
  // We stagger by ~0.05s * 6 letters = 0.3s. Duration is 1.2s. Total wait is ~1.5s.
  // We can just use GSAP delay in useEffect to trigger sub-text and scroll indicator.
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Reduced delay from 1.5 to 0.5 so subtext animates concurrently with the 'NAMAN' text
      const tl = gsap.timeline({ delay: 0.5 });

      tl.fromTo(
        line1Ref.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' }
      ).fromTo(
        line2Ref.current,
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power4.out' },
        "-=0.4"
      ).fromTo(
        leftSectionRef.current,
        { opacity: 0, y: 20, x: -30 },
        { opacity: 1, y: 0, x: 0, duration: 1, ease: 'power4.out' },
        "-=0.4"
      ).fromTo(
        rightSectionRef.current,
        { opacity: 0, y: 20, x: 30 },
        { opacity: 1, y: 0, x: 0, duration: 1, ease: 'power4.out' },
        "-=0.8"
      );

      gsap.fromTo(
        scrollIndicatorRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 1, delay: 2 }
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <section id="hero" className="relative w-full h-screen mx-auto overflow-hidden">
      <ParticleBackground />

      {/* Subtly fading entrance gradient overlay */}
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 1.5, ease: 'easeOut' }}
        className="absolute inset-0 bg-dark z-10 pointer-events-none"
      />

      <div className="absolute inset-0 max-w-7xl mx-auto px-6 sm:px-16 flex flex-col items-center justify-center text-center z-20">

        {/* Hover wrapper scaling + glow */}
        <div className="relative group cursor-default transition-all duration-500 hover:scale-[1.02] hover:drop-shadow-[0_0_40px_rgba(59,130,246,0.3)] w-fit mx-auto flex items-end">

          <SplitText
            text="NAMAN"
            className="text-[80px] sm:text-[140px] md:text-[180px] font-extrabold tracking-tighter leading-none"
            delay={60}
            stagger={0.06}
            duration={1.2}
            ease="power4.out"
            from={{ opacity: 0, y: 100, scale: 0.9 }}
            to={{ opacity: 1, y: 0, scale: 1 }}
            splitType="chars"
            playOnLoad={true}
          />

        </div>

        <div className="mt-8 flex flex-col items-center gap-3">
          <p ref={line1Ref} className="text-gray-400 text-lg sm:text-xl tracking-wide opacity-0 text-center">
            I design and build products that
          </p>
          <div ref={line2Ref} className="opacity-0">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif italic text-white hover:scale-[1.02] hover:drop-shadow-[0_0_25px_rgba(255,255,255,0.4)] transition-all duration-300 cursor-default text-center tracking-tight">
              deliver <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-accent-secondary drop-shadow-[0_0_15px_rgba(59,130,246,0.6)]">real impact.</span>
            </h2>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div
          ref={scrollIndicatorRef}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex justify-center items-center opacity-0"
        >
          <a href="#about" aria-label="Scroll down">
            <div className="w-[35px] h-[64px] rounded-3xl border-4 border-neutral-500/50 hover:border-accent/80 transition-colors duration-300 p-2 flex justify-center items-start glow group-hover/btn">
              <motion.div
                animate={{
                  y: [0, 24, 0],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  repeatType: 'loop',
                  ease: "easeInOut"
                }}
                className="w-3 h-3 rounded-full bg-accent mb-1 drop-shadow-[0_0_10px_rgba(59,130,246,0.8)]"
              />
            </div>
          </a>
        </div>

        {/* Left Side Info */}
        <div ref={leftSectionRef} className="absolute bottom-10 left-6 sm:left-12 drop-shadow-[0_0_15px_rgba(0,0,0,0.5)] text-left hidden md:block opacity-0">
          <div className="flex items-center gap-2 text-green-400 mb-2 drop-shadow-[0_0_8px_rgba(74,222,128,0.5)]">
            <MapPin size={22} />
          </div>
          <p className="text-white text-sm tracking-widest font-semibold">
            BASED IN MADHYA PRADESH,
          </p>
          <p className="text-neutral-400 text-sm tracking-widest mt-0.5">INDIA</p>
        </div>

        {/* Right Side Info */}
        <div ref={rightSectionRef} className="absolute bottom-10 right-6 sm:right-12 drop-shadow-[0_0_15px_rgba(0,0,0,0.5)] text-right hidden md:block opacity-0">
          <div className="flex justify-end text-blue-400 mb-2 drop-shadow-[0_0_8px_rgba(59,130,246,0.5)]">
            <Layers size={22} />
          </div>
          <p className="text-white text-sm tracking-widest font-semibold">
            FULL STACK DEV,
          </p>
          <p className="text-neutral-400 text-sm tracking-widest mt-0.5">& DESIGNER</p>
        </div>

      </div>
    </section>
  );
};

export default Hero;
