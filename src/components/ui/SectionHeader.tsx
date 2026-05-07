// ─── SectionHeader ─────────────────────────────────────────────────────────────
// Reusable section header with label, title, and optional subtitle.

interface SectionHeaderProps {
  label: string;
  title: string;
  subtitle?: string;
}

export default function SectionHeader({ label, title, subtitle }: SectionHeaderProps) {
  return (
    <div style={{ marginBottom: 64, textAlign: "center" }}>
      <p className="section-label" style={{ marginBottom: 12 }}>
        {label}
      </p>
      <h2
        style={{
          fontFamily: "'Space Grotesk', sans-serif",
          fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
          fontWeight: 700,
          letterSpacing: "-0.02em",
          color: "var(--text-primary)",
        }}
      >
        {title}
      </h2>
      {subtitle && (
        <p style={{ color: "var(--text-secondary)", marginTop: 12, fontSize: "0.95rem" }}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
