"use client";
// ─── ContactSection ─────────────────────────────────────────────────────────────
// Contact form connected to MongoDB via /api/contact.
// Data arrives as props from page.tsx (Server Component).

import { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import SectionHeader from "@/components/ui/SectionHeader";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import type { PersonalData } from "@/types/portfolio";

type FormState = {
  name: string;
  email: string;
  company: string;
  message: string;
};

type Status = "idle" | "loading" | "success" | "error";

interface ContactSectionProps {
  personal: PersonalData;
}

export default function ContactSection({ personal }: ContactSectionProps) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const [form, setForm] = useState<FormState>({ name: "", email: "", company: "", message: "" });
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setErrorMsg("Por favor completa todos los campos requeridos.");
      return;
    }
    setErrorMsg("");
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Error del servidor");
      setStatus("success");
      setForm({ name: "", email: "", company: "", message: "" });
    } catch {
      setStatus("error");
      setErrorMsg("Ocurrió un error. Por favor intenta de nuevo.");
    }
  };

  const contactItems = [
    {
      icon: "✉️",
      label: "Email",
      value: personal.email,
      href: `https://mail.google.com/mail/?view=cm&fs=1&to=${personal.email}`,
    },
    { icon: "💼", label: "LinkedIn", value: "Jaiber Higuita", href: personal.linkedin },
    { icon: "🔗", label: "GitHub", value: "github.com/EmilioPlus", href: personal.github },
    {
      icon: "📞",
      label: "Teléfono",
      value: personal.phone.join(" / "),
      href: `tel:${personal.phone[0].replace(/\s/g, "")}`,
    },
    { icon: "📍", label: "Ubicación", value: personal.location, href: undefined },
  ];

  return (
    <section
      id="contacto"
      ref={ref}
      style={{
        padding: "100px 24px 140px",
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
      >
        <SectionHeader
          label="// 06. contacto"
          title="Hablemos"
          subtitle="¿Tienes un proyecto en mente? Estoy disponible para nuevas oportunidades y colaboraciones."
        />
      </motion.div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: 40,
        }}
      >
        {/* Contact info */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          style={{ display: "flex", flexDirection: "column", gap: 20 }}
        >
          {contactItems.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.15 + i * 0.08 }}
              className="glass"
              style={{ padding: "18px 22px", display: "flex", gap: 14, alignItems: "center" }}
              whileHover={{ x: 4 }}
            >
              <span style={{ fontSize: "1.3rem" }}>{item.icon}</span>
              <div>
                <p
                  style={{
                    fontSize: "0.72rem",
                    color: "var(--text-muted)",
                    fontFamily: "var(--font-mono)",
                    marginBottom: 2,
                  }}
                >
                  {item.label}
                </p>
                {item.href ? (
                  <a
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    style={{
                      color: "var(--accent)",
                      fontSize: "0.875rem",
                      textDecoration: "none",
                      fontWeight: 500,
                    }}
                  >
                    {item.value}
                  </a>
                ) : (
                  <p style={{ color: "var(--accent)", fontSize: "0.875rem", fontWeight: 500 }}>
                    {item.value}
                  </p>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Contact form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass"
          style={{ padding: 36 }}
        >
          {status === "success" ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              style={{ textAlign: "center", padding: "40px 0" }}
            >
              <div style={{ fontSize: "3rem", marginBottom: 16 }}>🎉</div>
              <h3
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: "1.2rem",
                  fontWeight: 700,
                  color: "var(--text-primary)",
                  marginBottom: 8,
                }}
              >
                ¡Mensaje enviado!
              </h3>
              <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem" }}>
                Gracias por contactarme. Te responderé pronto.
              </p>
              <button
                onClick={() => setStatus("idle")}
                className="btn-outline"
                style={{ marginTop: 24, padding: "10px 24px", fontSize: "0.875rem" }}
              >
                Enviar otro mensaje
              </button>
            </motion.div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              style={{ display: "flex", flexDirection: "column", gap: 18 }}
            >
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                <div>
                  <label
                    htmlFor="contact-name"
                    style={{
                      fontSize: "0.78rem",
                      color: "var(--text-muted)",
                      display: "block",
                      marginBottom: 6,
                      fontFamily: "var(--font-mono)",
                    }}
                  >
                    Nombre *
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Tu nombre"
                    className="input-field"
                    required
                    aria-required="true"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    style={{
                      fontSize: "0.78rem",
                      color: "var(--text-muted)",
                      display: "block",
                      marginBottom: 6,
                      fontFamily: "var(--font-mono)",
                    }}
                  >
                    Email *
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="tu@email.com"
                    className="input-field"
                    required
                    aria-required="true"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-company"
                  style={{
                    fontSize: "0.78rem",
                    color: "var(--text-muted)",
                    display: "block",
                    marginBottom: 6,
                    fontFamily: "var(--font-mono)",
                  }}
                >
                  Empresa
                </label>
                <input
                  id="contact-company"
                  name="company"
                  type="text"
                  value={form.company}
                  onChange={handleChange}
                  placeholder="Nombre de tu empresa (opcional)"
                  className="input-field"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  style={{
                    fontSize: "0.78rem",
                    color: "var(--text-muted)",
                    display: "block",
                    marginBottom: 6,
                    fontFamily: "var(--font-mono)",
                  }}
                >
                  Mensaje *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Cuéntame sobre tu proyecto o propuesta..."
                  className="input-field"
                  rows={5}
                  required
                  aria-required="true"
                  style={{ resize: "vertical", minHeight: 120 }}
                />
              </div>

              {errorMsg && (
                <p role="alert" style={{ color: "#ff6b6b", fontSize: "0.82rem" }}>
                  {errorMsg}
                </p>
              )}

              <motion.button
                type="submit"
                className="btn-glow"
                style={{ padding: "14px 28px", fontSize: "0.95rem", width: "100%" }}
                disabled={status === "loading"}
                whileTap={{ scale: 0.97 }}
              >
                {status === "loading" ? (
                  <span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
                    <LoadingSpinner />
                    Enviando...
                  </span>
                ) : (
                  "Enviar mensaje 🚀"
                )}
              </motion.button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
