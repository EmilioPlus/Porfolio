"use client";
// ─── AboutSection ──────────────────────────────────────────────────────────────
// Displays personal info and tech stack. Data arrives as props from page.tsx.

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import SectionHeader from "@/components/ui/SectionHeader";
import TagBadge from "@/components/ui/TagBadge";
import type { PersonalData, TechStackData } from "@/types/portfolio";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] },
});

const VALUES = [
  {
    icon: "🎯",
    title: "Enfoque en calidad",
    desc: "Código limpio, componentes reutilizables y pruebas sólidas. Cada línea tiene un propósito.",
  },
  {
    icon: "⚡",
    title: "Rendimiento primero",
    desc: "+40 puntos en Lighthouse mediante code splitting, lazy loading y memoización inteligente.",
  },
  {
    icon: "🤖",
    title: "IA como superpoder",
    desc: "Integración de OpenAI y Claude para automatizar flujos complejos y potenciar productos.",
  },
  {
    icon: "🚀",
    title: "Mentalidad ágil",
    desc: "Entregas semanales en equipos multidisciplinarios con Jira, Scrum y CI/CD.",
  },
];

interface AboutSectionProps {
  personal: PersonalData;
  techStack: TechStackData[];
}

export default function AboutSection({ personal, techStack }: AboutSectionProps) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 });

  return (
    <section
      id="sobre-mi"
      ref={ref}
      style={{
        padding: "100px 24px",
        maxWidth: 1100,
        margin: "0 auto",
        position: "relative",
        zIndex: 1,
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
      >
        <SectionHeader label="// 01. sobre mí" title="Quién soy & qué hago" />
      </motion.div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: 40,
          alignItems: "start",
        }}
      >
        {/* Left — contact card */}
        <motion.div
          {...fadeUp(0.1)}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          className="glass"
          style={{ padding: 36 }}
        >
          <div
            style={{
              width: 80,
              height: 80,
              borderRadius: "50%",
              background: "var(--bg-primary)",
              border: "1px solid var(--border)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "2.5rem",
              marginBottom: 24,
            }}
          >
            ⚡
          </div>

          <h3
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "1.6rem",
              fontWeight: 700,
              marginBottom: 24,
              color: "var(--text-primary)",
            }}
          >
            Conectemos
          </h3>

          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {[
              { icon: "📍", text: personal.location },
              { icon: "✉️", text: personal.email, href: `mailto:${personal.email}` },
              { icon: "💼", text: "LinkedIn", href: personal.linkedin },
              { icon: "🔗", text: "GitHub", href: personal.github },
            ].map((item) => (
              <div key={item.text} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ fontSize: "1rem" }}>{item.icon}</span>
                {item.href ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      color: "var(--accent)",
                      fontSize: "0.875rem",
                      textDecoration: "none",
                      transition: "opacity 0.2s",
                    }}
                    onMouseOver={(e) => (e.currentTarget.style.opacity = "0.75")}
                    onMouseOut={(e) => (e.currentTarget.style.opacity = "1")}
                  >
                    {item.text}
                  </a>
                ) : (
                  <span style={{ color: "var(--text-secondary)", fontSize: "0.875rem" }}>
                    {item.text}
                  </span>
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right — values + tech stack */}
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          {VALUES.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: 30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.1 }}
              className="glass"
              style={{ padding: "20px 24px", display: "flex", gap: 16, alignItems: "flex-start" }}
              whileHover={{ x: 4 }}
            >
              <span style={{ fontSize: "1.4rem", flexShrink: 0 }}>{item.icon}</span>
              <div>
                <p style={{ fontWeight: 600, fontSize: "0.95rem", marginBottom: 4, color: "var(--text-primary)" }}>
                  {item.title}
                </p>
                <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", lineHeight: 1.6 }}>
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}

          {/* Tech stack */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="glass"
            style={{ padding: "20px 24px", overflow: "hidden" }}
          >
            <p
              style={{
                fontSize: "0.72rem",
                fontFamily: "var(--font-mono)",
                color: "var(--text-muted)",
                marginBottom: 14,
                letterSpacing: "0.1em",
              }}
            >
              TECH STACK
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {techStack.map((tech) => (
                <motion.div key={tech.name} whileHover={{ scale: 1.05, y: -2 }}>
                  <TagBadge variant="accent" style={{ cursor: "default" }}>
                    {tech.icon} {tech.name}
                  </TagBadge>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
