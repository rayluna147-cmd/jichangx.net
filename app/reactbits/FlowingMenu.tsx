import React, { useState } from "react";
import { Link } from "react-router";
import type { NavItem } from "~/data/site";

interface FlowingMenuProps {
  items: NavItem[];
  onNavigate?: () => void;
}

/**
 * Adapted from React Bits FlowingMenu (https://www.reactbits.dev/components/flowing-menu)
 * Integrated into JICHANGX X-FOLD full-screen diagonal split navigation.
 */
export function FlowingMenu({ items, onNavigate }: FlowingMenuProps) {
  const [hovered, setHovered] = useState<NavItem>(items[1] ?? items[0]);

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1.4fr) minmax(0, 0.9fr)",
        gap: "2.5rem",
        alignItems: "start",
      }}
      className="xf-flowing-menu-grid"
    >
      <ul
        style={{
          listStyle: "none",
          margin: 0,
          padding: 0,
          borderTop: "1px solid rgba(243, 239, 227, 0.22)",
        }}
      >
        {items.map((item) => {
          const active = hovered?.to === item.to;
          return (
            <li
              key={item.to}
              style={{
                borderBottom: "1px solid rgba(243, 239, 227, 0.22)",
                background: active ? "#FF6A26" : "transparent",
                color: active ? "#172321" : "#F3EFE3",
                transition: "background 0.22s ease, color 0.22s ease",
              }}
              onMouseEnter={() => setHovered(item)}
              onFocus={() => setHovered(item)}
            >
              <Link
                to={item.to}
                onClick={onNavigate}
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  justifyContent: "space-between",
                  gap: "1rem",
                  padding: "0.78rem 1rem",
                }}
              >
                <span style={{ display: "inline-flex", alignItems: "baseline", gap: "0.9rem" }}>
                  <span className="mono" style={{ fontSize: "0.78rem", opacity: 0.78 }}>
                    {item.index}
                  </span>
                  <span style={{ fontSize: "clamp(1.2rem, 2.4vw, 1.85rem)", fontWeight: 700 }}>
                    {item.label}
                  </span>
                </span>
                <span className="display-en" style={{ fontSize: "0.82rem", opacity: 0.75 }}>
                  {item.enLabel}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>

      <div
        className="xf-flowing-preview"
        style={{
          border: "1px solid rgba(232, 212, 168, 0.35)",
          background: "#172321",
          padding: "1.25rem",
          color: "#F3EFE3",
        }}
      >
        <div className="mono" style={{ fontSize: "0.75rem", color: "#E8D4A8", marginBottom: "0.75rem" }}>
          SECTION PREVIEW // {hovered.index} — {hovered.enLabel}
        </div>
        <img
          src={hovered.image}
          alt={hovered.label}
          width={640}
          height={520}
          style={{ width: "100%", aspectRatio: "640 / 420", objectFit: "cover", marginBottom: "1rem" }}
        />
        <div style={{ fontSize: "1.25rem", fontWeight: 700, marginBottom: "0.4rem" }}>
          {hovered.label}
        </div>
        <p style={{ margin: 0, fontSize: "0.92rem", color: "#A4C6B5" }}>{hovered.description}</p>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .xf-flowing-menu-grid {
            grid-template-columns: 1fr !important;
          }
          .xf-flowing-preview {
            display: none;
          }
        }
      `}</style>
    </div>
  );
}
