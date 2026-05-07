// ─── LoadingSpinner ────────────────────────────────────────────────────────────
// Inline CSS spinner used during form submission and data loading states.

interface LoadingSpinnerProps {
  size?: number;
  color?: string;
}

export default function LoadingSpinner({
  size = 16,
  color = "rgba(11,13,17,0.7)",
}: LoadingSpinnerProps) {
  return (
    <>
      <span
        style={{
          width: size,
          height: size,
          border: `2px solid ${color}`,
          borderTopColor: "transparent",
          borderRadius: "50%",
          display: "inline-block",
          animation: "spin 0.7s linear infinite",
          flexShrink: 0,
        }}
        aria-hidden="true"
      />
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </>
  );
}
