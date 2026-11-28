import React, { useMemo, useState } from "react";
import { Link } from "react-router";
import { BRANDS, formatUnitCost, type Brand, type BrandSlug } from "~/data/brands";
import { AffiliateButton, CouponCopy } from "./AffiliateWidgets";

type SortKey = "rank" | "price" | "data" | "unitCost";

const X_MIN = 12;
const X_MAX = 28;
const Y_MIN = 30;
const Y_MAX = 140;

function mapX(price: number): number {
  return 68 + ((price - X_MIN) / (X_MAX - X_MIN)) * 500;
}

function mapY(dataGb: number): number {
  return 310 - ((dataGb - Y_MIN) / (Y_MAX - Y_MIN)) * 250;
}

export function DecisionMap({ compact = false }: { compact?: boolean }) {
  const [maxBudget, setMaxBudget] = useState<number>(25);
  const [minData, setMinData] = useState<number>(50);
  const [sortBy, setSortBy] = useState<SortKey>("rank");
  const [selectedSlug, setSelectedSlug] = useState<BrandSlug>("guangnianti");
  const [compareSlugs, setCompareSlugs] = useState<BrandSlug[]>([
    "guangnianti",
    "jilianyun",
    "kexinyun",
  ]);
  const [overlapExpanded, setOverlapExpanded] = useState<boolean>(true);

  const filtered = useMemo(() => {
    const list = BRANDS.filter(
      (b) => b.plan.priceCny <= maxBudget && b.plan.dataGb >= minData
    );
    return [...list].sort((a, b) => {
      if (sortBy === "price") return a.plan.priceCny - b.plan.priceCny || b.plan.dataGb - a.plan.dataGb;
      if (sortBy === "data") return b.plan.dataGb - a.plan.dataGb || a.plan.priceCny - b.plan.priceCny;
      if (sortBy === "unitCost")
        return a.plan.unitCostCnyPerGb - b.plan.unitCostCnyPerGb || a.rank - b.rank;
      return a.rank - b.rank;
    });
  }, [maxBudget, minData, sortBy]);

  const selectedBrand: Brand =
    BRANDS.find((b) => b.slug === selectedSlug) ?? BRANDS[0];

  const toggleCompare = (slug: BrandSlug) => {
    setCompareSlugs((prev) => {
      if (prev.includes(slug)) {
        return prev.length > 1 ? prev.filter((s) => s !== slug) : prev;
      }
      if (prev.length >= 3) return [...prev.slice(1), slug];
      return [...prev, slug];
    });
  };

  const comparedBrands = BRANDS.filter((b) => compareSlugs.includes(b.slug));

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.75rem" }}>
      {/* Control Bar */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "1rem",
          padding: "1.25rem",
          background: "#172321",
          color: "#F3EFE3",
          border: "1px solid rgba(164,198,181,0.3)",
        }}
      >
        <label style={{ display: "flex", flexDirection: "column", gap: "0.45rem" }}>
          <span className="mono" style={{ fontSize: "0.78rem", color: "#E8D4A8" }}>
            预算上限：{maxBudget} 元/月（折前）
          </span>
          <input
            type="range"
            min={14}
            max={28}
            step={1}
            value={maxBudget}
            onChange={(e) => setMaxBudget(Number(e.target.value))}
          />
        </label>

        <label style={{ display: "flex", flexDirection: "column", gap: "0.45rem" }}>
          <span className="mono" style={{ fontSize: "0.78rem", color: "#E8D4A8" }}>
            最低月流量需求：{minData} GB/月
          </span>
          <input
            type="range"
            min={40}
            max={130}
            step={10}
            value={minData}
            onChange={(e) => setMinData(Number(e.target.value))}
          />
        </label>

        <div style={{ display: "flex", flexDirection: "column", gap: "0.45rem" }}>
          <span className="mono" style={{ fontSize: "0.78rem", color: "#E8D4A8" }}>
            排序方式
          </span>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem" }}>
            {(
              [
                ["rank", "综合顺位"],
                ["price", "按价格"],
                ["data", "按流量"],
                ["unitCost", "按单GB成本"],
              ] as [SortKey, string][]
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setSortBy(key)}
                className="mono"
                style={{
                  padding: "0.32rem 0.6rem",
                  fontSize: "0.75rem",
                  border: "1px solid rgba(243,239,227,0.3)",
                  background: sortBy === key ? "#FF6A26" : "transparent",
                  color: sortBy === key ? "#172321" : "#F3EFE3",
                  fontWeight: sortBy === key ? 700 : 400,
                  cursor: "pointer",
                }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive 2D Map + Selected Brand Inspector */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(0, 1.35fr) minmax(0, 0.95fr)",
          gap: "1.5rem",
          alignItems: "stretch",
        }}
        className="xf-map-layout"
      >
        <div
          style={{
            background: "#103C37",
            color: "#F3EFE3",
            border: "1.5px solid #172321",
            padding: "1.1rem",
          }}
        >
          <div
            className="mono"
            style={{
              display: "flex",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "0.5rem",
              fontSize: "0.75rem",
              color: "#A4C6B5",
              marginBottom: "0.75rem",
            }}
          >
            <span>2D COORDINATE // 横轴：折前月付（元） × 纵轴：月流量（GB）</span>
            <span>符合条件：{filtered.length} / 6</span>
          </div>

          <svg
            viewBox="0 0 620 365"
            role="img"
            aria-label="六大机场品牌折前月付价格与月流量二维坐标图"
            style={{ width: "100%", height: "auto", background: "#172321" }}
          >
            {/* Grid Lines */}
            {[15, 18, 20, 25].map((p) => {
              const x = mapX(p);
              return (
                <g key={p}>
                  <line x1={x} y1={40} x2={x} y2={310} stroke="rgba(164,198,181,0.2)" strokeDasharray="4 4" />
                  <text x={x} y={334} textAnchor="middle" fill="#A4C6B5" fontSize="11" fontFamily="monospace">
                    ¥{p}
                  </text>
                </g>
              );
            })}
            {[50, 60, 100, 120].map((g) => {
              const y = mapY(g);
              return (
                <g key={g}>
                  <line x1={68} y1={y} x2={580} y2={y} stroke="rgba(164,198,181,0.2)" strokeDasharray="4 4" />
                  <text x={58} y={y + 4} textAnchor="end" fill="#A4C6B5" fontSize="11" fontFamily="monospace">
                    {g}GB
                  </text>
                </g>
              );
            })}

            {/* Active Budget & Data Feasible Zone */}
            <rect
              x={68}
              y={40}
              width={Math.max(0, Math.min(512, mapX(maxBudget) - 68))}
              height={Math.max(0, Math.min(270, mapY(minData) - 40))}
              fill="rgba(255, 106, 38, 0.14)"
              stroke="#FF6A26"
              strokeWidth="1.2"
            />

            {/* Axes */}
            <line x1={68} y1={310} x2={580} y2={310} stroke="#F3EFE3" strokeWidth="1.5" />
            <line x1={68} y1={40} x2={68} y2={310} stroke="#F3EFE3" strokeWidth="1.5" />

            {/* Brand Points */}
            {BRANDS.map((brand) => {
              const cx = mapX(brand.plan.priceCny);
              const cy = mapY(brand.plan.dataGb);
              const inFilter =
                brand.plan.priceCny <= maxBudget && brand.plan.dataGb >= minData;
              const isSelected = brand.slug === selectedBrand.slug;
              const isOverlap = brand.slug === "kuaili" || brand.slug === "sujie";
              const labelDx =
                brand.slug === "sujie" && overlapExpanded
                  ? 18
                  : brand.slug === "kuaili" && overlapExpanded
                  ? 18
                  : 14;
              const labelDy =
                brand.slug === "kuaili"
                  ? -12
                  : brand.slug === "sujie"
                  ? 16
                  : -10;

              return (
                <g
                  key={brand.slug}
                  style={{ cursor: "pointer" }}
                  onClick={() => {
                    setSelectedSlug(brand.slug);
                    if (isOverlap) setOverlapExpanded(true);
                  }}
                >
                  {isSelected && (
                    <circle
                      cx={cx}
                      cy={cy}
                      r={18}
                      fill="none"
                      stroke="#FF6A26"
                      strokeWidth="2"
                    />
                  )}
                  <circle
                    cx={cx}
                    cy={cy}
                    r={brand.slug === "sujie" ? 7 : 10}
                    fill={inFilter ? brand.accentColor : "#40524E"}
                    stroke="#F3EFE3"
                    strokeWidth={isSelected ? 2.5 : 1.2}
                    opacity={inFilter ? 1 : 0.4}
                  />
                  <text
                    x={cx + labelDx}
                    y={cy + labelDy}
                    fill={inFilter ? "#F3EFE3" : "#A4C6B5"}
                    fontSize="12"
                    fontWeight={isSelected ? "700" : "500"}
                  >
                    {brand.name} (¥{brand.plan.priceCny}/{brand.plan.dataGb}G)
                  </text>
                </g>
              );
            })}
          </svg>

          <p className="mono" style={{ margin: "0.75rem 0 0", fontSize: "0.74rem", color: "#E8D4A8" }}>
            * 注：快狸与速界真实坐标完全重合于 (15元, 50GB)，图中保留真实坐标并采用上下并列标签展开。本工具仅比较当前已知折前套餐参数，不代表网络稳定性与实际速度。
          </p>
        </div>

        {/* Selected Brand Panel */}
        <div
          style={{
            background: "#F3EFE3",
            border: "1.5px solid #103C37",
            padding: "1.35rem",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: "1rem",
          }}
        >
          <div>
            <div className="mono" style={{ fontSize: "0.75rem", color: "#FF6A26" }}>
              SELECTED NODE // #{selectedBrand.rank} · {selectedBrand.enCode}
            </div>
            <h3 style={{ margin: "0.35rem 0 0.5rem", fontSize: "1.6rem" }}>
              {selectedBrand.name}
            </h3>
            <div
              className="mono"
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: "0.5rem",
                padding: "0.75rem",
                background: "#103C37",
                color: "#F3EFE3",
                marginBottom: "0.9rem",
                fontSize: "0.82rem",
              }}
            >
              <div>
                <div style={{ opacity: 0.7, fontSize: "0.7rem" }}>折前月付</div>
                <strong>{selectedBrand.plan.priceCny} 元</strong>
              </div>
              <div>
                <div style={{ opacity: 0.7, fontSize: "0.7rem" }}>月流量</div>
                <strong>{selectedBrand.plan.dataGb} GB</strong>
              </div>
              <div>
                <div style={{ opacity: 0.7, fontSize: "0.7rem" }}>单GB成本</div>
                <strong>{formatUnitCost(selectedBrand)}</strong>
              </div>
            </div>
            <p style={{ margin: "0 0 0.9rem", fontSize: "0.92rem", color: "#40524E" }}>
              {selectedBrand.editorialReason}
            </p>
            <CouponCopy code={selectedBrand.couponCode} brandName={selectedBrand.name} />
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem" }}>
            <AffiliateButton brand={selectedBrand} />
            <Link to={`/reports/${selectedBrand.slug}/`} className="xf-btn">
              阅读评测
            </Link>
          </div>
        </div>
      </div>

      {/* Filtered Results / Empty State */}
      {filtered.length === 0 ? (
        <div
          style={{
            padding: "2rem",
            background: "#D7DFD5",
            border: "1.5px dashed #103C37",
            textAlign: "center",
          }}
        >
          <p style={{ margin: "0 0 0.85rem", fontWeight: 700 }}>
            当前条件（预算 ≤ {maxBudget} 元 且 流量 ≥ {minData} GB）下无匹配套餐。
          </p>
          <button
            type="button"
            className="xf-btn xf-btn--dark"
            onClick={() => {
              setMaxBudget(25);
              setMinData(50);
            }}
          >
            重置筛选条件
          </button>
        </div>
      ) : (
        <div className="xf-table-wrap">
          <table className="xf-data-table">
            <thead>
              <tr>
                <th>综合顺位</th>
                <th>品牌</th>
                <th>折前月付</th>
                <th>月流量</th>
                <th>单位流量成本</th>
                <th>优惠码</th>
                <th>加入对比 (最多3个)</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((b) => {
                const checked = compareSlugs.includes(b.slug);
                return (
                  <tr key={b.slug}>
                    <td className="mono">#{b.rank}</td>
                    <td>
                      <Link to={`/explore/${b.slug}/`} style={{ fontWeight: 700, textDecoration: "underline" }}>
                        {b.name}
                      </Link>
                    </td>
                    <td className="mono">{b.plan.priceCny} 元/月</td>
                    <td className="mono">{b.plan.dataGb} GB</td>
                    <td className="mono">{formatUnitCost(b)}</td>
                    <td className="mono">{b.couponCode}</td>
                    <td>
                      <button
                        type="button"
                        onClick={() => toggleCompare(b.slug)}
                        className="mono"
                        style={{
                          padding: "0.25rem 0.6rem",
                          border: "1px solid #103C37",
                          background: checked ? "#103C37" : "transparent",
                          color: checked ? "#F3EFE3" : "#172321",
                          cursor: "pointer",
                          fontSize: "0.78rem",
                        }}
                      >
                        {checked ? "已选对比 ✓" : "+ 对比"}
                      </button>
                    </td>
                    <td>
                      <a
                        href={b.affiliateUrl}
                        target="_blank"
                        rel="sponsored noopener noreferrer"
                        style={{ color: "#FF6A26", fontWeight: 700 }}
                      >
                        官网注册 ↗
                      </a>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Multi-brand Side-by-Side Comparison */}
      {!compact && comparedBrands.length > 0 && (
        <div
          style={{
            background: "#172321",
            color: "#F3EFE3",
            padding: "1.5rem",
            border: "1px solid rgba(232,212,168,0.3)",
          }}
        >
          <div className="mono" style={{ fontSize: "0.76rem", color: "#E8D4A8", marginBottom: "0.85rem" }}>
            MULTI-BRAND COMPARE // 当前对比 {comparedBrands.length} 个品牌
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: `repeat(${comparedBrands.length}, minmax(0, 1fr))`,
              gap: "1rem",
            }}
            className="xf-compare-cols"
          >
            {comparedBrands.map((b) => (
              <div
                key={b.slug}
                style={{
                  border: "1px solid rgba(164,198,181,0.28)",
                  padding: "1rem",
                  background: "#103C37",
                }}
              >
                <div className="mono" style={{ fontSize: "0.75rem", color: "#FF6A26" }}>
                  #{b.rank} · {b.enCode}
                </div>
                <h4 style={{ margin: "0.3rem 0 0.6rem", fontSize: "1.25rem" }}>{b.name}</h4>
                <ul className="mono" style={{ listStyle: "none", padding: 0, margin: "0 0 0.85rem", fontSize: "0.83rem" }}>
                  <li>折前价格：{b.plan.priceCny} 元/月</li>
                  <li>标称流量：{b.plan.dataGb} GB</li>
                  <li>单GB成本：{formatUnitCost(b)}</li>
                  <li>优惠码：{b.couponCode}</li>
                </ul>
                <p style={{ fontSize: "0.85rem", color: "#D7DFD5", margin: "0 0 0.9rem" }}>
                  {b.positioning}
                </p>
                <a
                  href={b.affiliateUrl}
                  target="_blank"
                  rel="sponsored noopener noreferrer"
                  className="xf-btn xf-btn--primary"
                  style={{ width: "100%", padding: "0.55rem 0.9rem", fontSize: "0.84rem" }}
                >
                  前往{b.name} ↗
                </a>
              </div>
            ))}
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 900px) {
          .xf-map-layout,
          .xf-compare-cols {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
