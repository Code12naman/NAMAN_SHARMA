import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Code2, Layers, Cpu, Paintbrush, Globe, ShieldCheck
} from 'lucide-react';

const services = [
  {
    icon: Code2,
    title: 'Full-Stack Development',
    description:
      'End-to-end web apps built with React, Node.js, and modern databases. Clean code, scalable architecture, production-ready.',
    tags: ['React', 'Node.js', 'MongoDB', 'REST APIs'],
    gradient: 'from-purple-500/20 to-violet-600/10',
    border: 'hover:border-purple-500/50',
    glow: 'rgba(168,85,247,0.15)',
    iconColor: 'text-purple-400',
    iconBg: 'bg-purple-500/10',
  },
  {
    icon: Paintbrush,
    title: 'UI / UX Design',
    description:
      'Pixel-perfect interfaces with intuitive flows. I craft experiences that feel natural and look stunning from wireframe to final build.',
    tags: ['Figma', 'Motion Design', 'Responsive', 'Accessibility'],
    gradient: 'from-pink-500/20 to-rose-600/10',
    border: 'hover:border-pink-500/50',
    glow: 'rgba(236,72,153,0.15)',
    iconColor: 'text-pink-400',
    iconBg: 'bg-pink-500/10',
  },
  {
    icon: Layers,
    title: 'Frontend Engineering',
    description:
      'High-performance frontends with smooth animations, micro-interactions, and flawless cross-browser compatibility.',
    tags: ['React', 'Framer Motion', 'Tailwind CSS', 'GSAP'],
    gradient: 'from-sky-500/20 to-cyan-600/10',
    border: 'hover:border-sky-500/50',
    glow: 'rgba(14,165,233,0.15)',
    iconColor: 'text-sky-400',
    iconBg: 'bg-sky-500/10',
  },
  {
    icon: Cpu,
    title: 'AI Integration',
    description:
      'Embed intelligent features into your product. LLM-powered tools, smart automations, and AI-driven civic platforms like FixIt.',
    tags: ['OpenAI', 'LangChain', 'Python', 'Automation'],
    gradient: 'from-emerald-500/20 to-teal-600/10',
    border: 'hover:border-emerald-500/50',
    glow: 'rgba(52,211,153,0.15)',
    iconColor: 'text-emerald-400',
    iconBg: 'bg-emerald-500/10',
  },
  {
    icon: Globe,
    title: 'SaaS & Startup MVPs',
    description:
      'From zero to launch. I help startups ship fast with solid foundations. Auth, payments, dashboards, and everything in between.',
    tags: ['MVP', 'SaaS', 'Stripe', 'Firebase'],
    gradient: 'from-amber-500/20 to-orange-600/10',
    border: 'hover:border-amber-500/50',
    glow: 'rgba(251,191,36,0.15)',
    iconColor: 'text-amber-400',
    iconBg: 'bg-amber-500/10',
  },
  {
    icon: ShieldCheck,
    title: 'Code Review & Consulting',
    description:
      'Audit your existing codebase for performance, security, and best practices. Get actionable insights to improve what you have.',
    tags: ['Code Audit', 'Performance', 'Security', 'Best Practices'],
    gradient: 'from-indigo-500/20 to-blue-600/10',
    border: 'hover:border-indigo-500/50',
    glow: 'rgba(99,102,241,0.15)',
    iconColor: 'text-indigo-400',
    iconBg: 'bg-indigo-500/10',
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
};

export default function Services() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      id="services"
      className="relative py-28 max-w-[1400px] mx-auto px-6 sm:px-12 lg:px-16 overflow-hidden"
    >
      {/* Ambient glows */}
      <div className="absolute top-0 right-[-5%] w-[500px] h-[500px] bg-purple-700/10 rounded-full blur-[140px] pointer-events-none z-0" />
      <div className="absolute bottom-0 left-[-5%] w-[400px] h-[400px] bg-sky-700/8 rounded-full blur-[120px] pointer-events-none z-0" />

      {/* Section header */}
      <div className="relative z-10 mb-16">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-accent text-[16px] sm:text-[20px] uppercase font-bold tracking-widest mb-2"
        >
          What I Offer
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="text-white font-black md:text-[60px] sm:text-[50px] xs:text-[40px] text-[30px] leading-tight max-w-2xl"
        >
          Services built for{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
            impact.
          </span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.14 }}
          className="text-neutral-400 mt-4 max-w-xl text-base sm:text-lg leading-relaxed"
        >
          From idea to production. I cover the full spectrum so you can focus on growing your product.
        </motion.p>
      </div>

      {/* Cards grid */}
      <motion.div
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {services.map((service) => {
          const Icon = service.icon;
          return (
            <motion.div
              key={service.title}
              variants={cardVariants}
              whileHover={{ y: -6, scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 280, damping: 22 }}
              className={`group relative rounded-2xl border border-white/8 backdrop-blur-sm p-7 flex flex-col gap-5 overflow-hidden cursor-default transition-all duration-300 ${service.border}`}
              style={{ background: 'rgba(255,255,255,0.02)' }}
            >
              {/* Card gradient wash on hover */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none`}
              />

              {/* Glow orb on hover */}
              <div
                className="absolute -top-10 -right-10 w-40 h-40 rounded-full blur-[60px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ background: service.glow }}
              />

              {/* Icon */}
              <div
                className={`relative z-10 w-12 h-12 rounded-xl ${service.iconBg} flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300`}
              >
                <Icon size={22} className={service.iconColor} />
              </div>

              {/* Text */}
              <div className="relative z-10 flex flex-col gap-2 flex-1">
                <h3 className="text-white font-bold text-lg leading-snug">
                  {service.title}
                </h3>
                <p className="text-neutral-400 text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>

              {/* Tags */}
              <div className="relative z-10 flex flex-wrap gap-2 mt-auto">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase bg-white/5 border border-white/8 text-neutral-400 group-hover:border-white/15 transition-colors duration-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Bottom accent line slides in on hover */}
              <div
                className={`absolute bottom-0 left-0 h-[2px] w-0 group-hover:w-full transition-all duration-500 ease-out rounded-b-2xl`}
                style={{ background: `linear-gradient(to right, ${service.glow}, transparent)` }}
              />
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
