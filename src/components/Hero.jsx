import { Suspense } from "react";
import { motion } from "framer-motion";
import { Link } from "react-scroll";
import { ArrowDown, Download, Sparkles } from "lucide-react";
import StarField from "./canvas/StarField";
import { personalInfo } from "../data/portfolio";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.18, delayChildren: 0.3 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1, y: 0,
    transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: "var(--bg-primary)" }}
    >
      {/* 3D Canvas background */}
      <div className="absolute inset-0 z-0">
        <Suspense fallback={null}>
          <StarField />
        </Suspense>
      </div>

      {/* Gradient overlays */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-1/3 bg-gradient-to-b from-[#0A0A0F] to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-[#0A0A0F] to-transparent" />
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background:
              "radial-gradient(ellipse 70% 60% at 50% 40%, rgba(108,99,255,0.25) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute inset-0 opacity-20"
          style={{
            background:
              "radial-gradient(ellipse 40% 40% at 70% 60%, rgba(0,212,255,0.2) 0%, transparent 60%)",
          }}
        />
      </div>

      {/* Content */}
      <div className="container-custom relative z-10 text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl mx-auto"
        >
          {/* Pill badge */}
          <motion.div variants={itemVariants} className="flex justify-center mb-8">
            <span
              className="glass inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium border"
              style={{ borderColor: "rgba(108,99,255,0.3)", color: "#6C63FF" }}
            >
              <Sparkles size={14} className="animate-pulse" />
              Available for new opportunities
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            </span>
          </motion.div>

          {/* Name */}
          <motion.h1
            variants={itemVariants}
            className="font-outfit font-black leading-none mb-4"
            style={{
              fontSize: "clamp(3rem, 10vw, 7rem)",
              letterSpacing: "-0.03em",
              color: "var(--text-primary)",
            }}
          >
            {personalInfo.name.split(" ").map((word, i) => (
              <span key={i} className={i === 1 ? "gradient-text" : ""}>{word} </span>
            ))}
          </motion.h1>

          {/* Title Badge */}
          <motion.div variants={itemVariants} className="flex justify-center mb-6">
            <span
              className="px-5 py-2 rounded-full text-sm font-semibold font-inter tracking-widest uppercase"
              style={{
                background: "rgba(108,99,255,0.12)",
                border: "1px solid rgba(108,99,255,0.3)",
                color: "#6C63FF",
              }}
            >
              {personalInfo.title}
            </span>
          </motion.div>

          {/* Tagline */}
          <motion.p
            variants={itemVariants}
            className="text-xl md:text-2xl mb-10 max-w-2xl mx-auto leading-relaxed font-inter"
            style={{ color: "var(--text-secondary)" }}
          >
            {personalInfo.tagline}{" "}
            <span
              className="font-semibold"
              style={{ color: "var(--text-primary)" }}
            >
              {personalInfo.taglineHighlight}
            </span>
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Link to="projects" smooth duration={700} offset={-80}>
              <button className="btn-primary text-base px-8 py-4">
                <Sparkles size={18} />
                View My Work
              </button>
            </Link>
            <a href={personalInfo.resumeUrl} download="Nilesh_Rahane_CV.pdf" className="btn-outline text-base px-8 py-4">
              <Download size={18} />
              Download CV
            </a>
          </motion.div>

          {/* Stats row */}
          <motion.div
            variants={itemVariants}
            className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto"
          >
            {personalInfo.stats.map((stat, i) => (
              <div
                key={i}
                className="glass rounded-2xl p-4 border text-center hover:border-primary/30 transition-all duration-300"
                style={{ borderColor: "var(--glass-border)" }}
              >
                <div
                  className="text-2xl md:text-3xl font-outfit font-bold gradient-text mb-1"
                >
                  {stat.value}
                </div>
                <div
                  className="text-xs font-medium"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.6 }}
      >
        <span className="text-xs tracking-widest uppercase" style={{ color: "var(--text-secondary)" }}>
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown size={20} style={{ color: "#6C63FF" }} />
        </motion.div>
      </motion.div>
    </section>
  );
}
