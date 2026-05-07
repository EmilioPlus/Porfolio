"use client";
// ─── HeroSection ───────────────────────────────────────────────────────────────
// Landing hero with animated roles, stats, and theme switcher.
// Data arrives as props from page.tsx (Server Component).

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import type { PersonalData, StatData } from "@/types/portfolio";

const THEMES = [
  { id: "original", primary: "#00d4aa", secondary: "#7c6af7", label: "Neon" },
  { id: "ocean", primary: "#2563eb", secondary: "#06b6d4", label: "Océano" },
  { id: "fire", primary: "#f97316", secondary: "#ef4444", label: "Fuego" },
  { id: "cyberpunk", primary: "#d946ef", secondary: "#4f46e5", label: "Cyberpunk" },
  { id: "forest", primary: "#10b981", secondary: "#84cc16", label: "Bosque" },
  { id: "monochrome", primary: "#ffffff", secondary: "#a3a3a3", label: "Gris" },
];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] },
});

interface HeroSectionProps {
  personal: PersonalData;
  stats: StatData[];
}

export default function HeroSection({ personal, stats }: HeroSectionProps) {
  const [theme, setTheme] = useState("original");

  useEffect(() => {
    const stored = localStorage.getItem("portfolio-theme") || "original";
    setTheme(stored);
    document.documentElement.setAttribute("data-theme", stored);
  }, []);

  const changeTheme = (newTheme: string) => {
    setTheme(newTheme);
    localStorage.setItem("portfolio-theme", newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
  };

  return (
    <section
      id="inicio"
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "120px 24px 80px",
        textAlign: "center",
        position: "relative",
        zIndex: 1,
        maxWidth: 900,
        margin: "0 auto",
        width: "100%",
      }}
    >
      {/* Location badge */}
      <motion.div {...fadeUp(0.1)}>
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            padding: "6px 16px",
            borderRadius: 99,
            border: "1px solid var(--border-hover)",
            fontSize: "0.78rem",
            color: "var(--text-secondary)",
            fontFamily: "var(--font-mono)",
            marginBottom: 32,
            letterSpacing: "0.05em",
          }}
        >
          <span style={{ color: "var(--accent)" }}>●</span>
          {personal.location} · Disponible para proyectos
        </span>
      </motion.div>

      {/* Name */}
      <motion.h1
        {...fadeUp(0.2)}
        style={{
          fontFamily: "'Space Grotesk', sans-serif",
          fontSize: "clamp(2.5rem, 7vw, 5.5rem)",
          fontWeight: 800,
          lineHeight: 1.05,
          letterSpacing: "-0.03em",
          marginBottom: 16,
          color: "var(--text-primary)",
        }}
      >
        {personal.shortName.split(" ")[0]}{" "}
        <span className="gradient-text">{personal.shortName.split(" ")[1]}</span>
      </motion.h1>

      {/* Animated roles */}
      <motion.div {...fadeUp(0.35)} style={{ marginBottom: 24, height: 40 }}>
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "clamp(1rem, 2.5vw, 1.3rem)",
            color: "var(--accent)",
            fontWeight: 500,
          }}
        >
          <TypeAnimation
            sequence={personal.roles.flatMap((r) => [r, 2200])}
            wrapper="span"
            speed={55}
            repeat={Infinity}
            cursor
          />
        </span>
      </motion.div>

      {/* Bio */}
      <motion.p
        {...fadeUp(0.45)}
        style={{
          maxWidth: 680,
          fontSize: "clamp(0.95rem, 2vw, 1.1rem)",
          color: "var(--text-secondary)",
          lineHeight: 1.8,
          marginBottom: 48,
        }}
      >
        {personal.bio}
      </motion.p>

      {/* CTA buttons */}
      <motion.div
        {...fadeUp(0.55)}
        style={{ display: "flex", gap: 16, flexWrap: "wrap", justifyContent: "center", marginBottom: 80 }}
      >
        <a
          href="#contacto"
          className="btn-glow"
          onClick={(e) => {
            e.preventDefault();
            document.getElementById("contacto")?.scrollIntoView({ behavior: "smooth" });
          }}
          style={{ padding: "14px 32px", fontSize: "0.95rem", textDecoration: "none", display: "inline-block", borderRadius: 10 }}
        >
          Contáctame ✨
        </a>
        <a
          href="#experiencia"
          className="btn-outline"
          onClick={(e) => {
            e.preventDefault();
            document.getElementById("experiencia")?.scrollIntoView({ behavior: "smooth" });
          }}
          style={{ padding: "14px 32px", fontSize: "0.95rem", textDecoration: "none", display: "inline-block" }}
        >
          Ver experiencia →
        </a>
      </motion.div>

      {/* Stats row */}
      <motion.div
        {...fadeUp(0.65)}
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
          gap: 16,
          width: "100%",
          maxWidth: 760,
        }}
      >
        {stats.map((stat) => (
          <motion.div
            key={stat.label}
            whileHover={{ y: -4, scale: 1.02 }}
            transition={{ type: "spring", stiffness: 400, damping: 20 }}
            className="glass"
            style={{ padding: "20px 16px", textAlign: "center" }}
          >
            <div style={{ fontSize: "1.6rem", marginBottom: 6 }}>{stat.icon}</div>
            <div
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "1.7rem",
                fontWeight: 800,
                color: "var(--accent)",
                lineHeight: 1,
                marginBottom: 4,
              }}
            >
              {stat.value}
            </div>
            <div style={{ fontSize: "0.72rem", color: "var(--text-secondary)", lineHeight: 1.3 }}>
              {stat.label}
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Theme switcher */}
      <motion.div
        {...fadeUp(0.75)}
        style={{
          marginTop: 48,
          display: "flex",
          alignItems: "center",
          gap: 16,
          background: "rgba(255,255,255,0.02)",
          padding: "10px 20px",
          borderRadius: 99,
          border: "1px solid var(--border)",
        }}
      >
        <span style={{ fontSize: "0.85rem", color: "var(--text-secondary)", fontFamily: "var(--font-mono)" }}>
          Color:
        </span>
        <div style={{ display: "flex", gap: 10 }}>
          {THEMES.map((t) => (
            <button
              key={t.id}
              onClick={() => changeTheme(t.id)}
              aria-label={`Cambiar tema a ${t.label}`}
              style={{
                width: 24,
                height: 24,
                borderRadius: "50%",
                background: `linear-gradient(135deg, ${t.primary}, ${t.secondary})`,
                border: theme === t.id ? "2px solid var(--bg-primary)" : "2px solid transparent",
                outline: theme === t.id ? `2px solid ${t.primary}` : "none",
                cursor: "pointer",
                transition: "all 0.2s",
                opacity: theme === t.id ? 1 : 0.6,
                boxShadow: theme === t.id ? `0 0 10px ${t.primary}80` : "none",
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.opacity = "1";
                e.currentTarget.style.transform = "scale(1.1)";
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.opacity = theme === t.id ? "1" : "0.6";
                e.currentTarget.style.transform = "scale(1)";
              }}
            />
          ))}
        </div>
      </motion.div>

      {/* Scroll hint */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        style={{ marginTop: 56, color: "var(--text-muted)", fontSize: "0.75rem", letterSpacing: "0.1em" }}
      >
        ↓ scroll
      </motion.div>
    </section>
  );
}
