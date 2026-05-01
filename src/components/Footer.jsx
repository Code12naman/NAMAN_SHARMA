import { FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import { Mail } from 'lucide-react';

const EMAIL      = 'namansharma102938@gmail.com';
const GMAIL_LINK = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}&su=Hi&body=Hi%20Naman!`;
const GITHUB   = 'https://github.com/Code12naman';
const LINKEDIN = 'https://www.linkedin.com/in/naman-sharma-240a91292';

const footerLinks = [
  {
    href: GITHUB,
    icon: <FaGithub size={18} />,
    label: 'GitHub profile',
    hover: 'hover:text-white hover:shadow-[0_0_12px_rgba(255,255,255,0.2)]',
  },
  {
    href: LINKEDIN,
    icon: <FaLinkedinIn size={18} />,
    label: 'LinkedIn profile',
    hover: 'hover:text-blue-400 hover:shadow-[0_0_12px_rgba(59,130,246,0.3)]',
  },
  {
    href: GMAIL_LINK,
    icon: <Mail size={18} />,
    label: 'Send email',
    hover: 'hover:text-accent hover:shadow-[0_0_12px_rgba(59,130,246,0.3)]',
  },
];

const Footer = () => {
  return (
    <footer className="w-full py-8 border-t border-white/5 mt-auto bg-darker">
      <div className="flex flex-col sm:flex-row justify-between items-center w-full max-w-7xl mx-auto px-6 sm:px-16 gap-5">

        {/* Left — copyright */}
        <p className="text-neutral-500 font-medium text-sm">
          &copy; {new Date().getFullYear()} Naman Sharma. All rights reserved.
        </p>

        {/* Centre — social icons */}
        <div className="flex items-center gap-4">
          {footerLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              aria-label={link.label}
              className={`p-2.5 rounded-xl bg-white/5 border border-white/8 text-neutral-500 transition-all duration-300 hover:scale-110 hover:-translate-y-0.5 ${link.hover}`}
            >
              {link.icon}
            </a>
          ))}
        </div>

        {/* Right — built with */}
        <p className="text-neutral-500 font-medium text-sm">
          Built with React &amp; Tailwind CSS
        </p>

      </div>
    </footer>
  );
};

export default Footer;
