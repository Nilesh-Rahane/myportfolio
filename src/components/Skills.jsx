import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { skills } from "../data/portfolio";
import { useScrollAnimation, fadeUpVariants, staggerContainerVariants } from "../hooks/useScrollAnimation";
import {
  SiJavascript, SiHtml5, SiKotlin, SiFirebase,
  SiGit, SiMysql, SiAndroidstudio, SiC,
} from "react-icons/si";
import { FaJava, FaDatabase, FaCode } from "react-icons/fa";
import { BiBrain } from "react-icons/bi";

const iconMap = {
  SiJava: <FaJava />,
  SiC: <SiC />,
  SiMysql: <SiMysql />,
  SiLeetcode: <BiBrain />,
  SiHtml5: <SiHtml5 />,
  SiJavascript: <SiJavascript />,
  SiKotlin: <SiKotlin />,
  SiFirebase: <SiFirebase />,
  SiGit: <SiGit />,
  SiAndroidstudio: <SiAndroidstudio />,
};

function SkillBar({ skill, index }) {
  return (
    <motion.div
      variants={fadeUpVariants}
      className="flex flex-col gap-2"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span
            className="text-lg"
            style={{ color: "#6C63FF" }}
          >
            {iconMap[skill.icon] || <FaCode />}
          </span>
          <span className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>
            {skill.name}
          </span>
        </div>
        <span className="text-xs font-mono font-bold" style={{ color: "#6C63FF" }}>
          {skill.level}%
        </span>
      </div>

      {/* Bar track */}
      <div
        className="w-full h-2 rounded-full overflow-hidden"
        style={{ background: "rgba(108,99,255,0.1)" }}
      >
        <motion.div
          className="skill-bar-fill h-full rounded-full"
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: index * 0.07, ease: [0.25, 0.46, 0.45, 0.94] }}
        />
      </div>
    </motion.div>
  );
}

const tabs = [
  { key: "technical", label: "Technical" },
  { key: "tools", label: "Tools & Platforms" },
];

export default function Skills() {
  const [activeTab, setActiveTab] = useState("technical");
  const { ref: titleRef, controls: titleControls } = useScrollAnimation();

  const currentSkills = skills[activeTab];

  return (
    <section id="skills" className="section-padding" style={{ background: "var(--bg-secondary)" }}>
      <div className="container-custom">
        {/* Heading */}
        <motion.div
          ref={titleRef}
          initial="hidden"
          animate={titleControls}
          variants={fadeUpVariants}
          className="text-center mb-12"
        >
          <div className="section-tag justify-center mb-4">Skills</div>
          <h2 className="section-title" style={{ color: "var(--text-primary)" }}>
            My <span className="gradient-text">Toolkit</span>
          </h2>
          <p className="mt-4 max-w-xl mx-auto text-base" style={{ color: "var(--text-secondary)" }}>
            Technologies and tools I've mastered to build powerful, efficient software.
          </p>
        </motion.div>

        {/* Tabs */}
        <div className="flex justify-center mb-10">
          <div className="glass rounded-full p-1.5 flex gap-1" style={{ border: "1px solid var(--glass-border)" }}>
            {tabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className="relative px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 cursor-none"
                style={{
                  color: activeTab === tab.key ? "#fff" : "var(--text-secondary)",
                }}
              >
                {activeTab === tab.key && (
                  <motion.div
                    layoutId="skill-tab-pill"
                    className="absolute inset-0 rounded-full"
                    style={{ background: "linear-gradient(135deg, #6C63FF, #00D4FF)" }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Skills grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35 }}
          >
            <motion.div
              variants={staggerContainerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto"
            >
              {currentSkills.map((skill, i) => (
                <div
                  key={skill.name}
                  className="glass rounded-2xl p-6"
                  style={{ border: "1px solid var(--glass-border)" }}
                >
                  <SkillBar skill={skill} index={i} />
                </div>
              ))}
            </motion.div>
          </motion.div>
        </AnimatePresence>

        {/* Tech cloud */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-14 text-center"
        >
          <p className="text-sm mb-6 font-medium" style={{ color: "var(--text-secondary)" }}>
            Core CS concepts I'm proficient in
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {["Arrays & Strings", "Linked Lists", "Stacks & Queues", "Trees & Graphs", "Hashing", "Monotonic Stack", "Recursion", "OOP Principles", "DBMS", "REST APIs", "Android Development", "Problem Solving"].map((tech) => (
              <span
                key={tech}
                className="glass px-4 py-2 rounded-full text-xs font-medium hover:border-primary/40 transition-all duration-200 cursor-default"
                style={{ color: "var(--text-secondary)", border: "1px solid var(--glass-border)" }}
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
