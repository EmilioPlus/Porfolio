"use client";
// ─── ProjectModal ──────────────────────────────────────────────────────────────
// Full-page animated modal that shows complete project details.
// Receives a single project and callbacks for closing and opening the lightbox.

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import TagBadge from "@/components/ui/TagBadge";
import type { ProjectData } from "@/types/portfolio";

interface ProjectModalProps {
  project: ProjectData | null;
  onClose: () => void;
  onOpenLightbox: (src: string) => void;
}

export default function ProjectModal({
  project,
  onClose,
  onOpenLightbox,
}: ProjectModalProps) {
  return (
    <AnimatePresence>
      {project && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: "fixed",
              inset: 0,
              background: "var(--bg-primary)",
              zIndex: 100,
            }}
          />

          {/* Scrollable content */}
          <div
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 2000,
              overflowY: "auto",
              pointerEvents: "auto",
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 30, scale: 0.95 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              style={{
                background: "var(--bg-primary)",
                minHeight: "100vh",
                width: "100%",
                position: "relative",
              }}
            >
              {/* Sticky back button */}
              <div
                style={{
                  position: "sticky",
                  top: 0,
                  zIndex: 102,
                  padding: "16px 24px",
                  background: "rgba(10, 10, 10, 0.8)",
                  backdropFilter: "blur(12px)",
                  borderBottom: "1px solid var(--border)",
                }}
              >
                <div style={{ maxWidth: 900, margin: "0 auto" }}>
                  <button
                    onClick={onClose}
                    aria-label="Volver al portafolio"
                    style={{
                      background: "var(--bg-card)",
                      border: "1px solid var(--border)",
                      color: "var(--text-primary)",
                      padding: "8px 16px",
                      borderRadius: "8px",
                      cursor: "pointer",
                      fontWeight: 500,
                      fontSize: "0.95rem",
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      transition: "all 0.2s",
                    }}
                    onMouseOver={(e) => {
                      e.currentTarget.style.background = "var(--bg-card-hover)";
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.background = "var(--bg-card)";
                    }}
                  >
                    ← Volver al portafolio
                  </button>
                </div>
              </div>

              {/* Content */}
              <div style={{ maxWidth: 900, margin: "0 auto", padding: "60px 24px 120px" }}>
                {/* Header */}
                <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 32, flexWrap: "wrap" }}>
                  <motion.h3
                    style={{
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontSize: "clamp(2.5rem, 5vw, 4rem)",
                      fontWeight: 700,
                      color: "var(--text-primary)",
                      lineHeight: 1.1,
                    }}
                  >
                    {project.title}
                  </motion.h3>
                  <motion.div>
                    <TagBadge variant={project.color === "accent" ? "accent" : "purple"}>
                      {project.type}
                    </TagBadge>
                  </motion.div>
                </div>

                {/* Hero image */}
                <motion.div
                  onClick={() => onOpenLightbox(project.images[0])}
                  style={{
                    marginBottom: 48,
                    width: "100%",
                    height: "400px",
                    position: "relative",
                    borderRadius: 20,
                    overflow: "hidden",
                    border: "1px solid var(--border)",
                    cursor: "zoom-in",
                  }}
                >
                  <Image
                    src={project.images[0]}
                    alt={project.title}
                    fill
                    style={{ objectFit: "cover", objectPosition: "top" }}
                    unoptimized
                  />
                </motion.div>

                {/* Short description */}
                <motion.p
                  style={{
                    color: "var(--text-secondary)",
                    fontSize: "1.2rem",
                    marginBottom: 48,
                    lineHeight: 1.8,
                  }}
                >
                  {project.shortDescription}
                </motion.p>

                {/* Detail sections */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  style={{ display: "flex", flexDirection: "column", gap: 40 }}
                >
                  {/* Tools */}
                  <div>
                    <h4 style={{ color: "var(--text-primary)", fontWeight: 600, marginBottom: 16, fontSize: "1.2rem" }}>
                      🛠️ Herramientas utilizadas
                    </h4>
                    <p style={{ color: "var(--text-secondary)", lineHeight: 1.8, fontSize: "1.05rem" }}>
                      {project.details.tools}
                    </p>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 20 }}>
                      {project.tech.map((tech) => (
                        <TagBadge key={tech} variant="purple" size="sm" style={{ background: "var(--bg-card)" }}>
                          {tech}
                        </TagBadge>
                      ))}
                    </div>
                  </div>

                  <div style={{ height: 1, background: "var(--border)" }} />

                  {/* Development */}
                  <div>
                    <h4 style={{ color: "var(--text-primary)", marginBottom: 8, fontSize: "1.1rem" }}>
                      Desarrollo
                    </h4>
                    <p style={{ color: "var(--text-secondary)", lineHeight: 1.6 }}>{project.details.development}</p>
                  </div>
                  
                  {project.details.challengeAndSolution && (
                    <div>
                      <h4 style={{ color: "var(--text-primary)", marginBottom: 8, fontSize: "1.1rem" }}>
                        Mayor Reto y Solución
                      </h4>
                      <p style={{ color: "var(--text-secondary)", lineHeight: 1.6 }}>
                        {project.details.challengeAndSolution}
                      </p>
                    </div>
                  )}

                  <div style={{ height: 1, background: "var(--border)" }} />

                  {/* Why & Benefits */}
                  <div>
                    <h4 style={{ color: "var(--text-primary)", fontWeight: 600, marginBottom: 16, fontSize: "1.2rem" }}>
                      ✨ Por qué se creó y Beneficios
                    </h4>
                    <p style={{ color: "var(--text-secondary)", lineHeight: 1.8, fontSize: "1.05rem" }}>
                      {project.details.whyAndBenefits}
                    </p>
                  </div>

                  {/* Gallery */}
                  {project.images.length > 1 && (
                    <>
                      <div style={{ height: 1, background: "var(--border)" }} />
                      <div>
                        <h4 style={{ color: "var(--text-primary)", fontWeight: 600, marginBottom: 24, fontSize: "1.2rem" }}>
                          📸 Galería del Proyecto
                        </h4>
                        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 32 }}>
                          {project.images.slice(1).map((img, i) => (
                            <div
                              key={i}
                              onClick={() => onOpenLightbox(img)}
                              role="button"
                              aria-label={`Ampliar imagen ${i + 2} de ${project.title}`}
                              tabIndex={0}
                              onKeyDown={(e) => e.key === "Enter" && onOpenLightbox(img)}
                              style={{
                                width: "100%",
                                borderRadius: 16,
                                overflow: "hidden",
                                border: "1px solid var(--border)",
                                cursor: "zoom-in",
                                background: "var(--bg-card)",
                              }}
                            >
                              <img
                                src={img}
                                alt={`${project.title} — captura ${i + 2}`}
                                style={{ width: "100%", height: "auto", display: "block", objectFit: "contain" }}
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    </>
                  )}
                </motion.div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
