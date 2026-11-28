import React from "react";
import { Link } from "react-router";
import { BRANDS, formatUnitCost } from "~/data/brands";
import { SITE } from "~/data/site";
import { breadcrumbJsonLd, buildMeta } from "~/lib/seo";
import { AffiliateButton, CouponCopy, RankingDisclosure } from "~/components/AffiliateWidgets";

export function meta() {
  return buildMeta({
    title: "品牌探索中心 — 六大收录机场档案与参数核验",
    description: "探索机场X收录的六个真实推广品牌：光年梯、极连云、快狸、速界、边缘节点与可信云的独立档案、折前价格、月流量与优惠码。",
    path: "/explore/",
    updatedAt: SITE.lastUpdated,
  });
}

export default function ExploreIndex() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd([{ name: "首页", path: "/" }, { name: "品牌探索", path: "/explore/" }])) }} />
      <section className="fold-band fold-band--dark" style={{ padding: "3.5rem 0" }}>
        <div className="container">
          <nav className="xf-breadcrumb"><Link to="/">首页</Link> / <span>品牌探索</span></nav>
          <div className="xf-eyebrow" style={{ color: "#E8D4A8" }}>BRAND DIRECTORY // 6 VERIFIED PROVIDERS</div>
          <h1 style={{ fontSize: "clamp(2rem, 4vw, 3.2rem)", margin: "0 0 1rem" }}>品牌探索中心</h1>
          <p style={{ maxWidth: "60ch", color: "#D7DFD5", margin: "0 0 1.5rem" }}>
            每个品牌拥有独立的 X-FOLD 档案页，完整列出已核验的折前月付价格、标称月流量、优惠码、推荐顺位说明与购买前待核实项。
          </p>
          <RankingDisclosure dark />
        </div>
      </section>

      <section className="fold-band fold-band--mineral" style={{ padding: "3.5rem 0" }}>
        <div className="container" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "1.5rem" }}>
          {BRANDS.map((b) => (
            <article key={b.slug} style={{ border: "1.5px solid #172321", background: "#F3EFE3", display: "flex", flexDirection: "column" }}>
              <img src={b.artImage} alt={`${b.name}品牌视觉`} width={640} height={520} style={{ width: "100%", aspectRatio: "16 / 10", objectFit: "cover" }} />
              <div style={{ padding: "1.35rem", flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "1rem" }}>
                <div>
                  <div className="mono" style={{ fontSize: "0.75rem", color: "#FF6A26" }}>
                    #{b.rank} // {b.enCode} · {b.tierLabel}
                  </div>
                  <h2 style={{ margin: "0.3rem 0 0.5rem", fontSize: "1.45rem" }}>{b.name}</h2>
                  <div className="mono" style={{ fontSize: "0.86rem", marginBottom: "0.75rem", color: "#103C37", fontWeight: 700 }}>
                    ¥{b.plan.priceCny}/月 · {b.plan.dataGb}GB · {formatUnitCost(b)}
                  </div>
                  <p style={{ margin: "0 0 0.9rem", fontSize: "0.9rem", color: "#40524E" }}>{b.editorialReason}</p>
                  <CouponCopy code={b.couponCode} brandName={b.name} />
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem" }}>
                  <Link to={`/explore/${b.slug}/`} className="xf-btn xf-btn--dark">品牌档案</Link>
                  <Link to={`/reports/${b.slug}/`} className="xf-btn">深度评测</Link>
                  <AffiliateButton brand={b} label="官网 ↗" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
