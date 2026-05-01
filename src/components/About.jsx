import React, { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import TiltCard from './TiltCard';
import BorderGlow from './BorderGlow';
import LetterGlitch from './LetterGlitch';
import { MapPin, Copy, Check } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6';

const EMAIL      = 'namansharma102938@gmail.com';
const GMAIL_LINK = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}&su=Hi&body=Hi%20Naman!`;
const GITHUB = 'https://github.com/Code12naman';
const LINKEDIN = 'https://www.linkedin.com/in/naman-sharma-240a91292';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const containerRef = useRef(null);
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(EMAIL).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.bento-card');

      gsap.fromTo(
        cards,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power4.out",
          stagger: 0.15,
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse"
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" className="pt-24 pb-12 max-w-[1400px] mx-auto px-6 sm:px-12 lg:px-16 relative">
      {/* Background soft glow */}
      <div className="absolute top-1/4 left-[-5%] w-[400px] h-[400px] bg-accent/20 rounded-full blur-[120px] z-0 pointer-events-none" />

      <div className="relative z-10 flex flex-col mb-12">
        <p className="sm:text-[20px] text-[16px] text-accent uppercase font-bold tracking-widest pl-1 mb-2">
          Introduction
        </p>
        <h2 className="text-white font-black md:text-[60px] sm:text-[50px] xs:text-[40px] text-[30px] leading-tight max-w-2xl">
          Crafting the digital landscape.
        </h2>
      </div>

      <div ref={containerRef} className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[minmax(280px,auto)]">

        {/* 1. Profile Card — Real Photo */}
        <TiltCard className="bento-card col-span-1 h-full min-h-[380px]">
          <BorderGlow colors={['#a855f7', '#9333ea', '#c084fc']} borderRadius={24} className="h-full">
            <div className="relative overflow-hidden rounded-[22px] h-full group">

              {/* Full-bleed photo */}
              <img
                src="/naman.jpg"
                alt="Naman Sharma"
                className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />

              {/* Scrim — bottom gradient for legibility */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />

              {/* Purple glow tint on hover */}
              <div className="absolute inset-0 bg-purple-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 mix-blend-screen" />

              {/* Available badge — top left */}
              <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/50 border border-white/10 backdrop-blur-md">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse shadow-[0_0_8px_rgba(74,222,128,0.8)]" />
                <span className="text-green-400 text-[11px] font-bold tracking-widest uppercase">Available</span>
              </div>

              {/* Info overlay — bottom */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-2xl font-bold text-white mb-0.5 leading-tight">Naman Sharma</h3>
                <p className="flex items-center gap-1.5 text-neutral-400 mb-5 text-sm font-medium">
                  <MapPin size={14} className="text-green-400" /> Gwalior , India
                </p>
                <div className="flex gap-3 text-neutral-300">
                  <a href={GITHUB} target="_blank" rel="noreferrer" aria-label="GitHub profile"
                    className="p-2.5 rounded-xl bg-white/8 border border-white/10 hover:bg-white/15 hover:text-white hover:shadow-[0_0_14px_rgba(255,255,255,0.15)] transition-all duration-300 hover:scale-110 hover:-translate-y-0.5 backdrop-blur-sm">
                    <FaGithub size={18} />
                  </a>
                  <a href={LINKEDIN} target="_blank" rel="noreferrer" aria-label="LinkedIn profile"
                    className="p-2.5 rounded-xl bg-white/8 border border-white/10 hover:bg-blue-500/20 hover:text-blue-400 hover:shadow-[0_0_14px_rgba(59,130,246,0.25)] transition-all duration-300 hover:scale-110 hover:-translate-y-0.5 backdrop-blur-sm">
                    <FaLinkedinIn size={18} />
                  </a>
                </div>
              </div>
            </div>
          </BorderGlow>
        </TiltCard>
        {/* 2. Highlight LetterGlitch Card */}
        <TiltCard className="bento-card col-span-1 md:col-span-2 min-h-[400px]">
          <BorderGlow colors={['#38bdf8', '#0ea5e9', '#6366f1']} borderRadius={24} className="h-full">
            <div className="relative h-full w-full overflow-hidden rounded-[22px] group bg-black/20">

              {/* Animated Letter Glitch background */}
              <div className="absolute inset-0 z-0">
                <LetterGlitch
                  glitchColors={['#61dca3', '#61b3dc', '#0ea5e9']}
                  glitchSpeed={50}
                  centerVignette={true}
                  outerVignette={false}
                  smooth={true}
                />
              </div>

              {/* Dimming & Blur Overlay for depth */}
              <div className="absolute inset-0 bg-black/50 backdrop-blur-[1px] z-10" />

              {/* Centered Glassmorphism Card Content */}
              <div className="relative z-20 flex flex-col items-center justify-center h-full p-8 text-center pointer-events-none">
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 10 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                  className="p-12 flex flex-col items-center max-w-xl pointer-events-auto"
                >
                  <h3 className="text-white text-3xl sm:text-4xl md:text-5xl font-black mb-5 leading-tight tracking-tight">
                    Interfaces you can <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-accent to-purple-500 italic font-serif pr-2">feel.</span>
                  </h3>

                  <p className="text-neutral-400 max-w-sm mb-10 font-medium text-sm sm:text-base leading-relaxed tracking-wide">
                    I build experiences that feel natural, perfectly fluid, and meticulously responsive.
                  </p>

                  <div className="flex flex-wrap justify-center gap-2.5">
                    {['Motion First', 'UI Architecture', 'Tactile Feedback', 'Craft'].map(tag => (
                      <motion.span
                        key={tag}
                        whileHover={{ scale: 1.08, backgroundColor: 'rgba(255,255,255,0.15)', borderColor: 'rgba(255,255,255,0.3)' }}
                        className="px-5 py-2 rounded-full text-[11px] font-bold tracking-widest uppercase bg-black/60 border border-white/10 backdrop-blur-md text-neutral-300 shadow-lg cursor-default transition-colors"
                      >
                        {tag}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              </div>

              {/* Subtle vignette around edges */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.6)_100%)] pointer-events-none z-15" />
            </div>
          </BorderGlow>
        </TiltCard>

        {/* 3. Geography Card */}
        <TiltCard className="bento-card col-span-1 md:col-span-1 min-h-[250px] group">
          <BorderGlow colors={['#22c55e', '#4ade80', '#16a34a']} borderRadius={24} className="h-full">
            <div className="p-8 flex flex-col justify-end relative overflow-hidden h-full">
              {/* Abstract Dot Grid Map Background pattern */}
              <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px] group-hover:opacity-20 transition-opacity duration-500 z-0" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent z-0" />

              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse drop-shadow-[0_0_10px_rgba(34,197,94,1)]" />
                  <span className="text-green-500 text-xs font-bold tracking-widest uppercase">Remote Friendly</span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-2 leading-snug">Adaptable across <br />time zones</h3>
                <p className="text-neutral-400 text-sm leading-relaxed">Delivering highly polished applications remotely, irrespective of borders.</p>
              </div>
            </div>
          </BorderGlow>
        </TiltCard>

        <TiltCard className="bento-card col-span-1 md:col-span-1 min-h-[250px] group">
          <BorderGlow colors={['#22c55e', '#4ade80', '#16a34a']} borderRadius={24} className="h-full">
            <div className="p-8 flex flex-col justify-center relative overflow-hidden h-full bg-[#050505]">

              {/* Perspective Grid Background */}
              <div className="absolute inset-0 z-0 opacity-60 pointer-events-none group-hover:opacity-80 transition-opacity duration-700">
                <div className="absolute inset-0 perspective-grid-wrapper overflow-hidden">
                  <div className="perspective-grid-canvas perspective-grid-top"
                    style={{ '--grid-color': 'rgba(34, 197, 94, 0.3)' }} />
                  <div className="perspective-grid-canvas perspective-grid-bottom"
                    style={{ '--grid-color': 'rgba(34, 197, 94, 0.3)' }} />
                </div>
                {/* Overlay to fade parts and create depth */}
                <div className="perspective-grid-fade" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(5,5,5,0.4)_100%)]" />
              </div>

              <div className="absolute inset-x-0 bottom-0 h-1.5 bg-gradient-to-r from-accent to-purple-500 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-700 ease-out z-0" />

              <div className="relative z-10">
                <p className="text-accent text-xs tracking-[0.2em] uppercase mb-3 font-bold">Initiatives</p>
                <h3 className="text-white text-3xl font-black mb-3 group-hover:text-accent transition-colors duration-300">FixIt</h3>
                <p className="text-neutral-300 text-sm leading-relaxed">
                  AI-powered civic issue reporting platform that enables users to report, track, and resolve problems efficiently.
                </p>
              </div>
            </div>
          </BorderGlow>
        </TiltCard>

        {/* 5. CTA Card */}
        <TiltCard className="bento-card col-span-1 md:col-span-1 lg:col-span-1 min-h-[250px] group">
          <BorderGlow colors={['#22c55e', '#4ade80', '#16a34a']} borderRadius={24} className="h-full">
            <div className="p-8 flex flex-col justify-center h-full relative z-10 transition-colors duration-500">
              <h3 className="text-2xl font-bold text-white mb-5 leading-snug">Let's build something that <span className="text-accent underline decoration-accent/40 underline-offset-4 decoration-2">works.</span></h3>

              {/* Real email + clipboard copy */}
              <button
                onClick={copyEmail}
                aria-label="Copy email address"
                className="flex items-center justify-between w-full p-3.5 rounded-xl bg-black/40 border border-white/10 cursor-pointer hover:bg-white/10 hover:border-white/20 transition-all mb-6 group/copy active:scale-95 shadow-lg text-left"
              >
                <span className="text-neutral-300 text-sm font-medium group-hover/copy:text-white transition-colors truncate mr-2 font-mono">
                  {EMAIL}
                </span>
                {copied
                  ? <Check size={15} className="text-green-400 shrink-0" />
                  : <Copy size={15} className="text-neutral-400 group-hover/copy:text-white transition-colors shrink-0" />
                }
              </button>

              {/* Mailto CTA */}
              <a
                href={GMAIL_LINK}
                target="_blank"
                rel="noreferrer"
                aria-label="Send email to Naman Sharma"
                className="block w-full py-3.5 rounded-xl bg-white text-black text-center font-bold tracking-wide hover:scale-[1.03] active:scale-95 transition-all duration-300 hover:shadow-[0_0_25px_rgba(255,255,255,0.3)]"
              >
                Connect Now
              </a>
            </div>
          </BorderGlow>
        </TiltCard>

      </div>
    </section>
  );
}
