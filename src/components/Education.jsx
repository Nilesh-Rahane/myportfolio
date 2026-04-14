import { motion } from "framer-motion";
import { GraduationCap, Calendar, Star } from "lucide-react";
import { education } from "../data/portfolio";
import { useScrollAnimation, fadeUpVariants, staggerContainerVariants } from "../hooks/useScrollAnimation";

function TimelineItem({ item, index }) {
  const isLeft = index % 2 === 0;
  return (
    <motion.div
      variants={fadeUpVariants}
      className={`relative flex items-start gap-6 md:gap-0 ${
        isLeft ? "md:flex-row" : "md:flex-row-reverse"
      }`}
    >
      {/* Card */}
      <div className={`w-full md:w-5/12 ${isLeft ? "md:pr-12" : "md:pl-12"}`}>
        <div
          className="glass glass-hover rounded-2xl p-6 border transition-all duration-300"
          style={{ borderColor: "var(--glass-border)" }}
        >
          {/* Period */}
          <div
            className="flex items-center gap-2 text-xs font-semibold mb-3 uppercase tracking-wider"
            style={{ color: "#6C63FF" }}
          >
            <Calendar size={12} />
            {item.period}
          </div>

          {/* Degree */}
          <h3
            className="font-outfit font-bold text-lg mb-1 leading-tight"
            style={{ color: "var(--text-primary)" }}
          >
            {item.degree}
          </h3>

          {/* Institution */}
          <div
            className="flex items-center gap-2 mb-3 text-sm font-medium"
            style={{ color: "#00D4FF" }}
          >
            <GraduationCap size={14} />
            {item.institution}
          </div>

          {/* Description */}
          <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--text-secondary)" }}>
            {item.description}
          </p>

          {/* GPA pill */}
          <span
            className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full"
            style={{
              background: "rgba(108,99,255,0.12)",
              border: "1px solid rgba(108,99,255,0.25)",
              color: "#6C63FF",
            }}
          >
            <Star size={11} />
            GPA: {item.gpa}
          </span>
        </div>
      </div>

      {/* Center dot — hidden on mobile, shown on md+ */}
      <div className="hidden md:flex w-2/12 justify-center items-start pt-6">
        <div className="relative">
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.15 }}
            className="w-5 h-5 rounded-full z-10 relative"
            style={{
              background: "linear-gradient(135deg, #6C63FF, #00D4FF)",
              boxShadow: "0 0 16px rgba(108,99,255,0.6)",
            }}
          />
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full opacity-20 animate-ping"
            style={{ background: "rgba(108,99,255,0.4)" }}
          />
        </div>
      </div>

      {/* Empty spacer for alternating layout */}
      <div className="hidden md:block w-5/12" />
    </motion.div>
  );
}

export default function Education() {
  const { ref: titleRef, controls: titleControls } = useScrollAnimation();

  return (
    <section id="education" className="section-padding" style={{ background: "var(--bg-primary)" }}>
      <div className="container-custom">
        {/* Heading */}
        <motion.div
          ref={titleRef}
          initial="hidden"
          animate={titleControls}
          variants={fadeUpVariants}
          className="text-center mb-16"
        >
          <div className="section-tag justify-center mb-4">Education</div>
          <h2 className="section-title" style={{ color: "var(--text-primary)" }}>
            Academic <span className="gradient-text">Journey</span>
          </h2>
          <p className="mt-4 max-w-xl mx-auto text-base" style={{ color: "var(--text-secondary)" }}>
            A foundation built on rigorous learning, curiosity, and a passion for problem-solving.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="hidden md:block timeline-line" />

          <motion.div
            variants={staggerContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="flex flex-col gap-10"
          >
            {education.map((item, i) => (
              <TimelineItem key={i} item={item} index={i} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
