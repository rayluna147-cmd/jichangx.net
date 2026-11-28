import React from "react";
import { Link, useLoaderData } from "react-router";
import type { Route } from "./+types/explore-detail";
import { BRANDS, formatUnitCost, getBrandBySlug } from "~/data/brands";
import { breadcrumbJsonLd, buildMeta, canonicalUrl } from "~/lib/seo";
import { AffiliateButton, CouponCopy, RankingDisclosure } from "~/components/AffiliateWidgets";

export function loader({ params }: Route.LoaderArgs) {
  const brand = getBrandBySlug(params.slug ?? "");
  if (!brand) throw new Response("Brand Not Found", { status: 404 });
  return { brand };
}

export function meta({ loaderData }: Route.MetaArgs) {
  if (!loaderData?.brand) return [{ title: "品牌未找到 | 机场X" }];
  const b = loaderData.brand;
  return buildMeta({
    title: `${b.name}品牌档案：${b.plan.priceCny}元${b.plan.dataGb}GB套餐参数、优惠码${b.couponCode}与核验清单`,
    description: `${b.name}（${b.enCode}）独立品牌档案：折前月付${b.plan.priceCny}元、标称${b.plan.dataGb}GB（${formatUnitCost(b)}）、优惠码${b.couponCode}、推荐理由与待核实项。`,
    path: `/explore/${b.slug}/`,
    updatedAt: b.verifiedAt,
  });
}

export default function ExploreDetail() {
  const { brand } = useLoaderData<typeof loader>();
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${brand.name} — ${brand.plan.name}`,
    url: canonicalUrl(`/explore/${brand.slug}/`),
    provider: { "@type": "Organization", name: brand.name },
    offers: {
      "@type": "Offer",
      price: brand.plan.priceCny,
      priceCurrency: "CNY",
      description: `折前月付 ${brand.plan.priceCny} 元，每月标称 ${brand.plan.dataGb}GB 流量，优惠码 ${brand.couponCode}`,
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd([{ name: "首页", path: "/" }, { name: "品牌探索", path: "/explore/" }, { name: brand.name, path: `/explore/${brand.slug}/` }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />

      <section className="fold-band fold-band--dark" style={{ padding: "3.5rem 0" }}>
        <div
          className="container"
          style={{ display: "grid", gridTemplateColumns: "minmax(0, 1.2fr) minmax(0, 0.85fr)", gap: "2.25rem", alignItems: "center" }}
          id="xf-brand-hero"
        >
          <div>
            <nav className="xf-breadcrumb">
              <Link to="/">首页</Link> / <Link to="/explore/">品牌探索</Link> / <span>{brand.name}</span>
            </nav>
            <div className="xf-eyebrow" style={{ color: "#E8D4A8" }}>
              DOSSIER #{brand.rank} // {brand.enCode} · {brand.tierLabel}
            </div>
            <h1 style={{ fontSize: "clamp(2rem, 4vw, 3.3rem)", margin: "0 0 0.85rem" }}>
              {brand.name}品牌档案
            </h1>
            <p style={{ color: "#D7DFD5", margin: "0 0 1.4rem", fontSize: "1.02rem" }}>
              {brand.editorialReason}
            </p>
            <div
              className="mono"
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                gap: "0.75rem",
                padding: "1rem",
                background: "#172321",
                border: "1px solid rgba(232,212,168,0.3)",
                marginBottom: "1.35rem",
              }}
            >
              <div><div style={{ fontSize: "0.72rem", color: "#A4C6B5" }}>折前月付</div><strong>{brand.plan.priceCny} 元</strong></div>
              <div><div style={{ fontSize: "0.72rem", color: "#A4C6B5" }}>月标称流量</div><strong>{brand.plan.dataGb} GB</strong></div>
              <div><div style={{ fontSize: "0.72rem", color: "#A4C6B5" }}>单位流量成本</div><strong>{formatUnitCost(brand)}</strong></div>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.8rem", alignItems: "center" }}>
              <AffiliateButton brand={brand} />
              <CouponCopy code={brand.couponCode} brandName={brand.name} dark />
              <Link to={`/reports/${brand.slug}/`} className="xf-btn xf-btn--ghost-light">
                阅读 2500 字深度评测 →
              </Link>
            </div>
          </div>

          <img
            src={brand.artImage}
            alt={`${brand.name}品牌档案艺术视觉`}
            width={640}
            height={520}
            style={{ width: "100%", border: "1.5px solid rgba(232,212,168,0.4)" }}
          />
        </div>
        <style>{`@media (max-width: 860px) { #xf-brand-hero { grid-template-columns: 1fr !important; } }`}</style>
      </section>

      <section className="fold-band fold-band--mineral" style={{ padding: "3.5rem 0" }}>
        <div className="container" style={{ display: "grid", gap: "2rem" }}>
          <RankingDisclosure />

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.25rem" }}>
            <div style={{ border: "1.5px solid #103C37", padding: "1.35rem" }}>
              <h2 style={{ margin: "0 0 0.85rem", fontSize: "1.25rem" }}>核心亮点（已核验）</h2>
              <ul style={{ margin: 0, paddingLeft: "1.2rem" }}>
                {brand.highlights.map((h) => <li key={h} style={{ marginBottom: "0.45rem" }}>{h}</li>)}
              </ul>
            </div>
            <div style={{ border: "1.5px solid #172321", padding: "1.35rem" }}>
              <h2 style={{ margin: "0 0 0.85rem", fontSize: "1.25rem" }}>已知局限</h2>
              <ul style={{ margin: 0, paddingLeft: "1.2rem" }}>
                {brand.limitations.map((l) => <li key={l} style={{ marginBottom: "0.45rem" }}>{l}</li>)}
              </ul>
            </div>
            <div style={{ border: "1.5px solid #FF6A26", padding: "1.35rem", background: "#D7DFD5" }}>
              <h2 style={{ margin: "0 0 0.85rem", fontSize: "1.25rem" }}>购买前待核实项</h2>
              <ul style={{ margin: 0, paddingLeft: "1.2rem" }}>
                {brand.unverifiedItems.map((u) => <li key={u} style={{ marginBottom: "0.45rem" }}>{u}</li>)}
              </ul>
            </div>
          </div>

          <div style={{ border: "1px solid #172321", padding: "1.35rem", background: "#F3EFE3" }}>
            <h2 style={{ margin: "0 0 0.65rem", fontSize: "1.2rem" }}>综合顺位说明</h2>
            <p style={{ margin: 0, color: "#40524E" }}>{brand.rankingExplanation}</p>
          </div>

          <div>
            <h2 style={{ margin: "0 0 1rem", fontSize: "1.3rem" }}>切换查看其他收录品牌</h2>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.65rem" }}>
              {BRANDS.filter((x) => x.slug !== brand.slug).map((other) => (
                <Link key={other.slug} to={`/explore/${other.slug}/`} className="xf-btn">
                  #{other.rank} {other.name}（¥{other.plan.priceCny}/{other.plan.dataGb}G）
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
