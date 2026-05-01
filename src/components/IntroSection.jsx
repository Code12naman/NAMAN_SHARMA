import { motion } from "framer-motion";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { FaXTwitter } from "react-icons/fa6";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1], delay },
});

const images = [
  {
    src: "/photo2.jpg",
    alt: "Naman Sharma",
    className: "absolute -top-6 -left-8 w-52 md:w-64 opacity-80 rotate-[-5deg] z-0",
    hover: { rotate: -2, scale: 1.05 },
  },
  {
    src: "/photo1.png",
    alt: "Naman coding in lecture hall",
    className: "relative w-60 md:w-72 z-10",
    hover: { scale: 1.04, y: -6 },
  },
  {
    src: "/photo3.jpg",
    alt: "Naman at Udaipur",
    className: "absolute -bottom-6 -right-6 w-52 md:w-64 opacity-80 rotate-[4deg] z-0",
    hover: { rotate: 2, scale: 1.05 },
  },
];

export default function IntroSection() {
  return (
    <section
      id="intro"
      className="relative w-full bg-transparent text-white py-24 md:py-36 px-6 md:px-16 overflow-hidden"
    >
      {/* Subtle ambient glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-purple-700/10 blur-[140px] rounded-full pointer-events-none z-0" />
      <div className="absolute top-1/3 right-1/4 w-[350px] h-[350px] bg-pink-600/8 blur-[120px] rounded-full pointer-events-none z-0" />

      <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center">

        {/* ── LEFT: Text ── */}
        <div className="flex flex-col">
          <motion.p
            {...fadeUp(0)}
            className="text-xs font-bold tracking-[0.3em] text-white/35 uppercase mb-5"
          >
            A Quick Glance
          </motion.p>

          <motion.h2
            {...fadeUp(0.1)}
            className="text-4xl md:text-5xl lg:text-[56px] font-black leading-[1.1] tracking-tight mb-8"
          >
            Building the bridge between ideas and{" "}
            <span className="relative inline-block">
              <span className="bg-gradient-to-r from-purple-400 to-pink-500 text-transparent bg-clip-text">
                experiences
              </span>
              {/* Glow underlayer */}
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-purple-500/30 to-pink-500/30 blur-xl rounded-lg pointer-events-none"
              />
            </span>
          </motion.h2>

          <motion.p
            {...fadeUp(0.2)}
            className="text-neutral-400 text-base md:text-lg leading-relaxed mb-5 max-w-lg"
          >
            I'm <span className="text-white font-semibold">Naman Sharma</span> an
            engineering-driven full-stack developer who obsesses over clean architecture,
            scalable systems, and seamless user experiences. I don't just write code; I
            craft products.
          </motion.p>

          <motion.p
            {...fadeUp(0.28)}
            className="text-neutral-400 text-base md:text-lg leading-relaxed mb-10 max-w-lg"
          >
            From AI-powered civic platforms like{" "}
            <span className="text-white font-semibold">FixIt</span> to full-stack startup
            systems, my goal is always the same build things that create real,
            lasting impact.
          </motion.p>

          {/* Social links */}
          <motion.div {...fadeUp(0.36)} className="flex items-center gap-4">
            {[
              { icon: FaGithub, href: "https://github.com", label: "GitHub", hover: "hover:text-white hover:bg-white/10" },
              { icon: FaLinkedinIn, href: "https://linkedin.com", label: "LinkedIn", hover: "hover:text-blue-400 hover:bg-blue-500/15" },
              { icon: FaXTwitter, href: "https://twitter.com", label: "Twitter", hover: "hover:text-sky-400 hover:bg-sky-500/15" },
            ].map(({ icon: Icon, href, label, hover }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className={`p-3 rounded-xl bg-white/5 border border-white/10 text-neutral-400 transition-all duration-300 hover:scale-110 hover:-translate-y-0.5 ${hover}`}
              >
                <Icon size={20} />
              </a>
            ))}
          </motion.div>
        </div>

        {/* ── RIGHT: Stacked images ── */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
          className="relative flex justify-center items-center min-h-[380px] md:min-h-[440px]"
        >
          {images.map(({ src, alt, className, hover }) => (
            <motion.img
              key={alt}
              src={src}
              alt={alt}
              whileHover={hover}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className={`${className} rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.6)] object-cover aspect-[3/4] cursor-pointer`}
            />
          ))}

          {/* Glow bloom behind images */}
          <div className="absolute inset-0 bg-purple-600/15 blur-[80px] rounded-full pointer-events-none z-[-1]" />
        </motion.div>

      </div>
    </section>
  );
}
