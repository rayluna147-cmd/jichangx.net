import React, { useState } from "react";
import { Link } from "react-router";
import type { Route } from "./+types/home";
import { BRANDS, formatUnitCost, type BrandSlug } from "~/data/brands";
import { SITE } from "~/data/site";
import { buildMeta } from "~/lib/seo";
import { OrbitImages, type OrbitImageItem } from "~/reactbits/OrbitImages";
import { ScrollVelocity } from "~/reactbits/ScrollVelocity";
import { SplitText } from "~/reactbits/SplitText";
import { ScrollStack } from "~/reactbits/ScrollStack";
import { AffiliateButton, CouponCopy, RankingDisclosure } from "~/components/AffiliateWidgets";
import { DecisionMap } from "~/components/DecisionMap";

export function meta() {
  return buildMeta({
    title: "机场X (JICHANGX) — 机场推荐、预算决策地图与六大品牌独立评测",
    description: SITE.description,
    path: "/",
    updatedAt: SITE.lastUpdated,
  });
}

const ORBIT_ITEMS: OrbitImageItem[] = BRANDS.map((b, idx) => ({
  id: b.slug,
  src: b.artImage,
  alt: `${b.name} X-FOLD 品牌视觉`,
  label: b.name,
  meta: `¥${b.plan.priceCny}/${b.plan.dataGb}G`,
  orbit: idx % 2 === 0 ? "a" : "b",
}));

