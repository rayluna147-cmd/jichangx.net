import React from "react";
import { Link } from "react-router";
import type { Brand } from "~/data/brands";
import { formatUnitCost } from "~/data/brands";

interface ScrollStackProps {
  brands: Brand[];
}

/**
 * Adapted from React Bits ScrollStack (https://www.reactbits.dev/components/scroll-stack)
 * Sticky folded review exhibition cards for the 6 deep brand reviews.
 */
export function ScrollStack({ brands }: ScrollStackProps) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      {brands.map((brand, idx) => (
        <article
          key={brand.slug}
          style={{
            position: "sticky",
            top: `calc(var(--header-h) + ${idx * 14}px)`,
            background: idx % 2 === 0 ? "#F3EFE3" : "#103C37",
            color: idx % 2 === 0 ? "#172321" : "#F3EFE3",
            border: "1.5px solid rgba(23, 35, 33, 0.25)",
            padding: "clamp(1.25rem, 3vw, 2.25rem)",
            display: "grid",
            gridTemplateColumns: "minmax(0, 1.35fr) minmax(0, 0.85fr)",
            gap: "1.75rem",
            alignItems: "center",
            boxShadow: "0 16px 36px rgba(16, 60, 55, 0.14)",
          }}
          className="xf-stack-card"
        >
          <div>
            <div className="mono" style={{ fontSize: "0.78rem", color: "#FF6A26", marginBottom: "0.5rem" }}>
              REPORT 0{brand.rank} // {brand.enCode} · {brand.tierLabel}
            </div>
            <h3 style={{ margin: "0 0 0.75rem", fontSize: "clamp(1.35rem, 2.6vw, 2rem)" }}>
              {brand.name}深度评测：{brand.positioning}
            </h3>
            <p style={{ margin: "0 0 1.15rem", opacity: 0.9, fontSize: "0.96rem" }}>
              {brand.editorialReason}
            </p>
            <div
              className="mono"
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "1rem",
                fontSize: "0.85rem",
                marginBottom: "1.25rem",
              }}
            >
              <span>折前月付：{brand.plan.priceCny}元</span>
              <span>月流量：{brand.plan.dataGb}GB</span>
              <span>单价：{formatUnitCost(brand)}</span>
              <span>优惠码：{brand.couponCode}</span>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
              <Link to={`/reports/${brand.slug}/`} className="xf-btn xf-btn--primary">
                阅读完整深度评测 →
              </Link>
              <Link
                to={`/explore/${brand.slug}/`}
                className={idx % 2 === 0 ? "xf-btn" : "xf-btn xf-btn--ghost-light"}
              >
                查看品牌档案
              </Link>
            </div>
          </div>

          <div style={{ overflow: "hidden", border: "1px solid rgba(164,198,181,0.3)" }}>
            <img
              src={brand.artImage}
              alt={`${brand.name}深度评测视觉封面`}
              width={640}
              height={520}
              loading="lazy"
              style={{ width: "100%", aspectRatio: "16 / 11", objectFit: "cover" }}
            />
          </div>
        </article>
      ))}
      <style>{`
        @media (max-width: 820px) {
          .xf-stack-card {
            grid-template-columns: 1fr !important;
            position: static !important;
          }
        }
      `}</style>
    </div>
  );
}
