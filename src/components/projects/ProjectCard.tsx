"use client";
// ─── ProjectCard ───────────────────────────────────────────────────────────────
// Displays a single project as a clickable animated glass card.

import { motion } from "framer-motion";
import Image from "next/image";
import TagBadge from "@/components/ui/TagBadge";
import type { ProjectData } from "@/types/portfolio";

interface ProjectCardProps {
  project: ProjectData;
  index: number;
  inView: boolean;
  onClick: (id: string) => void;
}

export default function ProjectCard({
  project,
  index,
  inView,
  onClick,
}: ProjectCardProps) {
  return (
    <motion.div
      onClick={() => onClick(project.id)}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      className="glass"
      style={{
        padding: 32,
        cursor: "pointer",
        display: "flex",
        flexDirection: "column",
        height: "100%",
      }}
      whileHover={{ y: -6, boxShadow: "0 10px 40px rgba(0,212,170,0.1)" }}
    >
      {/* Thumbnail */}
      <motion.div
        style={{
          marginBottom: 20,
          width: "100%",
          height: "200px",
          position: "relative",
          borderRadius: 12,
          overflow: "hidden",
        }}
      >
        <Image
          src={project.images[0]}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          unoptimized
          style={{ objectFit: "cover" }}
        />
      </motion.div>

      {/* Title */}
      <motion.h3
        style={{
          fontFamily: "'Space Grotesk', sans-serif",
          fontSize: "1.4rem",
          fontWeight: 700,
          color: "var(--text-primary)",
          marginBottom: 8,
        }}
      >
        {project.title}
      </motion.h3>

      {/* Type badge */}
      <motion.div style={{ alignSelf: "flex-start", marginBottom: 16 }}>
        <TagBadge variant={project.color === "accent" ? "accent" : "purple"}>
          {project.type}
        </TagBadge>
      </motion.div>

      {/* Description */}
      <motion.p
        style={{
          color: "var(--text-secondary)",
          fontSize: "0.95rem",
          lineHeight: 1.6,
          flexGrow: 1,
        }}
      >
        {project.shortDescription}
      </motion.p>
    </motion.div>
  );
}
