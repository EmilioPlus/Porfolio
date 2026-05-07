"use client";
import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

const NAV_LINKS = [
  { href: "#inicio",     label: "Inicio" },
  { href: "#sobre-mi",  label: "Sobre mí" },
  { href: "#experiencia", label: "Experiencia" },
  { href: "#habilidades", label: "Habilidades" },
  { href: "#proyectos", label: "Proyectos" },
  { href: "#educacion", label: "Educación" },
  { href: "#contacto",  label: "Contacto" },
];

interface NavbarProps {
  email: string;
}

export default function Navbar({ email }: NavbarProps) {
  const [scrolled, setScrolled]   = useState(false);
  const [active,   setActive]     = useState("#inicio");
  const [menuOpen, setMenuOpen]   = useState(false);

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 40);
    const sections = NAV_LINKS.map(l => l.href.replace("#", ""));
    for (const id of [...sections].reverse()) {
      const el = document.getElementById(id);
      if (el && window.scrollY >= el.offsetTop - 120) {
        setActive(`#${id}`);
        break;
      }
    }
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    window.dispatchEvent(new Event("close-project-modal"));
    const el = document.getElementById(href.replace("#", ""));
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        transition: "all 0.4s cubic-bezier(0.4,0,0.2,1)",
        background: scrolled
          ? "rgba(11,13,17,0.88)"
          : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "1px solid transparent",
      }}
    >
      <nav
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "0 24px",
          height: 72,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Logo */}
        <button
          onClick={() => handleNavClick("#inicio")}
          style={{ background: "none", border: "none", cursor: "pointer" }}
          aria-label="Ir al inicio"
        >
          <span
            style={{
              fontFamily: "var(--font-display, 'Space Grotesk')",
              fontWeight: 700,
              fontSize: "1.15rem",
              letterSpacing: "-0.02em",
              color: "var(--text-primary)",
            }}
          >
            JH
            <span style={{ color: "var(--accent)" }}>.</span>
          </span>
        </button>

        {/* Desktop links */}
        <ul
          style={{
            display: "flex",
            gap: 32,
            listStyle: "none",
            alignItems: "center",
          }}
          className="hidden-mobile"
        >
          {NAV_LINKS.map(link => (
            <li key={link.href} style={{ position: "relative" }}>
              <button
                onClick={() => handleNavClick(link.href)}
                className={`nav-link${active === link.href ? " active" : ""}`}
                style={{ background: "none", border: "none", cursor: "pointer", padding: "4px 8px" }}
                aria-label={`Ir a ${link.label}`}
              >
                {link.label}
              </button>
              {active === link.href && (
                <motion.div
                  layoutId="navbar-active-indicator"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  style={{
                    position: "absolute",
                    bottom: -4,
                    left: 0,
                    right: 0,
                    height: 2,
                    background: "var(--accent)",
                    borderRadius: 4,
                  }}
                />
              )}
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a
          href={`mailto:${email}`}
          className="btn-glow hidden-mobile"
          style={{ padding: "8px 20px", fontSize: "0.875rem", textDecoration: "none" }}
          aria-label="Contactar por email"
        >
          Hablemos 🚀
        </a>

        {/* Hamburger */}
        <button
          className="show-mobile"
          onClick={() => setMenuOpen(o => !o)}
          aria-label="Abrir menú"
          style={{
            background: "none",
            border: "1px solid var(--border)",
            borderRadius: 8,
            padding: "8px 10px",
            cursor: "pointer",
            color: "var(--text-primary)",
            display: "none",
          }}
        >
          <span style={{ fontSize: "1.2rem" }}>{menuOpen ? "✕" : "☰"}</span>
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            style={{
              background: "rgba(11,13,17,0.97)",
              backdropFilter: "blur(20px)",
              borderTop: "1px solid var(--border)",
              padding: "20px 24px",
              display: "flex",
              flexDirection: "column",
              gap: 4,
            }}
          >
            {NAV_LINKS.map(link => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                style={{
                  background: active === link.href ? "var(--accent-dim)" : "none",
                  border: "none",
                  cursor: "pointer",
                  padding: "12px 16px",
                  borderRadius: 8,
                  textAlign: "left",
                  color: active === link.href ? "var(--accent)" : "var(--text-secondary)",
                  fontSize: "0.95rem",
                  fontWeight: active === link.href ? 600 : 400,
                }}
              >
                {link.label}
              </button>
            ))}
            <a
              href={`mailto:${email}`}
              className="btn-glow"
              style={{
                marginTop: 12,
                padding: "12px 20px",
                fontSize: "0.9rem",
                textAlign: "center",
                textDecoration: "none",
                display: "block",
              }}
            >
              Hablemos 🚀
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .show-mobile   { display: flex !important; }
        }
        @media (min-width: 769px) {
          .show-mobile { display: none !important; }
        }
      `}</style>
    </motion.header>
  );
}