export default function Home() {
  const [activeSlug, setActiveSlug] = useState<BrandSlug>("guangnianti");
  const activeBrand = BRANDS.find((b) => b.slug === activeSlug) ?? BRANDS[0];

  return (
    <>
      {/* SCENE 01: CROSS THE LINE — Asymmetric X-FOLD Hero with Safe-Zone Typography & Dual-Track OrbitImages */}
      <section
        className="fold-band fold-band--dark"
        style={{
          padding: "clamp(2.5rem, 5vw, 4.5rem) 0 clamp(4rem, 7vw, 6rem)",
          background:
            "linear-gradient(122deg, #103C37 0%, #103C37 56%, #172321 56.2%, #172321 100%)",
        }}
      >
        <div
          className="container"
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 1.05fr) minmax(0, 1fr)",
            gap: "clamp(2rem, 4vw, 3.5rem)",
            alignItems: "center",
          }}
          id="xf-hero-grid"
        >
          {/* Safe-zone Primary Typography & CTAs (never occluded by OrbitImages) */}
          <div style={{ position: "relative", zIndex: 12 }}>
            <div className="xf-eyebrow" style={{ color: "#E8D4A8" }}>
              SCENE 01 // CROSS THE LINE · X-FOLD
            </div>
            <div
              className="display-en"
              style={{
                fontSize: "clamp(2.2rem, 5.2vw, 4.4rem)",
                fontWeight: 800,
                lineHeight: 0.94,
                color: "#FF6A26",
                marginBottom: "1rem",
              }}
            >
              CROSS. SHIFT. FIND.
            </div>
            <h1
              style={{
                fontSize: "clamp(1.75rem, 3.3vw, 2.75rem)",
                lineHeight: 1.24,
                margin: "0 0 1.15rem",
                fontWeight: 800,
                color: "#F3EFE3",
              }}
            >
              打破选择的惯性：中文机场推荐、六大品牌独立评测与预算决策地图
            </h1>
            <p
              style={{
                margin: "0 0 1.65rem",
                fontSize: "1.02rem",
                color: "#D7DFD5",
                maxWidth: "54ch",
              }}
            >
              机场X（JICHANGX）拒绝复读机式推荐榜单。我们公开核验六大品牌折前月付价格、标称月流量与优惠码，用二维坐标与透明编辑顺位，帮你在 15–25 元月付区间做出理性决策。
            </p>

            {/* Live Active Brand Bar linked with OrbitImages */}
            <div
              style={{
                padding: "0.95rem 1.1rem",
                background: "rgba(243,239,227,0.08)",
                borderLeft: "4px solid #FF6A26",
                marginBottom: "1.5rem",
              }}
            >
              <div className="mono" style={{ fontSize: "0.75rem", color: "#E8D4A8" }}>
                ORBIT LINKED // #{activeBrand.rank} {activeBrand.name} · {activeBrand.tierLabel}
              </div>
              <div style={{ fontSize: "0.96rem", marginTop: "0.25rem", color: "#F3EFE3" }}>
                折前 <strong>{activeBrand.plan.priceCny}元/月</strong> ·{" "}
                <strong>{activeBrand.plan.dataGb}GB</strong>（{formatUnitCost(activeBrand)}）· 优惠码{" "}
                <code className="mono" style={{ color: "#FF6A26" }}>{activeBrand.couponCode}</code>
              </div>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.85rem" }}>
              <Link to="/choose/" className="xf-btn xf-btn--primary">
                查看机场推荐总榜 →
              </Link>
              <Link to="/decision-map/" className="xf-btn xf-btn--ghost-light">
                打开预算决策地图
              </Link>
            </div>
          </div>

          {/* Dedicated OrbitImages Stage */}
          <div>
            <OrbitImages
              items={ORBIT_ITEMS}
              activeId={activeSlug}
              onSelect={(id) => setActiveSlug(id as BrandSlug)}
            />
          </div>
        </div>
        <style>{`
          @media (max-width: 960px) {
            #xf-hero-grid {
              grid-template-columns: 1fr !important;
            }
          }
        `}</style>
      </section>

      {/* SCENE 02: OPEN THE FOLD — Kinetic Ticker & Spatial Transition */}
      <ScrollVelocity
        texts={[
          "JICHANGX X-FOLD",
          "机场推荐 /CHOOSE/",
          "光年梯 18元 120GB",
          "极连云 18元 100GB",
          "可信云 15元 60GB",
          "DECISION MAP",
        ]}
      />

      <section className="fold-band fold-band--mineral" style={{ padding: "clamp(3rem, 6vw, 5rem) 0" }}>
        <div className="container">
          <div className="xf-eyebrow">SCENE 02 // OPEN THE FOLD</div>
          <SplitText
            text="六个真实品牌，一条透明的坐标折线"
            as="h2"
            className="xf-scene-h2"
          />
          <p style={{ maxWidth: "68ch", color: "#40524E", marginBottom: "1.75rem" }}>
            本站所有价格均按折前月付人民币核验，不虚构晚高峰测速图，不把商业合作位伪装成实测第一名。你可以先按编辑顺位快速浏览，也可以直接用下方坐标工具按价格、流量或每GB成本自由重排。
          </p>
          <RankingDisclosure />
        </div>
      </section>

      {/* SCENE 03: SIX PERSPECTIVES — Interactive 6-Brand Explorer */}
      <section className="fold-band fold-band--ink fold-cut-top" style={{ paddingBottom: "clamp(3.5rem, 6vw, 5.5rem)" }}>
        <div className="container">
          <div className="xf-eyebrow" style={{ color: "#E8D4A8" }}>
            SCENE 03 // SIX PERSPECTIVES · 六品牌互动探索
          </div>
          <h2 style={{ fontSize: "clamp(1.7rem, 3vw, 2.5rem)", margin: "0 0 1.75rem" }}>
            切换六个品牌视角：参数、优惠码与推荐理由联动
          </h2>

          {/* Brand Selector Strip */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
              gap: "0.65rem",
              marginBottom: "1.75rem",
            }}
          >
            {BRANDS.map((b) => {
              const selected = b.slug === activeBrand.slug;
              return (
                <button
                  key={b.slug}
                  type="button"
                  onClick={() => setActiveSlug(b.slug)}
                  style={{
                    textAlign: "left",
                    padding: "0.9rem 1rem",
                    border: `1.5px solid ${selected ? "#FF6A26" : "rgba(164,198,181,0.28)"}`,
                    background: selected ? "#FF6A26" : "#103C37",
                    color: selected ? "#172321" : "#F3EFE3",
                    cursor: "pointer",
                  }}
                >
                  <div className="mono" style={{ fontSize: "0.72rem", opacity: 0.85 }}>
                    #{b.rank} // {b.enCode}
                  </div>
                  <div style={{ fontWeight: 800, fontSize: "1.1rem", margin: "0.2rem 0" }}>
                    {b.name}
                  </div>
                  <div className="mono" style={{ fontSize: "0.78rem" }}>
                    ¥{b.plan.priceCny} / {b.plan.dataGb}GB
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Brand Deep Spotlight */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "minmax(0, 0.9fr) minmax(0, 1.25fr)",
              gap: "2rem",
              background: "#103C37",
              border: "1.5px solid rgba(232,212,168,0.35)",
              padding: "clamp(1.25rem, 3vw, 2.25rem)",
              alignItems: "center",
            }}
            className="xf-spotlight-grid"
          >
            <img
              src={activeBrand.artImage}
              alt={`${activeBrand.name}艺术封面`}
              width={640}
              height={520}
              style={{ width: "100%", aspectRatio: "640 / 460", objectFit: "cover" }}
            />
            <div>
              <div className="mono" style={{ fontSize: "0.78rem", color: "#E8D4A8", marginBottom: "0.45rem" }}>
                RANK #{activeBrand.rank} · {activeBrand.tierLabel} · {activeBrand.positioning}
              </div>
              <h3 style={{ fontSize: "clamp(1.6rem, 3vw, 2.3rem)", margin: "0 0 0.85rem" }}>
                {activeBrand.name}（{activeBrand.plan.priceCny}元/月 · {activeBrand.plan.dataGb}GB）
              </h3>
              <p style={{ color: "#D7DFD5", margin: "0 0 1.2rem" }}>{activeBrand.editorialReason}</p>
              <div style={{ marginBottom: "1.25rem" }}>
                <CouponCopy code={activeBrand.couponCode} brandName={activeBrand.name} dark />
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
                <AffiliateButton brand={activeBrand} />
                <Link to={`/reports/${activeBrand.slug}/`} className="xf-btn xf-btn--ghost-light">
                  阅读深度评测
                </Link>
                <Link to={`/explore/${activeBrand.slug}/`} className="xf-btn xf-btn--ghost-light">
                  品牌档案
                </Link>
              </div>
            </div>
          </div>
        </div>
        <style>{`
          @media (max-width: 860px) {
            .xf-spotlight-grid {
              grid-template-columns: 1fr !important;
            }
          }
        `}</style>
      </section>

      {/* SCENE 04: DECISION MAP — Interactive 2D Budget & Data Coordinate Tool */}
      <section className="fold-band fold-band--mineral" style={{ padding: "clamp(3.5rem, 6vw, 5.5rem) 0" }}>
        <div className="container">
          <div className="xf-eyebrow">SCENE 04 // DECISION MAP · 交互式预算决策地图</div>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "flex-end",
              gap: "1rem",
              marginBottom: "1.75rem",
            }}
          >
            <h2 style={{ fontSize: "clamp(1.7rem, 3vw, 2.5rem)", margin: 0 }}>
              拖动预算与流量滑块，实时定位你的最优月付套餐
            </h2>
            <Link to="/decision-map/" className="xf-btn xf-btn--dark">
              进入完整决策地图页 →
            </Link>
          </div>
          <DecisionMap compact />
        </div>
      </section>

      {/* SCENE 05: THE REVIEW FOLD — ScrollStack 6 Deep Brand Reviews */}
      <section className="fold-band fold-band--orange fold-cut-top" style={{ paddingBottom: "clamp(3.5rem, 6vw, 5.5rem)" }}>
        <div className="container">
          <div className="xf-eyebrow" style={{ color: "#172321" }}>
            SCENE 05 // THE REVIEW FOLD · 六篇独立深度评测
          </div>
          <h2 style={{ fontSize: "clamp(1.7rem, 3vw, 2.5rem)", margin: "0 0 1.75rem", color: "#172321" }}>
            每一篇评测都从不同预算与使用角度切入
          </h2>
          <ScrollStack brands={BRANDS} />
        </div>
      </section>

      {/* SCENE 06: KNOWLEDGE TERRAIN — Topographic Content Index */}
      <section className="fold-band fold-band--mineral" style={{ padding: "clamp(3.5rem, 6vw, 5.5rem) 0" }}>
        <div className="container">
          <div className="xf-eyebrow">SCENE 06 // KNOWLEDGE TERRAIN · 知识地形索引</div>
          <h2 style={{ fontSize: "clamp(1.7rem, 3vw, 2.5rem)", margin: "0 0 2rem" }}>
            专题研究、横向对比、客户端手册与网络百科
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: "1.25rem",
            }}
          >
            {[
              { code: "01", title: "机场推荐与预算分层", desc: "涵盖稳定机场、性价比机场、便宜机场、新手机场与长期使用策略。", to: "/choose/" },
              { code: "02", title: "套餐价格与流量研究", desc: "月付、年付风险、单GB成本公式与不限时套餐科普。", to: "/research/" },
              { code: "03", title: "八组品牌横向对比", desc: "光年梯 vs 极连云、快狸 vs 速界、快狸 vs 可信云等真实对照。", to: "/versus/" },
              { code: "04", title: "客户端使用指南", desc: "Clash Verge、Clash Meta、Shadowrocket、sing-box 与 TUN 模式。", to: "/manual/" },
              { code: "05", title: "网络百科与排障", desc: "IPLC/IEPL、延迟与带宽、流量倍率、DNS 泄漏与节点超时排查。", to: "/knowledge/" },
              { code: "06", title: "40+ 原创长尾研究", desc: "覆盖 50GB/60GB/100GB/120GB 消耗测算、三网实测与优惠码汇总。", to: "/journal/" },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                style={{
                  border: "1.5px solid #172321",
                  padding: "1.5rem",
                  background: "#F3EFE3",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: "1rem",
                }}
              >
                <div>
                  <div className="mono" style={{ fontSize: "0.78rem", color: "#FF6A26", marginBottom: "0.45rem" }}>
                    TERRAIN // {item.code}
                  </div>
                  <h3 style={{ margin: "0 0 0.5rem", fontSize: "1.25rem" }}>{item.title}</h3>
                  <p style={{ margin: 0, fontSize: "0.92rem", color: "#40524E" }}>{item.desc}</p>
                </div>
                <span className="mono" style={{ fontSize: "0.82rem", fontWeight: 700, color: "#103C37" }}>
                  探索频道 →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
