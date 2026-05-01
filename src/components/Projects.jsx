import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa6';
import BorderGlow from './BorderGlow';
import StackedCards from './StackedCards';
import { LogoLoop } from './LogoLoop';
import { SiReact, SiNodedotjs, SiFirebase, SiOpenai, SiTailwindcss, SiNextdotjs } from 'react-icons/si';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    id: "fixit",
    title: "FixIt",
    description: "AI-powered civic issue reporting platform that enables users to report, track, and resolve real-world problems efficiently.",
    features: [
      "AI-based issue verification",
      "Real-time tracking dashboard",
      "Smart categorization"
    ],
    tech: ["React", "Node.js", "Firebase", "AI"],
    glowColors: ['#ef4444', '#f97316', '#b91c1c'],
    accentColor: "text-red-500",
    liveUrl: "#",
    githubUrl: "https://github.com/Code12naman",
    images: [
      { src: "/fixit-hero.png",      alt: "FixIt landing page" },
      { src: "/fixit-dashboard.png", alt: "FixIt citizen dashboard" },
    ]
  },
  {
    id: "ideaforge",
    title: "IdeaForge",
    description: "An AI-powered brainstorming tool that helps teams generate, organize, and execute ideas using advanced language models.",
    features: [
      "Context-aware AI assistance",
      "Real-time multiplayer canvas",
      "Automated execution roadmaps"
    ],
    tech: ["Next.js", "OpenAI API", "TailwindCSS", "Prisma"],
    glowColors: ['#10b981', '#14b8a6', '#047857'],
    accentColor: "text-emerald-400",
    liveUrl: "https://idea-forge-main.vercel.app/",
    githubUrl: "https://github.com/Code12naman",
    images: [
      { src: "/ideaforge-hero.png",      alt: "IdeaForge landing page" },
      { src: "/ideaforge-dashboard.png", alt: "IdeaForge Startup Architect Plan" },
    ]
  }
];

