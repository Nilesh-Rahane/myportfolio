import { motion } from "framer-motion";
import { MapPin, Mail, Phone, User } from "lucide-react";
import { personalInfo } from "../data/portfolio";
import {
  useScrollAnimation,
  fadeUpVariants,
  staggerContainerVariants,
  slideLeftVariants,
  slideRightVariants,
} from "../hooks/useScrollAnimation";

function AnimatedCounter({ value }) {
  const numericValue = parseInt(value.replace(/\D/g, ""));
  const suffix = value.replace(/[0-9]/g, "");
  return (
    <motion.span
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
    >
      <motion.span
        initial={{ opacity: 0 }}
        whileInView={{
          opacity: 1,
          transition: { duration: 0.6 },
        }}
        viewport={{ once: true }}
      >
        {numericValue}{suffix}
      </motion.span>
    </motion.span>
  );
}

export default function About() {
  const { ref: leftRef, controls: leftControls } = useScrollAnimation();
  const { ref: rightRef, controls: rightControls } = useScrollAnimation();
  const { ref: titleRef, controls: titleControls } = useScrollAnimation();

  return (
    <section id="about" className="section-padding" style={{ background: "var(--bg-secondary)" }}>
      <div className="container-custom">
        {/* Section heading */}
        <motion.div
          ref={titleRef}
          initial="hidden"
          animate={titleControls}
          variants={fadeUpVariants}
          className="text-center mb-16"
        >
          <div className="section-tag justify-center mb-4">About Me</div>
          <h2 className="section-title" style={{ color: "var(--text-primary)" }}>
            The Person Behind{" "}
            <span className="gradient-text">the Code</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — Avatar + info cards */}
          <motion.div
            ref={leftRef}
            initial="hidden"
            animate={leftControls}
            variants={slideLeftVariants}
            className="flex flex-col items-center lg:items-start gap-6"
          >
            {/* Avatar */}
            <div className="relative">
              <div
                className="w-56 h-56 md:w-72 md:h-72 rounded-3xl overflow-hidden glass-hover glass"
                style={{ border: "1px solid var(--glass-border)" }}
              >
                <div
                  className="w-full h-full flex items-center justify-center text-8xl"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(108,99,255,0.15) 0%, rgba(0,212,255,0.15) 100%)",
                  }}
                >
                  <User
                    size={100}
                    strokeWidth={1}
                    style={{ color: "#6C63FF", opacity: 0.5 }}
                  />
                </div>
              </div>
              {/* Floating badges */}
              <motion.div
                animate={{ y: [-5, 5, -5] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-4 -right-4 glass rounded-2xl px-4 py-2 text-sm font-semibold shadow-lg"
                style={{ borderColor: "rgba(108,99,255,0.4)", border: "1px solid", color: "#6C63FF" }}
              >
                ⚡ Java Developer
              </motion.div>
              <motion.div
                animate={{ y: [5, -5, 5] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute -bottom-4 -left-4 glass rounded-2xl px-4 py-2 text-sm font-semibold shadow-lg"
                style={{ borderColor: "rgba(0,212,255,0.4)", border: "1px solid", color: "#00D4FF" }}
              >
                🧠 300+ LeetCode
              </motion.div>
            </div>

            {/* Info pills */}
            <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
              {[
                { icon: <MapPin size={14} />, text: personalInfo.location },
                { icon: <Mail size={14} />, text: personalInfo.email },
                { icon: <Phone size={14} />, text: personalInfo.phone },
              ].map((item, i) => (
                <span
                  key={i}
                  className="flex items-center gap-2 glass px-4 py-2 rounded-full text-sm"
                  style={{ color: "var(--text-secondary)" }}
                >
                  <span style={{ color: "#6C63FF" }}>{item.icon}</span>
                  {item.text}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right — Bio + stats */}
          <motion.div
            ref={rightRef}
            initial="hidden"
            animate={rightControls}
            variants={slideRightVariants}
            className="flex flex-col gap-6"
          >
            <div>
              <p className="text-lg leading-relaxed mb-4" style={{ color: "var(--text-secondary)" }}>
                {personalInfo.bio}
              </p>
              <p className="text-lg leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                {personalInfo.bio2}
              </p>
            </div>

            {/* Stats grid */}
            <motion.div
              variants={staggerContainerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4 mt-4"
            >
              {personalInfo.stats.map((stat, i) => (
                <motion.div
                  key={i}
                  variants={fadeUpVariants}
                  className="glass glass-hover rounded-2xl p-5"
                  style={{ border: "1px solid var(--glass-border)" }}
                >
                  <div
                    className="text-3xl font-outfit font-bold gradient-text mb-1"
                  >
                    <AnimatedCounter value={stat.value} />
                  </div>
                  <div className="text-sm" style={{ color: "var(--text-secondary)" }}>
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <a href={personalInfo.resumeUrl} download="Nilesh_Rahane_CV.pdf" className="btn-primary self-start mt-2">
              Download Full CV
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
