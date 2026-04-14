import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Star } from "lucide-react";
import { FiGithub } from "react-icons/fi";
import { projects } from "../data/portfolio";
import { useScrollAnimation, fadeUpVariants, staggerContainerVariants } from "../hooks/useScrollAnimation";

const categories = ["All", "Web", "Android"];

function ProjectCard({ project, index }) {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotX = ((y / rect.height) - 0.5) * -12;
    const rotY = ((x / rect.width) - 0.5) * 12;
    el.style.transform = `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(1.02)`;
  };

  const handleMouseLeave = () => {
    if (cardRef.current) cardRef.current.style.transform = "";
  };

  return (
    <motion.div
      variants={fadeUpVariants}
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="tilt-card glass rounded-2xl overflow-hidden group"
      style={{
        border: "1px solid var(--glass-border)",
        transition: "transform 0.15s ease, border-color 0.3s ease, box-shadow 0.3s ease",
      }}
    >
      {/* Card image / gradient header */}
      <div
        className={`relative h-40 bg-gradient-to-br ${project.gradient} flex items-end p-5 overflow-hidden`}
      >
        {/* Shine overlay */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{ background: "linear-gradient(135deg, rgba(255,255,255,0.15) 0%, transparent 60%)" }} />

        {/* Featured badge */}
        {project.featured && (
          <span className="absolute top-3 right-3 flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full"
            style={{ background: "rgba(0,0,0,0.5)", color: "#FFD700", backdropFilter: "blur(8px)" }}>
            <Star size={10} fill="currentColor" /> Featured
          </span>
        )}

        {/* Category pill */}
        <span
          className="flex items-center gap-1 text-xs font-semibold px-3 py-1 rounded-full"
          style={{ background: "rgba(0,0,0,0.35)", color: "white", backdropFilter: "blur(8px)" }}
        >
          {project.category}
        </span>
      </div>

      {/* Card body */}
      <div className="p-6">
        <h3
          className="font-outfit font-bold text-lg mb-2 group-hover:text-primary transition-colors duration-300"
          style={{ color: "var(--text-primary)" }}
        >
          {project.title}
        </h3>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--text-secondary)" }}>
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs px-2.5 py-1 rounded-lg font-medium"
              style={{
                background: "rgba(108,99,255,0.1)",
                color: "#6C63FF",
                border: "1px solid rgba(108,99,255,0.2)",
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex gap-3">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-xl transition-all duration-200 hover:scale-105"
            style={{
              background: "rgba(255,255,255,0.06)",
              color: "var(--text-secondary)",
              border: "1px solid var(--glass-border)",
            }}
          >
            <FiGithub size={14} /> Code
          </a>
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-xl transition-all duration-200 hover:scale-105"
            style={{
              background: "linear-gradient(135deg, rgba(108,99,255,0.25), rgba(0,212,255,0.25))",
              color: "#6C63FF",
              border: "1px solid rgba(108,99,255,0.3)",
            }}
          >
            <ExternalLink size={14} /> Live Demo
          </a>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");
  const { ref: titleRef, controls: titleControls } = useScrollAnimation();

  const filtered = activeCategory === "All"
    ? projects
    : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="section-padding" style={{ background: "var(--bg-primary)" }}>
      <div className="container-custom">
        {/* Heading */}
        <motion.div
          ref={titleRef}
          initial="hidden"
          animate={titleControls}
          variants={fadeUpVariants}
          className="text-center mb-12"
        >
          <div className="section-tag justify-center mb-4">Projects</div>
          <h2 className="section-title" style={{ color: "var(--text-primary)" }}>
            Work I'm <span className="gradient-text">Proud Of</span>
          </h2>
          <p className="mt-4 max-w-xl mx-auto text-base" style={{ color: "var(--text-secondary)" }}>
            Real products shipped. Real problems solved. Each project is a story of challenge and craft.
          </p>
        </motion.div>

        {/* Filter tabs */}
        <div className="flex justify-center flex-wrap gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className="px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 cursor-none"
              style={{
                background: activeCategory === cat
                  ? "linear-gradient(135deg, #6C63FF, #00D4FF)"
                  : "var(--glass-bg)",
                color: activeCategory === cat ? "#fff" : "var(--text-secondary)",
                border: activeCategory === cat ? "none" : "1px solid var(--glass-border)",
                boxShadow: activeCategory === cat ? "0 4px 20px rgba(108,99,255,0.4)" : "none",
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Cards grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div
              variants={staggerContainerVariants}
              initial="hidden"
              animate="visible"
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filtered.map((project, i) => (
                <ProjectCard key={project.title} project={project} index={i} />
              ))}
            </motion.div>
          </motion.div>
        </AnimatePresence>

        {/* View all on GitHub */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-12"
        >
          <a
            href="https://github.com/Nilesh-Rahane"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline inline-flex"
          >
            <FiGithub size={18} />
            View All on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  );
}