const ProjectCard = ({ project, index }) => {
  const containerRef = useRef(null);
  const leftRef = useRef(null);
  const rightRef = useRef(null);
  const dotRef = useRef(null);

  // Determine layout side based on index for the weaving timeline effect
  const isEven = index % 2 === 0;

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      // 1. Core Timeline Entrance Animation
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse",
        }
      });

      // Text column fades & slides in
      tl.fromTo(leftRef.current, 
        { x: isEven ? -50 : 50, opacity: 0 }, 
        { x: 0, opacity: 1, duration: 0.8, ease: "power3.out" }, 
        0
      );

      // Visuals column fades & slides in
      tl.fromTo(rightRef.current, 
        { x: isEven ? 50 : -50, opacity: 0 }, 
        { x: 0, opacity: 1, duration: 0.8, ease: "power3.out" }, 
        0.2
      );

      // Timeline glowing dot scales up
      if(dotRef.current) {
         tl.fromTo(dotRef.current,
           { scale: 0, opacity: 0 },
           { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(2)" },
           0.4
         );
      }

      // 2. Continuous Parallax Scrolling for the Images
      gsap.utils.toArray(rightRef.current.querySelectorAll('[data-parallax]')).forEach(el => {
        const speed = el.getAttribute('data-parallax');
        gsap.to(el, {
          y: () => `${speed * 100}px`, // moves 50px or -30px slowly across the scroll span
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true, // Links animation to the exact scrollbar position
          }
        });
      });

    }, containerRef);
    return () => ctx.revert();
  }, [isEven]);

  return (
    <div ref={containerRef} className="relative grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-0 items-center min-h-[350px] lg:min-h-[400px] mb-8 py-6 px-6">
       
      {/* Background Dot Texture for each project row */}
      <div className="absolute inset-x-[-100px] inset-y-0 dot-grid-bg opacity-10 pointer-events-none z-0" />

      {/* Center Fixed Divider for Desktop Canvas */}
      <div className="hidden lg:flex absolute left-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-white/10 to-transparent -translate-x-1/2 justify-center">
         {/* The glowing dot anchor, attached to vertical center of project cell */}
         <div className="sticky top-1/2 -mt-2 h-4 w-1 flex justify-center items-center">
             <div 
               ref={dotRef} 
               className="w-5 h-5 rounded-full" 
               style={{ 
                  backgroundColor: project.glowColors[1], 
                  boxShadow: `0 0 30px ${project.glowColors[0]}, inset 0 0 10px white` 
               }} 
             />
         </div>
      </div>

      {/* --- Text Content Column --- */}
      {/* Rendered on Left for Even rows, Right for Odd rows */}
      <div 
        ref={leftRef}
        className={`col-span-1 lg:col-span-5 flex flex-col justify-center order-2 lg:order-none z-10 ${isEven ? 'lg:col-start-1 lg:pr-16' : 'lg:col-start-8 lg:pl-16'}`}
      >
        <h2 className="text-4xl lg:text-5xl font-black text-white mb-6 tracking-tight leading-tight">
          {project.title}
        </h2>
        <p className="text-neutral-400 text-lg leading-relaxed mb-8">
          {project.description}
        </p>

        <ul className="space-y-3 text-neutral-300 font-medium mb-10">
          {project.features.map(f => (
            <li key={f} className="flex gap-4 items-start">
               {/* Custom colored bullet */}
               <span className={`${project.accentColor} mt-1.5 flex-shrink-0`}><svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10"/></svg></span>
               <span className="leading-snug">{f}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-3 mb-10">
          {project.tech.map(t => (
             <BorderGlow key={t} colors={project.glowColors} borderRadius={999} glowIntensity={0.5} className="hover:!scale-[1.05]">
               <div className="px-4 py-2 rounded-full text-[11px] font-bold uppercase tracking-widest text-neutral-200 shadow-sm backdrop-blur-sm bg-transparent flex items-center justify-center">
                 {t}
               </div>
             </BorderGlow>
          ))}
        </div>

        <div className="flex flex-wrap gap-4">
           <a
             href={project.liveUrl}
             target="_blank"
             rel="noopener noreferrer"
             className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white text-black font-bold hover:bg-neutral-200 hover:scale-[1.05] transition-all active:scale-95 shadow-[0_0_20px_rgba(255,255,255,0.15)]"
           >
             <ExternalLink size={18} /> Live Case Study
           </a>
           <a
             href={project.githubUrl}
             target="_blank"
             rel="noopener noreferrer"
             className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-transparent border border-white/20 text-white font-bold hover:bg-white/5 hover:border-white/40 hover:scale-[1.05] transition-all active:scale-95"
           >
             <FaGithub size={18} /> Source File
           </a>
        </div>
      </div>

      {/* ─── Visuals Column — Interactive StackedCards ─── */}
      <div
        ref={rightRef}
        className={`col-span-1 lg:col-span-5 relative h-[400px] lg:h-[500px] flex items-center justify-center order-1 lg:order-none z-10 ${isEven ? 'lg:col-start-8' : 'lg:col-start-1 lg:row-start-1'}`}
      >
        {/* Soft Background Glow behind images */}
        <div 
          className="absolute inset-0 blur-[120px] opacity-20 pointer-events-none z-0" 
          style={{ background: `radial-gradient(circle, ${project.glowColors[0]}44, transparent 70%)` }}
        />

        {/* Subtle Particle Elements (CSS based "stars") */}
        <div className="absolute inset-0 pointer-events-none mix-blend-screen opacity-30 z-5">
           {[...Array(6)].map((_, i) => (
             <div 
               key={i}
               className="absolute w-1 h-1 bg-white rounded-full animate-pulse"
               style={{
                 left: `${Math.random() * 100}%`,
                 top: `${Math.random() * 100}%`,
                 animationDelay: `${i * 0.5}s`,
                 opacity: 0.1 + Math.random() * 0.3
               }}
             />
           ))}
        </div>

        <div className="w-full max-w-[600px] relative z-10">
          <StackedCards
            images={project.images}
            glowColors={project.glowColors}
          />
        </div>
      </div>

    </div>
  );
};

const Projects = () => {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      gsap.to("#logo-loop-parallax", {
        y: -100, // moves the entire loop container up as you scroll down
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true
        }
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="projects" className="pt-8 pb-2 w-full relative overflow-hidden">
      {/* Section Background Enhancements */}
      <div className="absolute top-[10%] right-[-10%] w-[800px] h-[800px] bg-blue-600/5 rounded-full blur-[200px] pointer-events-none z-0" />
      <div className="absolute bottom-[10%] left-[-10%] w-[900px] h-[900px] bg-purple-600/5 rounded-full blur-[200px] pointer-events-none z-0" />
      
      {/* Global Background Dotted Grid */}
      <div className="absolute inset-0 dot-grid-bg opacity-[0.03] pointer-events-none z-0" />

      <div className="max-w-[1400px] mx-auto px-6 sm:px-12 lg:px-16">
        
        {/* Header Block */}
        <div className="mb-10 flex flex-col items-center text-center relative z-10">
          <p className="text-neutral-400 font-bold uppercase tracking-[0.3em] text-[13px] mb-4">
            Product Studies
          </p>
          <h2 className="text-white font-black text-5xl md:text-7xl lg:text-[100px] tracking-tighter mix-blend-difference drop-shadow-2xl opacity-90 leading-none">
            Selected Works.
          </h2>
          {/* Fading line separator */}
          <div className="w-px h-10 bg-gradient-to-b from-transparent via-white/50 to-transparent mt-6" />
        </div>

        {/* Timeline Map Grid Renderer */}
        <div className="relative z-10">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        {/* Floating Logo Loop with Parallax */}
        <div className="relative h-16 mt-2 overflow-hidden pointer-events-none">
          <div id="logo-loop-parallax" className="absolute w-full opacity-30">
            <LogoLoop
              logos={[
                { node: <SiReact />, title: "React" },
                { node: <SiNodedotjs />, title: "Node.js" },
                { node: <SiFirebase />, title: "Firebase" },
                { node: <SiOpenai />, title: "OpenAI" },
                { node: <SiTailwindcss />, title: "Tailwind CSS" },
                { node: <SiNextdotjs />, title: "Next.js" }
              ]}
              speed={100}
              direction="left"
              logoHeight={35}
              gap={80}
              fadeOut={true}
              scaleOnHover={true}
            />
          </div>
        </div>

      </div>
    </section>
  );
};

export default Projects;
