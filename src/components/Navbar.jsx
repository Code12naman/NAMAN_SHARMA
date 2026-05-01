import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import gsap from 'gsap';
import clsx from 'clsx';
import Magnetic from './Magnetic';
import GooeyNav from './GooeyNav';

const navLinks = [
  { id: 'hero', title: 'Home' },
  { id: 'about', title: 'About' },
  { id: 'projects', title: 'Work' },
  { id: 'skills', title: 'Skills' },
  { id: 'services', title: 'Services' },
  { id: 'contact', title: 'Contact' },
];

export default function Navbar() {
  const [active, setActive] = useState('hero');
  const [toggle, setToggle] = useState(false);
  const headerRef = useRef(null);

  useEffect(() => {
    // GSAP Entrance Animation
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headerRef.current,
        { y: -100, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, ease: "power4.out", delay: 0.2 }
      );
    });

    const handleScroll = () => {
      // Find which section is visible to update active nav automatically
      const sections = ['hero', 'about', 'projects', 'skills', 'services', 'contact'];
      let current = 'hero';

      sections.forEach((section) => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          // if the section is approaching the top
          if (rect.top <= 200) {
            current = section;
          }
        }
      });
      setActive(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      ctx.revert();
    };
  }, []);

  const handleNavClick = (id) => {
    setActive(id);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setToggle(false);
  };

  return (
    <header
      ref={headerRef}
      className="fixed top-0 w-full flex items-center justify-between px-6 sm:px-12 py-4 backdrop-blur-xl bg-black/40 z-50 border-b border-white/5"
    >
      {/* Logo (Left side) */}
      <Magnetic className="flex items-center cursor-pointer">
        <div onClick={() => handleNavClick('hero')} className="group flex flex-col">
          <h1 className="text-white font-black text-2xl tracking-tighter">
            NAMAN<span className="text-accent drop-shadow-[0_0_10px_rgba(59,130,246,0.8)]">.</span>
          </h1>
          <div className="w-0 h-[2px] bg-accent group-hover:w-full transition-all duration-300" />
        </div>
      </Magnetic>

      {/* Center Nav: GooeyNav (Hidden on Mobile) */}
      <div className="hidden md:flex items-center">
        <GooeyNav activeId={active} onNavClick={handleNavClick} />
      </div>

      {/* CTA Button (Right side) */}
      <div className="hidden sm:flex items-center">
        <Magnetic>
          <button
            onClick={() => handleNavClick('contact')}
            className="group relative border border-accent text-accent px-6 py-2 rounded-full overflow-hidden transition-all duration-500 hover:scale-105 hover:shadow-[0_0_20px_rgba(59,130,246,0.6)]"
          >
            <div className="absolute inset-0 bg-accent w-0 group-hover:w-full transition-all duration-500 ease-out z-0" />
            <span className="relative z-10 font-bold tracking-wide group-hover:text-white transition-colors duration-300">
              Hire Me
            </span>
          </button>
        </Magnetic>
      </div>

      {/* Mobile Menu Toggle */}
      <div className="md:hidden flex items-center z-[100]">
        <Magnetic>
          <div
            className="cursor-pointer text-white p-2"
            onClick={() => setToggle(!toggle)}
          >
            {toggle ? <X size={28} /> : <Menu size={28} />}
          </div>
        </Magnetic>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {toggle && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="absolute top-20 right-4 p-6 glass border border-white/10 rounded-2xl flex flex-col gap-6 shadow-2xl z-50 min-w-[200px]"
          >
            <ul className="list-none flex flex-col items-center gap-6">
              {navLinks.map((link) => (
                <li
                  key={link.id}
                  className={clsx(
                    'font-medium cursor-pointer text-[18px] transition-colors',
                    active === link.id ? 'text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]' : 'text-neutral-400 hover:text-white'
                  )}
                  onClick={() => handleNavClick(link.id)}
                >
                  {link.title}
                </li>
              ))}
              <li className="w-full">
                <button
                  className="w-full py-3 rounded-xl bg-accent/20 border border-accent text-accent font-bold hover:bg-accent hover:text-white transition-all shadow-[0_0_15px_rgba(59,130,246,0.2)]"
                  onClick={() => handleNavClick('contact')}
                >
                  Hire Me
                </button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
