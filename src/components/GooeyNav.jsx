import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Magnetic from './Magnetic';
import clsx from 'clsx';

const navLinks = [
  { id: 'hero', title: 'Home' },
  { id: 'about', title: 'About' },
  { id: 'projects', title: 'Work' },
  { id: 'skills', title: 'Skills' },
  { id: 'services', title: 'Services' },
  { id: 'contact', title: 'Contact' },
];

export default function GooeyNav({ activeId, onNavClick }) {
  const [hoveredId, setHoveredId] = useState(null);

  // Removed SVG GooeyFilter definition as we rely purely on layoutId for fluid stretching

  return (
    <div className="relative flex items-center h-full">
      {/* We use Framer Motion's layoutId for a native flowing/liquid pill effect 
          instead of an SVG gooey filter, which destroys text alpha blending. 
          The layoutId creates the snappy, stretchy liquid effect natively upon traversing! */}

      <div className="flex items-center gap-2 sm:gap-6 relative px-4">
        {navLinks.map((link) => {
          const isActive = activeId === link.id;

          return (
            <Magnetic key={link.id} className="relative z-10" disabled={false}>
              <div
                onMouseEnter={() => setHoveredId(link.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => onNavClick(link.id)}
                className="relative px-4 py-2 cursor-pointer z-10"
              >
                <div className="relative z-20 flex flex-col items-center">
                  <span className={clsx(
                    "font-medium text-[15px] transition-colors duration-300",
                    isActive ? "text-dark font-bold" : "text-neutral-400 hover:text-white"
                  )}>
                    {link.title}
                  </span>

                  {/* Subtle particle dot effect (optional premium) */}
                  {hoveredId === link.id && !isActive && (
                    <motion.div
                      layoutId="hover-dot"
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0 }}
                      className="w-1.5 h-1.5 rounded-full bg-white absolute -bottom-2"
                    />
                  )}
                </div>

                {/* The Active Sliding Gooey Pill */}
                {isActive && (
                  <motion.div
                    layoutId="active-pill"
                    transition={{
                      type: "spring",
                      stiffness: 400,
                      damping: 30, // Creates a snappy, fluid, slightly bouncy slide
                    }}
                    className="absolute inset-0 bg-white rounded-full z-0 pointer-events-none"
                  />
                )}
              </div>
            </Magnetic>
          );
        })}
      </div>
    </div>
  );
}
