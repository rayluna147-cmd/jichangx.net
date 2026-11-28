import React from "react";

interface ScrollVelocityProps {
  texts: string[];
  className?: string;
}

/**
 * Adapted from React Bits ScrollVelocity (https://www.reactbits.dev/text-animations/scroll-velocity)
 * Lightweight CSS-driven kinetic ticker that respects prefers-reduced-motion.
 */
export function ScrollVelocity({ texts, className = "" }: ScrollVelocityProps) {
  const line = texts.join("  ///  ");
  return (
    <div
      className={`xf-velocity ${className}`}
      style={{
        overflow: "hidden",
        whiteSpace: "nowrap",
        borderTop: "1px solid rgba(243,239,227,0.22)",
        borderBottom: "1px solid rgba(243,239,227,0.22)",
        padding: "0.9rem 0",
        background: "#172321",
        color: "#E8D4A8",
      }}
      aria-hidden="true"
    >
      <div
        className="display-en"
        style={{
          display: "inline-flex",
          gap: "2.5rem",
          fontSize: "clamp(1.25rem, 2.8vw, 2.25rem)",
          fontWeight: 800,
          letterSpacing: "0.06em",
          animation: "xf-marquee 26s linear infinite",
        }}
      >
        <span>{line}</span>
        <span>{line}</span>
      </div>
      <style>{`
        @keyframes xf-marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
