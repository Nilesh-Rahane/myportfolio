import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Mail, CheckCircle, AlertCircle, MapPin, Phone } from "lucide-react";
import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { personalInfo } from "../data/portfolio";
import { useScrollAnimation, fadeUpVariants, slideLeftVariants, slideRightVariants } from "../hooks/useScrollAnimation";

const socials = [
  { name: "GitHub", url: "https://github.com/Nilesh-Rahane", Icon: FiGithub, color: "#ffffff" },
  { name: "LinkedIn", url: "https://linkedin.com/in/nilesh-rahane", Icon: FiLinkedin, color: "#0A66C2" },
  { name: "Email", url: `mailto:${personalInfo.email}`, Icon: FiMail, color: "#6C63FF" },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState(null); // null | 'sending' | 'success' | 'error'
  const [errors, setErrors] = useState({});

  const { ref: titleRef, controls: titleControls } = useScrollAnimation();
  const { ref: leftRef, controls: leftControls } = useScrollAnimation();
  const { ref: rightRef, controls: rightControls } = useScrollAnimation();

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Invalid email address";
    if (!form.message.trim()) e.message = "Message is required";
    return e;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) { setErrors(validationErrors); return; }
    setStatus("sending");
    // Simulate async send (replace with EmailJS / fetch)
    await new Promise((r) => setTimeout(r, 1500));
    setStatus("success");
    setForm({ name: "", email: "", subject: "", message: "" });
    setTimeout(() => setStatus(null), 4000);
  };

  const inputClass = (field) => `
    w-full px-4 py-3.5 rounded-xl text-sm font-inter outline-none transition-all duration-200
    bg-transparent border
    ${errors[field]
      ? "border-red-500/60 focus:border-red-500"
      : "focus:border-primary/60"
    }
  `;

  return (
    <section id="contact" className="section-padding" style={{ background: "var(--bg-secondary)" }}>
      <div className="container-custom">
        {/* Heading */}
        <motion.div
          ref={titleRef}
          initial="hidden"
          animate={titleControls}
          variants={fadeUpVariants}
          className="text-center mb-16"
        >
          <div className="section-tag justify-center mb-4">Contact</div>
          <h2 className="section-title" style={{ color: "var(--text-primary)" }}>
            Let's <span className="gradient-text">Work Together</span>
          </h2>
          <p className="mt-4 max-w-xl mx-auto text-base" style={{ color: "var(--text-secondary)" }}>
            Have a project in mind? I'd love to hear about it. Drop me a message and I'll get back to you within 24 hours.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Left info panel */}
          <motion.div
            ref={leftRef}
            initial="hidden"
            animate={leftControls}
            variants={slideLeftVariants}
            className="lg:col-span-2 flex flex-col gap-6"
          >
            {/* Info cards */}
            {[
              { Icon: MapPin, label: "Location", value: personalInfo.location, color: "#6C63FF" },
              { Icon: Mail, label: "Email", value: personalInfo.email, color: "#00D4FF" },
              { Icon: Phone, label: "Phone", value: personalInfo.phone, color: "#FF6584" },
            ].map(({ Icon, label, value, color }) => (
              <div
                key={label}
                className="glass rounded-2xl p-5 flex items-center gap-4"
                style={{ border: "1px solid var(--glass-border)" }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: `${color}18`, border: `1px solid ${color}30` }}
                >
                  <Icon size={20} style={{ color }} />
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider mb-0.5" style={{ color: "var(--text-secondary)" }}>{label}</div>
                  <div className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>{value}</div>
                </div>
              </div>
            ))}

            {/* Social links */}
            <div className="glass rounded-2xl p-5" style={{ border: "1px solid var(--glass-border)" }}>
              <p className="text-xs font-semibold uppercase tracking-wider mb-4" style={{ color: "var(--text-secondary)" }}>
                Find me on
              </p>
              <div className="flex gap-3">
                {socials.map(({ name, url, Icon, color }) => (
                  <a
                    key={name}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={name}
                    className="w-11 h-11 glass rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110 hover:-translate-y-1"
                    style={{ border: "1px solid var(--glass-border)" }}
                  >
                    <Icon size={18} style={{ color: "var(--text-secondary)" }} />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right — form */}
          <motion.div
            ref={rightRef}
            initial="hidden"
            animate={rightControls}
            variants={slideRightVariants}
            className="lg:col-span-3"
          >
            <div className="glass rounded-3xl p-8" style={{ border: "1px solid var(--glass-border)" }}>
              {status === "success" ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center gap-4 py-12 text-center"
                >
                  <div className="w-16 h-16 rounded-full flex items-center justify-center"
                    style={{ background: "rgba(16,185,129,0.15)" }}>
                    <CheckCircle size={32} className="text-emerald-400" />
                  </div>
                  <h3 className="font-outfit font-bold text-xl" style={{ color: "var(--text-primary)" }}>
                    Message Sent!
                  </h3>
                  <p style={{ color: "var(--text-secondary)" }}>
                    Thanks for reaching out. I'll reply within 24 hours.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        placeholder="Your Name"
                        value={form.name}
                        onChange={handleChange}
                        className={inputClass("name")}
                        style={{
                          borderColor: errors.name ? "rgba(239,68,68,0.6)" : "var(--glass-border)",
                          color: "var(--text-primary)",
                          background: "rgba(255,255,255,0.03)",
                        }}
                      />
                      {errors.name && (
                        <p className="text-xs text-red-400 mt-1 flex items-center gap-1">
                          <AlertCircle size={11} /> {errors.name}
                        </p>
                      )}
                    </div>
                    <div>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        placeholder="Email Address"
                        value={form.email}
                        onChange={handleChange}
                        className={inputClass("email")}
                        style={{
                          borderColor: errors.email ? "rgba(239,68,68,0.6)" : "var(--glass-border)",
                          color: "var(--text-primary)",
                          background: "rgba(255,255,255,0.03)",
                        }}
                      />
                      {errors.email && (
                        <p className="text-xs text-red-400 mt-1 flex items-center gap-1">
                          <AlertCircle size={11} /> {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    placeholder="Subject (optional)"
                    value={form.subject}
                    onChange={handleChange}
                    className={inputClass("subject")}
                    style={{
                      borderColor: "var(--glass-border)",
                      color: "var(--text-primary)",
                      background: "rgba(255,255,255,0.03)",
                    }}
                  />

                  <div>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      placeholder="Tell me about your project…"
                      value={form.message}
                      onChange={handleChange}
                      className={`${inputClass("message")} resize-none`}
                      style={{
                        borderColor: errors.message ? "rgba(239,68,68,0.6)" : "var(--glass-border)",
                        color: "var(--text-primary)",
                        background: "rgba(255,255,255,0.03)",
                      }}
                    />
                    {errors.message && (
                      <p className="text-xs text-red-400 mt-1 flex items-center gap-1">
                        <AlertCircle size={11} /> {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="btn-primary justify-center py-4 rounded-xl"
                    style={{ borderRadius: "0.75rem" }}
                  >
                    {status === "sending" ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                        Sending…
                      </>
                    ) : (
                      <>
                        <Send size={18} />
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
