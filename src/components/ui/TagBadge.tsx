// ─── TagBadge ──────────────────────────────────────────────────────────────────
// Reusable tag/badge chip for tech stacks, skill labels, and project types.

interface TagBadgeProps {
  children: React.ReactNode;
  variant?: "accent" | "purple" | "neutral";
  size?: "sm" | "md";
  style?: React.CSSProperties;
}

export default function TagBadge({
  children,
  variant = "accent",
  size = "md",
  style,
}: TagBadgeProps) {
  const classMap: Record<string, string> = {
    accent: "tag",
    purple: "tag tag-purple",
    neutral: "tag",
  };

  const sizeStyle: React.CSSProperties =
    size === "sm" ? { fontSize: "0.75rem" } : { fontSize: "0.85rem" };

  return (
    <span className={classMap[variant]} style={{ ...sizeStyle, ...style }}>
      {children}
    </span>
  );
}
