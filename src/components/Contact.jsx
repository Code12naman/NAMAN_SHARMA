import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Copy, Check, ArrowUpRight } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

// ─── Centralised real contact data ───────────────────────────────────────────
const EMAIL      = 'namansharma102938@gmail.com';
const GMAIL_LINK = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}&su=Hi&body=Hi%20Naman!`;
const GITHUB   = 'https://github.com/Code12naman';
const LINKEDIN = 'https://www.linkedin.com/in/naman-sharma-240a91292';

const socials = [
  {
    icon: <FaGithub size={22} />,
    href: GITHUB,
    label: 'GitHub profile',
    hoverClass: 'hover:text-white hover:bg-white/10 hover:shadow-[0_0_20px_rgba(255,255,255,0.15)]',
  },
  {
    icon: <FaLinkedinIn size={22} />,
    href: LINKEDIN,
    label: 'LinkedIn profile',
    hoverClass: 'hover:text-blue-400 hover:bg-blue-500/10 hover:shadow-[0_0_20px_rgba(59,130,246,0.25)]',
  },
  {
    icon: <Mail size={22} />,
    href: GMAIL_LINK,
    label: 'Send email',
    hoverClass: 'hover:text-accent hover:bg-accent/10 hover:shadow-[0_0_20px_rgba(59,130,246,0.25)]',
  },
];

export default function Contact() {
  const containerRef = useRef(null);
  useScrollAnimation(containerRef, 'fade-up', { duration: 1 });

  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(EMAIL).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <section
      id="contact"
      className="py-32 w-full max-w-7xl mx-auto px-6 sm:px-16 flex flex-col items-center justify-center text-center relative overflow-hidden"
    >
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-accent/5 rounded-full blur-[150px] z-0" />

      <div ref={containerRef} className="relative z-10 w-full flex flex-col items-center">

        {/* Heading */}
        <p className="text-neutral-500 text-xs tracking-[0.3em] uppercase font-bold mb-6">Get in Touch</p>
        <h2 className="text-white font-black text-[40px] sm:text-[60px] md:text-[80px] leading-none mb-6">
          Ready to build <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-accent-secondary">
            impact?
          </span>
        </h2>

        <p className="text-neutral-400 text-lg sm:text-2xl max-w-2xl font-medium mb-10">
          Let's connect. I'm available for freelance opportunities or simply just to chat.
        </p>

        {/* Email copy row */}
        <div className="flex items-center gap-3 mb-10 px-5 py-3 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md">
          <Mail size={16} className="text-accent shrink-0" />
          <span className="text-neutral-300 text-sm sm:text-base font-mono tracking-tight select-all">
            {EMAIL}
          </span>
          <button
            onClick={copyEmail}
            aria-label="Copy email address"
            className="ml-2 p-1.5 rounded-lg text-neutral-500 hover:text-white hover:bg-white/10 transition-all duration-200 active:scale-95"
          >
            <AnimatePresence mode="wait" initial={false}>
              {copied ? (
                <motion.span
                  key="check"
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.5, opacity: 0 }}
                  className="flex items-center gap-1 text-green-400 text-xs font-semibold"
                >
                  <Check size={14} /> Copied!
                </motion.span>
              ) : (
                <motion.span
                  key="copy"
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.5, opacity: 0 }}
                >
                  <Copy size={14} />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>

        {/* Main CTA — opens mail client */}
        <a href={GMAIL_LINK} target="_blank" rel="noreferrer" aria-label="Send email to Naman Sharma">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 px-10 py-5 rounded-full bg-white text-black font-bold text-lg hover:shadow-[0_0_40px_rgba(255,255,255,0.4)] transition-shadow duration-300"
          >
            Say Hello <ArrowUpRight size={20} />
          </motion.button>
        </a>

        {/* Social icon row */}
        <div className="mt-20 flex gap-5">
          {socials.map((s, i) => (
            <motion.a
              key={i}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              aria-label={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + i * 0.1 }}
              whileHover={{ y: -4, scale: 1.1 }}
              className={`p-3.5 rounded-2xl border border-white/10 bg-white/5 text-neutral-400 transition-all duration-300 ${s.hoverClass}`}
            >
              {s.icon}
            </motion.a>
          ))}
        </div>

      </div>
    </section>
  );
}
