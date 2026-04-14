import { motion } from "framer-motion";
import { Link } from "react-scroll";
import { Code2, Heart, ArrowUp } from "lucide-react";
import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { navLinks } from "../data/portfolio";

const socials = [
  { url: "https://github.com/Nilesh-Rahane", Icon: FiGithub, label: "GitHub" },
  { url: "https://linkedin.com/in/nilesh-rahane", Icon: FiLinkedin, label: "LinkedIn" },
  { url: "mailto:nileshrahane8@gmail.com", Icon: FiMail, label: "Email" },
];

export default function Footer() {
  return (
    <footer
      className="relative pt-14 pb-8 border-t"
      style={{ background: "var(--bg-primary)", borderColor: "var(--glass-border)" }}
    >
      {/* Back to top button */}
      <div className="flex justify-center mb-10">
        <Link to="hero" smooth duration={900}>
          <motion.button
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="w-12 h-12 rounded-2xl flex items-center justify-center cursor-none transition-all duration-300 hover:shadow-lg"
            style={{
              background: "linear-gradient(135deg, #6C63FF, #00D4FF)",
              boxShadow: "0 4px 20px rgba(108,99,255,0.35)",
            }}
            aria-label="Back to top"
          >
            <ArrowUp size={20} className="text-white" />
          </motion.button>
        </Link>
      </div>

      <div className="container-custom">
        <div className="grid md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <Code2 size={15} className="text-white" />
              </div>
              <span className="font-outfit font-bold text-base" style={{ color: "var(--text-primary)" }}>
                Nilesh<span className="gradient-text">Rahane</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
              IT Student & Java Developer passionate about problem-solving, DSA, and building impactful software.
            </p>
          </div>

          {/* Nav links */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: "var(--text-secondary)" }}>
              Navigation
            </p>
            <div className="grid grid-cols-2 gap-y-2 gap-x-4">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  smooth
                  duration={700}
                  offset={-80}
                  className="text-sm font-medium hover:text-primary transition-colors duration-200 cursor-none"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Socials */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: "var(--text-secondary)" }}>
              Connect
            </p>
            <div className="flex gap-3">
              {socials.map(({ url, Icon, label }) => (
                <a
                  key={label}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-10 h-10 glass rounded-xl flex items-center justify-center hover:border-primary/40 hover:scale-110 hover:-translate-y-1 transition-all duration-300"
                  style={{ border: "1px solid var(--glass-border)" }}
                >
                  <Icon size={16} style={{ color: "var(--text-secondary)" }} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div
          className="h-px w-full mb-6"
          style={{ background: "linear-gradient(90deg, transparent, var(--glass-border), transparent)" }}
        />

        {/* Bottom row */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-3 text-xs" style={{ color: "var(--text-secondary)" }}>
          <span>
            © {new Date().getFullYear()} Nilesh Rahane. All rights reserved.
          </span>
          <span className="flex items-center gap-1.5">
            Crafted with <Heart size={12} className="text-red-400 fill-red-400" /> using React, Three.js & Framer Motion
          </span>
        </div>
      </div>
    </footer>
  );
}
