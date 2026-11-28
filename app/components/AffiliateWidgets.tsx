import React, { useState } from "react";
import { Link } from "react-router";
import type { Brand } from "~/data/brands";
import { formatUnitCost } from "~/data/brands";
import { Magnet } from "~/reactbits/Magnet";

export function AffiliateButton({
  brand,
  label,
  variant = "primary",
}: {
  brand: Brand;
  label?: string;
  variant?: "primary" | "dark" | "ghost";
}) {
  const cls =
    variant === "primary"
      ? "xf-btn xf-btn--primary"
      : variant === "dark"
      ? "xf-btn xf-btn--dark"
      : "xf-btn xf-btn--ghost-light";

  return (
    <Magnet magnetStrength={5}>
      <a
        href={brand.affiliateUrl}
        target="_blank"
        rel="sponsored noopener noreferrer"
        className={cls}
        data-brand-slug={brand.slug}
      >
        {label ?? `前往${brand.name}官网注册 ↗`}
      </a>
    </Magnet>
  );
}

export function CouponCopy({
  code,
  brandName,
  dark = false,
}: {
  code: string;
  brandName: string;
  dark?: boolean;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={`复制${brandName}优惠码 ${code}`}
      className="mono"
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "0.55rem",
        padding: "0.5rem 0.85rem",
        border: `1px dashed ${dark ? "#E8D4A8" : "#103C37"}`,
        background: dark ? "rgba(232,212,168,0.12)" : "rgba(16,60,55,0.06)",
        color: dark ? "#F3EFE3" : "#172321",
        fontSize: "0.84rem",
        cursor: "pointer",
      }}
    >
      <span>优惠码: {code}</span>
      <span
        style={{
          padding: "0.1rem 0.4rem",
          background: copied ? "#103C37" : "#FF6A26",
          color: copied ? "#F3EFE3" : "#172321",
          fontWeight: 700,
          fontSize: "0.72rem",
        }}
      >
        {copied ? "已复制" : "复制"}
      </span>
    </button>
  );
}

export function RankingDisclosure({ dark = false }: { dark?: boolean }) {
  return (
    <aside
      style={{
        borderLeft: "4px solid #FF6A26",
        background: dark ? "rgba(243,239,227,0.06)" : "rgba(16,60,55,0.06)",
        padding: "1rem 1.25rem",
        fontSize: "0.88rem",
        lineHeight: 1.65,
        color: dark ? "#D7DFD5" : "#40524E",
      }}
    >
      <strong style={{ color: dark ? "#F3EFE3" : "#172321" }}>商业合作与排名透明说明：</strong>
      本站包含推广合作链接（标记 <code>rel="sponsored"</code>）。全站默认综合推荐顺位（1. 光年梯 → 2. 极连云 → 3. 快狸 → 4. 速界 → 5. 边缘节点 → 6. 可信云）为编辑部结合已知折前参数与商业合作定位设定的固定推荐顺序，<strong>不代表独立测速或稳定性排名</strong>。您可在{" "}
      <Link to="/decision-map/" style={{ textDecoration: "underline", color: "#FF6A26" }}>
        预算决策地图
      </Link>{" "}
      中按真实价格、流量或单GB成本自由重排。
    </aside>
  );
}

export function ProviderSummary({ brand }: { brand: Brand }) {
  return (
    <div
      style={{
        border: "1.5px solid #103C37",
        background: "#F3EFE3",
        padding: "1.35rem",
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr) auto",
        gap: "1.25rem",
        alignItems: "center",
      }}
      className="xf-provider-summary"
    >
      <div>
        <div className="mono" style={{ fontSize: "0.76rem", color: "#FF6A26", marginBottom: "0.3rem" }}>
          RANK #{brand.rank} // {brand.enCode} · {brand.tierLabel} · 核验于 {brand.verifiedAt}
        </div>
        <div style={{ fontSize: "1.35rem", fontWeight: 800, marginBottom: "0.4rem" }}>
          {brand.name} — {brand.plan.priceCny}元/月 · {brand.plan.dataGb}GB ({formatUnitCost(brand)})
        </div>
        <p style={{ margin: "0 0 0.85rem", fontSize: "0.92rem", color: "#40524E" }}>
          {brand.editorialReason}
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.65rem", alignItems: "center" }}>
          <CouponCopy code={brand.couponCode} brandName={brand.name} />
          <Link to={`/reports/${brand.slug}/`} className="xf-btn">
            深度评测
          </Link>
          <Link to={`/explore/${brand.slug}/`} className="xf-btn">
            品牌档案
          </Link>
        </div>
      </div>
      <div>
        <AffiliateButton brand={brand} />
      </div>
      <style>{`
        @media (max-width: 720px) {
          .xf-provider-summary {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
