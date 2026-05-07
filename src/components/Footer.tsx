"use client";
import { motion } from "framer-motion";
import type { PersonalData } from "@/types/portfolio";

interface FooterProps {
  personal: PersonalData;
}

export default function Footer({ personal }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer
      style={{
        borderTop: "1px solid var(--border)",
        padding: "40px 24px",
        textAlign: "center",
        position: "relative",
        zIndex: 1,
      }}
    >
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        {/* Social links */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          style={{ display: "flex", justifyContent: "center", gap: 24, marginBottom: 28 }}
        >
          {[
            { href: personal.linkedin, label: "LinkedIn", icon: "💼" },
            { href: personal.github, label: "GitHub", icon: "🔗" },
            { href: `mailto:${personal.email}`, label: "Email", icon: "✉️" },
          ].map(link => (
            <motion.a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              aria-label={link.label}
              whileHover={{ y: -3, color: "var(--accent)" }}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                color: "var(--text-muted)",
                textDecoration: "none",
                fontSize: "0.85rem",
                transition: "color 0.2s",
              }}
            >
              <span>{link.icon}</span>
              <span>{link.label}</span>
            </motion.a>
          ))}
        </motion.div>

        <div
          style={{
            width: 40,
            height: 1,
            background: "var(--border)",
            margin: "0 auto 24px",
          }}
        />

        <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", lineHeight: 1.7 }}>
          Diseñado & construido por{" "}
          <span style={{ color: "var(--accent)", fontWeight: 600 }}>{personal.shortName}</span>
          {" · "}
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem" }}>{year}</span>
        </p>
        <p style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: 6 }}>
          Built with Next.js · TypeScript · Framer Motion · MongoDB
        </p>
      </div>
    </footer>
  );
}
