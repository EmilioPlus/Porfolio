"use client";
// ─── ProjectsSection ───────────────────────────────────────────────────────────
// Orchestrates the project grid, modal, and lightbox.
// Data arrives as props from the Server Component (page.tsx).

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import SectionHeader from "@/components/ui/SectionHeader";
import ProjectCard from "@/components/projects/ProjectCard";
import ProjectModal from "@/components/projects/ProjectModal";
import Lightbox from "@/components/projects/Lightbox";
import type { ProjectData } from "@/types/portfolio";

interface ProjectsSectionProps {
  projects: ProjectData[];
}

export default function ProjectsSection({ projects }: ProjectsSectionProps) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [expandedImage, setExpandedImage] = useState<string | null>(null);

  const selectedProject = projects.find((p) => p.id === selectedId) ?? null;

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setExpandedImage(null);
        setSelectedId(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Lock body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = selectedId ? "hidden" : "unset";
    return () => { document.body.style.overflow = "unset"; };
  }, [selectedId]);

  return (
    <section
      id="proyectos"
      ref={ref}
      style={{ padding: "100px 24px", maxWidth: 1100, margin: "0 auto" }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
      >
        <SectionHeader
          label="// 04. proyectos"
          title="Proyectos Destacados"
          subtitle="Haz clic en las tarjetas para ver más detalles sobre el desarrollo."
        />
      </motion.div>

      {/* Project grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: 32,
        }}
      >
        {projects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={index}
            inView={inView}
            onClick={setSelectedId}
          />
        ))}
      </div>

      {/* Project detail modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedId(null)}
        onOpenLightbox={setExpandedImage}
      />

      {/* HD image lightbox */}
      <Lightbox src={expandedImage} onClose={() => setExpandedImage(null)} />
    </section>
  );
}
