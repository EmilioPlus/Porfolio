"use client";
// ─── ExperienceSection ─────────────────────────────────────────────────────────
// Professional timeline. Data arrives as props from page.tsx.

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import SectionHeader from "@/components/ui/SectionHeader";
import TagBadge from "@/components/ui/TagBadge";
import type { ExperienceData } from "@/types/portfolio";

interface ExperienceSectionProps {
  experiences: ExperienceData[];
}

export default function ExperienceSection({ experiences }: ExperienceSectionProps) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section
      id="experiencia"
      ref={ref}
      style={{
        padding: "100px 24px",
        maxWidth: 900,
        margin: "0 auto",
        position: "relative",
        zIndex: 1,
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        style={{ marginBottom: 72 }}
      >
        <SectionHeader label="// 02. experiencia" title="Trayectoria profesional" />
      </motion.div>

      {/* Timeline */}
      <div style={{ position: "relative", paddingLeft: 56 }}>
        {/* Vertical line */}
        <motion.div
          initial={{ scaleY: 0 }}
          animate={inView ? { scaleY: 1 } : {}}
          transition={{ duration: 1.2, ease: [0.4, 0, 0.2, 1] }}
          style={{
            position: "absolute",
            left: 20,
            top: 0,
            bottom: 0,
            width: 2,
            background:
              "linear-gradient(to bottom, transparent, var(--accent) 15%, var(--accent-2) 85%, transparent)",
            transformOrigin: "top",
          }}
        />

        {experiences.map((exp, i) => (
          <motion.div
            key={exp.id}
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 + i * 0.18 }}
            style={{ position: "relative", marginBottom: i < experiences.length - 1 ? 48 : 0 }}
          >
            {/* Timeline dot */}
            <motion.div
              initial={{ scale: 0 }}
              animate={inView ? { scale: 1 } : {}}
              transition={{ duration: 0.4, delay: 0.3 + i * 0.18, type: "spring", stiffness: 300 }}
              style={{
                position: "absolute",
                left: -44,
                top: 24,
                width: 18,
                height: 18,
                borderRadius: "50%",
                border: `2px solid ${exp.color === "accent" ? "var(--accent)" : "var(--accent-2)"}`,
                background: "var(--bg-primary)",
                boxShadow: `0 0 14px ${
                  exp.color === "accent" ? "var(--accent-glow)" : "rgba(124,106,247,0.4)"
                }`,
              }}
            />

            {/* Experience card */}
            <motion.div
              className="glass"
              style={{ padding: 32 }}
              whileHover={{ x: 6, borderColor: "var(--border-hover)" }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
            >
              {/* Top row */}
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "flex-start",
                  justifyContent: "space-between",
                  gap: 12,
                  marginBottom: 20,
                }}
              >
                <div>
                  <h3
                    style={{
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontSize: "1.15rem",
                      fontWeight: 700,
                      color: "var(--text-primary)",
                      marginBottom: 4,
                    }}
                  >
                    {exp.role}
                  </h3>
                  <p
                    style={{
                      color: exp.color === "accent" ? "var(--accent)" : "var(--accent-2)",
                      fontWeight: 600,
                      fontSize: "0.9rem",
                    }}
                  >
                    {exp.company}
                    {exp.companyNote && (
                      <span style={{ color: "var(--text-muted)", fontWeight: 400 }}>
                        {" "}
                        {exp.companyNote}
                      </span>
                    )}
                  </p>
                </div>

                <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6 }}>
                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.8rem",
                      color: "var(--text-muted)",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {exp.period}
                  </span>
                  <TagBadge
                    variant={exp.type === "Freelance" ? "purple" : "accent"}
                    size="sm"
                  >
                    {exp.type}
                  </TagBadge>
                </div>
              </div>

              {/* Highlights */}
              <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: 10 }}>
                {exp.highlights.map((h, j) => (
                  <motion.li
                    key={j}
                    initial={{ opacity: 0, x: -10 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.4 + i * 0.18 + j * 0.07 }}
                    style={{
                      display: "flex",
                      gap: 10,
                      fontSize: "0.88rem",
                      color: "var(--text-secondary)",
                      lineHeight: 1.65,
                    }}
                  >
                    <span style={{ color: "var(--accent)", flexShrink: 0, marginTop: 3 }}>▸</span>
                    {h}
                  </motion.li>
                ))}
              </ul>

              {/* Tags */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 20 }}>
                {exp.tags.map((tag) => (
                  <TagBadge
                    key={tag}
                    variant={exp.color === "accent" ? "accent" : "purple"}
                    size="sm"
                  >
                    {tag}
                  </TagBadge>
                ))}
              </div>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
