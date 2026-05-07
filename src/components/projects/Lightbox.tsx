"use client";
// ─── Lightbox ──────────────────────────────────────────────────────────────────
// Full-screen image viewer for HD project screenshots.

import { motion, AnimatePresence } from "framer-motion";

interface LightboxProps {
  src: string | null;
  onClose: () => void;
}

export default function Lightbox({ src, onClose }: LightboxProps) {
  return (
    <AnimatePresence>
      {src && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Vista ampliada de imagen"
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 3000,
            background: "rgba(0,0,0,0.95)",
            overflowY: "auto",
            cursor: "zoom-out",
            padding: "20px",
          }}
        >
          {/* Close button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            aria-label="Cerrar imagen"
            style={{
              position: "fixed",
              top: 24,
              right: 24,
              background: "rgba(255,255,255,0.1)",
              border: "1px solid rgba(255,255,255,0.2)",
              color: "white",
              width: 48,
              height: 48,
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              fontSize: "1.5rem",
              transition: "all 0.2s",
              zIndex: 20,
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.background = "rgba(255,255,255,0.2)";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.background = "rgba(255,255,255,0.1)";
            }}
          >
            ×
          </button>

          {/* Image */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            style={{
              width: "100%",
              maxWidth: "1200px",
              margin: "0 auto",
              paddingTop: "60px",
              paddingBottom: "60px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <img
              src={src}
              alt="Imagen ampliada HD"
              style={{
                maxWidth: "100%",
                height: "auto",
                display: "block",
                borderRadius: "12px",
                boxShadow: "0 25px 50px -12px rgba(0,0,0,0.5)",
                cursor: "default",
              }}
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
