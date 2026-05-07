"use client";
// ─── EducationSection ──────────────────────────────────────────────────────────
// Academic background and languages. Data arrives as props from page.tsx.

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import SectionHeader from "@/components/ui/SectionHeader";
import type { EducationData } from "@/types/portfolio";

// Languages are static content — no need to store in DB
const LANGUAGES = [
  { name: "Español", flag: "🇨🇴", level: "Nativo", percent: 100 },
  { name: "Inglés", flag: "🇺🇸", level: "Intermedio (A2 → en progreso)", percent: 45 },
];

interface EducationSectionProps {
  education: EducationData[];
}

export default function EducationSection({ education }: EducationSectionProps) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 });

  return (
    <section
      id="educacion"
      ref={ref}
      style={{
        padding: "100px 24px",
        maxWidth: 1000,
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
        <SectionHeader label="// 04. educación & idiomas" title="Formación académica" />
      </motion.div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: 28,
        }}
      >
        {/* Education cards */}
        {education.map((edu, i) => (
          <motion.div
            key={edu.degree}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: i * 0.15 }}
            className="glass"
            style={{ padding: 32 }}
            whileHover={{ y: -4 }}
          >
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: 14,
                background: "var(--accent-dim)",
                border: "1px solid rgba(0,212,170,0.2)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "1.6rem",
                marginBottom: 20,
              }}
            >
              {edu.icon}
            </div>
            <h3
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "1.05rem",
                fontWeight: 700,
                color: "var(--text-primary)",
                marginBottom: 8,
                lineHeight: 1.4,
              }}
            >
              {edu.degree}
            </h3>
            <p style={{ color: "var(--accent)", fontSize: "0.875rem", fontWeight: 600, marginBottom: 6 }}>
              {edu.institution}
            </p>
            <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.78rem", color: "var(--text-muted)" }}>
              {edu.year}
            </p>
          </motion.div>
        ))}

        {/* Continuous learning card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="glass"
          style={{ padding: 32 }}
          whileHover={{ y: -4 }}
        >
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              background: "var(--accent-2-dim)",
              border: "1px solid rgba(124,106,247,0.2)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "1.6rem",
              marginBottom: 20,
            }}
          >
            🌱
          </div>
          <h3
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "1.05rem",
              fontWeight: 700,
              color: "var(--text-primary)",
              marginBottom: 8,
            }}
          >
            Aprendizaje continuo
          </h3>
          <p style={{ color: "var(--accent-2)", fontSize: "0.875rem", fontWeight: 600, marginBottom: 6 }}>
            Udemy · Platzi · Frontend Masters
          </p>
          <p style={{ color: "var(--text-secondary)", fontSize: "0.85rem", lineHeight: 1.6 }}>
            Cursos especializados en React avanzado, arquitectura frontend, AWS, y automatización con IA.
          </p>
        </motion.div>

        {/* Languages card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="glass"
          style={{ padding: 32 }}
          whileHover={{ y: -4 }}
        >
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              background: "var(--accent-dim)",
              border: "1px solid rgba(0,212,170,0.2)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "1.6rem",
              marginBottom: 20,
            }}
          >
            🌐
          </div>
          <h3
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "1.05rem",
              fontWeight: 700,
              color: "var(--text-primary)",
              marginBottom: 20,
            }}
          >
            Idiomas
          </h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {LANGUAGES.map((lang) => (
              <div key={lang.name}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                  <span style={{ fontSize: "0.875rem", color: "var(--text-secondary)", fontWeight: 500 }}>
                    {lang.flag} {lang.name}
                  </span>
                  <span style={{ fontSize: "0.78rem", color: "var(--accent)", fontFamily: "var(--font-mono)" }}>
                    {lang.level}
                  </span>
                </div>
                <div className="skill-bar-bg">
                  <motion.div
                    className="skill-bar-fill"
                    initial={{ width: 0 }}
                    animate={inView ? { width: `${lang.percent}%` } : { width: 0 }}
                    transition={{ duration: 1.1, delay: 0.4, ease: [0.4, 0, 0.2, 1] }}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
