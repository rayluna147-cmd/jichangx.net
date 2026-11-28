import React from "react";

interface XFoldLogoProps {
  size?: number;
  inverted?: boolean;
  rotated?: boolean;
}

export function XFoldLogo({ size = 34, inverted = false, rotated = false }: XFoldLogoProps) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: "0.65rem" }}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        aria-hidden="true"
        style={{
          transition: "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)",
          transform: rotated ? "rotate(45deg) scale(1.06)" : "rotate(0deg)",
        }}
      >
        <rect width="64" height="64" fill={inverted ? "#F3EFE3" : "#103C37"} />
        <polygon points="8,8 26,8 56,56 38,56" fill={inverted ? "#103C37" : "#F3EFE3"} />
        <polygon points="56,8 38,8 8,56 26,56" fill="#FF6A26" opacity="0.95" />
        <polygon points="24,24 40,24 32,36" fill="#172321" />
      </svg>
      <span style={{ display: "flex", flexDirection: "column", lineHeight: 1.05 }}>
        <span
          className="display-en"
          style={{
            fontWeight: 800,
            fontSize: "1.05rem",
            letterSpacing: "0.08em",
            color: inverted ? "#F3EFE3" : "#172321",
          }}
        >
          JICHANGX
        </span>
        <span
          className="mono"
          style={{
            fontSize: "0.68rem",
            letterSpacing: "0.14em",
            color: inverted ? "#A4C6B5" : "#40524E",
          }}
        >
          机场X · X-FOLD
        </span>
      </span>
    </span>
  );
}
