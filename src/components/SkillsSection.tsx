"use client";
// ─── SkillsSection ─────────────────────────────────────────────────────────────
// Skill categories grid. Data arrives as props from page.tsx.

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import SectionHeader from "@/components/ui/SectionHeader";
import TagBadge from "@/components/ui/TagBadge";
import type { SkillCategoryData } from "@/types/portfolio";

const PRINCIPLES = [
  "Clean Code", "SOLID Principles", "DRY / KISS", "Atomic Design",
  "CI/CD", "Agile / Scrum", "Code Review", "TDD",
];

interface SkillsSectionProps {
  skillCategories: SkillCategoryData[];
}

export default function SkillsSection({ skillCategories }: SkillsSectionProps) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section
      id="habilidades"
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
        <SectionHeader
          label="// 03. habilidades"
          title="Stack técnico"
          subtitle="Herramientas y tecnologías que domino día a día"
        />
      </motion.div>

      {/* Skills grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: 24,
        }}
      >
        {skillCategories.map((cat, ci) => (
          <motion.div
            key={cat.id}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: ci * 0.12 }}
            className="glass"
            style={{ padding: 28 }}
            whileHover={{ y: -4 }}
          >
            {/* Category header */}
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 24 }}>
              <span style={{ fontSize: "1.3rem" }}>{cat.icon}</span>
              <h3
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: "0.95rem",
                  fontWeight: 700,
                  color: "var(--text-primary)",
                }}
              >
                {cat.title}
              </h3>
            </div>

            {/* Skill tags */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              {cat.skills.map((skill) => (
                <span
                  key={skill.name}
                  style={{
                    padding: "6px 14px",
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid var(--border)",
                    borderRadius: "8px",
                    fontSize: "0.85rem",
                    color: "var(--text-secondary)",
                    fontWeight: 500,
                    transition: "all 0.2s",
                    cursor: "default",
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.borderColor = "var(--accent)";
                    e.currentTarget.style.color = "var(--accent)";
                    e.currentTarget.style.background = "var(--accent-dim)";
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.borderColor = "var(--border)";
                    e.currentTarget.style.color = "var(--text-secondary)";
                    e.currentTarget.style.background = "rgba(255,255,255,0.03)";
                  }}
                >
                  {skill.name}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Engineering principles */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.5, duration: 0.6 }}
        style={{
          marginTop: 40,
          display: "flex",
          flexWrap: "wrap",
          gap: 12,
          justifyContent: "center",
        }}
      >
        {PRINCIPLES.map((p) => (
          <TagBadge key={p} variant="purple" size="sm">
            {p}
          </TagBadge>
        ))}
      </motion.div>
    </section>
  );
}
