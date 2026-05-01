import { motion } from "framer-motion";
import {
  SiJavascript, SiTypescript, SiTailwindcss, SiVuedotjs,
  SiFramer, SiFigma, SiGithub, SiNetlify
} from "react-icons/si";
import { FaHtml5, FaCss3Alt, FaGitAlt, FaVideo, FaFilm } from "react-icons/fa";
import { DiPhotoshop, DiIllustrator } from "react-icons/di";

const skills = [
  { name: "HTML",           Icon: FaHtml5,           color: "#E44D26" },
  { name: "CSS",            Icon: FaCss3Alt,          color: "#1572B6" },
  { name: "JavaScript",     Icon: SiJavascript,       color: "#F7DF1E" },
  { name: "TypeScript",     Icon: SiTypescript,       color: "#3178C6" },
  { name: "Tailwind CSS",   Icon: SiTailwindcss,      color: "#06B6D4" },
  { name: "Vue.js",         Icon: SiVuedotjs,         color: "#42B883" },
  { name: "Framer Motion",  Icon: SiFramer,           color: "#A78BFA" },
  { name: "Photoshop",      Icon: DiPhotoshop,        color: "#31A8FF" },
  { name: "Illustrator",    Icon: DiIllustrator,      color: "#FF9A00" },
  { name: "Premiere Pro",   Icon: FaVideo,            color: "#9999FF" },
  { name: "After Effects",  Icon: FaFilm,             color: "#AA88FF" },
  { name: "Figma",          Icon: SiFigma,            color: "#F24E1E" },
  { name: "Git",            Icon: FaGitAlt,           color: "#F05032" },
  { name: "GitHub",         Icon: SiGithub,           color: "#FFFFFF" },
  { name: "Netlify",        Icon: SiNetlify,          color: "#00C7B7" },
];

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.05, delayChildren: 0.3 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative w-full pt-2 pb-36 flex flex-col items-center overflow-hidden"
    >
      {/* Ambient glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-purple-700/[0.08] blur-[180px] rounded-full pointer-events-none" />
      <div className="absolute top-1/4 right-1/4 w-[300px] h-[300px] bg-pink-600/[0.06] blur-[120px] rounded-full pointer-events-none" />

      {/* Heading block */}
      <div className="relative flex flex-col items-center mb-12 z-10 w-full px-4">

        {/* Ghost watermark */}
        <span
          aria-hidden="true"
          className="absolute inset-x-0 text-center font-black text-white/[0.04] blur-[8px] select-none pointer-events-none leading-none tracking-widest"
          style={{ fontSize: "clamp(80px, 18vw, 180px)", top: "50%", transform: "translateY(-50%)" }}
        >
          SKILLS
        </span>

        {/* Main heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="relative text-5xl md:text-7xl font-black text-white tracking-tight z-10"
        >
          Skills
        </motion.h2>

        {/* Diamond divider */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex items-center gap-3 mt-6 w-64 md:w-80"
        >
          <div className="flex-1 h-px bg-gradient-to-r from-transparent to-white/20" />
          <div className="w-2.5 h-2.5 rotate-45 bg-purple-400/80 shadow-[0_0_10px_rgba(168,85,247,0.9)]" />
          <div className="flex-1 h-px bg-gradient-to-l from-transparent to-white/20" />
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mt-5 text-[10px] sm:text-xs font-bold tracking-[0.35em] text-white/30 uppercase"
        >
          I Constantly Try To Improve
        </motion.p>
      </div>

      {/* Skill pills */}
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-60px" }}
        className="relative z-10 flex flex-wrap justify-center gap-4 sm:gap-6 max-w-[1100px] px-6"
      >
        {skills.map(({ name, Icon, color }) => (
          <motion.div
            key={name}
            variants={item}
            whileHover={{ scale: 1.05, y: -5 }}
            transition={{ type: "spring", stiffness: 300, damping: 15 }}
            className="flex items-center gap-4 px-8 py-4 rounded-full
                       bg-white/5 border border-white/15 backdrop-blur-md
                       cursor-default group
                       hover:bg-white/10 hover:border-purple-400/40
                       hover:shadow-[0_0_30px_rgba(139,92,246,0.2)]
                       transition-all duration-300"
          >
            <Icon
              className="w-7 h-7 shrink-0 transition-transform duration-300 group-hover:rotate-12"
              style={{ color }}
            />
            <span className="text-lg font-bold text-neutral-200 group-hover:text-white transition-colors duration-200 whitespace-nowrap tracking-wide">
              {name}
            </span>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
