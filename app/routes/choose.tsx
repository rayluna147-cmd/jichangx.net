import React from "react";
import { Link, useLoaderData } from "react-router";
import { BRANDS, formatUnitCost } from "~/data/brands";
import { SITE } from "~/data/site";
import { getArticlesByCategory } from "~/lib/content.server";
import { breadcrumbJsonLd, buildMeta, canonicalUrl } from "~/lib/seo";
import { AffiliateButton, CouponCopy, RankingDisclosure } from "~/components/AffiliateWidgets";
import { DecisionMap } from "~/components/DecisionMap";

export function loader() {
  const subClusters = getArticlesByCategory("choose").map((a) => ({
    slug: a.slug,
    title: a.title,
    description: a.description,
    keyword: a.keyword,
    url: a.url,
  }));
  return { subClusters };
}

export function meta() {
  return buildMeta({
    title: "2026 机场推荐：六大月付品牌排行、折前价格与单位流量成本对比",
    description:
      "机场X核心机场推荐专题：按固定编辑顺位与真实折前月付价格、月流量、优惠码全面对比光年梯、极连云、快狸、速界、边缘节点与可信云，附交互式预算决策地图。",
    path: "/choose/",
    updatedAt: SITE.lastUpdated,
  });
}

const FAQS = [
  {
    q: "2026年预算在18元左右，哪款机场标称流量最高？",
    a: "在当前核验的六个品牌中，光年梯提供18元/月120GB（单位成本0.15元/GB，优惠码GNT80），标称流量最高且单GB成本最低；同价位极连云提供18元/月100GB（0.18元/GB，优惠码JLY888）。",
  },
  {
    q: "预算严格控制在15元/月，快狸、速界和可信云怎么选？",
    a: "三款均为15元折前月付。客观标称流量上，可信云提供60GB（0.25元/GB），比快狸（50GB）和速界（50GB）多出10GB。快狸与速界参数一致，建议在官网进一步核对节点与优惠码实际折扣。",
  },
  {
    q: "机场X的综合推荐排名是按测速结果排的吗？",
    a: "不是。本站默认综合推荐顺位（光年梯→极连云→快狸→速界→边缘节点→可信云）为结合已知套餐参数与商业合作定位设定的固定编辑顺位，不代表独立测速排名。",
  },
];

export default function ChoosePage() {
  const { subClusters } = useLoaderData<typeof loader>();

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "机场X 2026 六大收录品牌综合推荐榜",
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    itemListElement: BRANDS.map((b) => ({
      "@type": "ListItem",
      position: b.rank,
      name: `${b.name}（${b.plan.priceCny}元/月 · ${b.plan.dataGb}GB）`,
      url: canonicalUrl(`/explore/${b.slug}/`),
    })),
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd([{ name: "首页", path: "/" }, { name: "机场推荐", path: "/choose/" }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      {/* Header Band */}
      <section className="fold-band fold-band--dark" style={{ padding: "clamp(2.5rem, 5vw, 4.5rem) 0" }}>
        <div className="container">
          <nav className="xf-breadcrumb" aria-label="面包屑导航">
            <Link to="/">首页</Link> <span>/</span> <span>机场推荐</span>
          </nav>
          <div className="xf-eyebrow" style={{ color: "#E8D4A8" }}>
            CORE PILLAR // 机场推荐 · 2026 核验更新：{SITE.lastUpdated}
          </div>
          <h1 style={{ fontSize: "clamp(2rem, 4.2vw, 3.4rem)", margin: "0 0 1rem", lineHeight: 1.18 }}>
            机场推荐（2026）：六大真实月付品牌参数对比与预算选购指南
          </h1>
          <p style={{ maxWidth: "66ch", color: "#D7DFD5", margin: "0 0 1.5rem", fontSize: "1.02rem" }}>
            本页是机场X（JICHANGX）围绕「机场推荐」建设的核心决策中心。我们不堆砌无法验证的宣传口号，而是把六个指定推广品牌的折前月付价格、标称月流量、单位流量成本、优惠码与已知局限完整摊开，帮助你按真实预算直接完成筛选。
          </p>
          <RankingDisclosure dark />
        </div>
      </section>

      {/* Quick Conclusions & 6-Brand Table */}
      <section className="fold-band fold-band--mineral" style={{ padding: "3.5rem 0" }}>
        <div className="container">
          <h2 style={{ fontSize: "1.75rem", margin: "0 0 1.25rem" }}>一、快速选择结论（按预算与流量分层）</h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: "1rem",
              marginBottom: "2.5rem",
            }}
          >
            <div style={{ border: "2px solid #FF6A26", padding: "1.25rem", background: "#103C37", color: "#F3EFE3" }}>
              <div className="mono" style={{ fontSize: "0.75rem", color: "#E8D4A8" }}>18元主力高流量首选</div>
              <h3 style={{ margin: "0.35rem 0" }}>光年梯（18元 / 120GB）</h3>
              <p style={{ fontSize: "0.9rem", color: "#D7DFD5", margin: "0 0 1rem" }}>
                0.15元/GB 全场最低单位流量成本，适合 70–120GB 中高频与多设备主力使用。
              </p>
              <AffiliateButton brand={BRANDS[0]} />
            </div>
            <div style={{ border: "1.5px solid #103C37", padding: "1.25rem", background: "#F3EFE3" }}>
              <div className="mono" style={{ fontSize: "0.75rem", color: "#FF6A26" }}>18元百GB均衡备选</div>
              <h3 style={{ margin: "0.35rem 0" }}>极连云（18元 / 100GB）</h3>
              <p style={{ fontSize: "0.9rem", color: "#40524E", margin: "0 0 1rem" }}>
                0.18元/GB，适合 100GB 主流需求或作为光年梯之外的 18 元双订阅备选。
              </p>
              <AffiliateButton brand={BRANDS[1]} variant="dark" />
            </div>
            <div style={{ border: "1.5px solid #103C37", padding: "1.25rem", background: "#F3EFE3" }}>
              <div className="mono" style={{ fontSize: "0.75rem", color: "#FF6A26" }}>15元预算标称流量最优</div>
              <h3 style={{ margin: "0.35rem 0" }}>可信云（15元 / 60GB）</h3>
              <p style={{ fontSize: "0.9rem", color: "#40524E", margin: "0 0 1rem" }}>
                同为 15 元档比快狸和速界多 10GB（0.25元/GB），严控 15 元预算时极具优势。
              </p>
              <AffiliateButton brand={BRANDS[5]} variant="dark" />
            </div>
          </div>

          <h2 style={{ fontSize: "1.75rem", margin: "0 0 1.25rem" }}>二、六大品牌固定综合推荐顺位总表</h2>
          <div style={{ display: "grid", gap: "1.25rem", marginBottom: "3rem" }}>
            {BRANDS.map((brand) => (
              <article
                key={brand.slug}
                style={{
                  border: "1.5px solid #172321",
                  padding: "1.35rem",
                  background: brand.rank === 1 ? "#103C37" : "#F3EFE3",
                  color: brand.rank === 1 ? "#F3EFE3" : "#172321",
                  display: "grid",
                  gridTemplateColumns: "minmax(0, 1.5fr) auto",
                  gap: "1.25rem",
                  alignItems: "center",
                }}
                className="xf-choose-row"
              >
                <div>
                  <div className="mono" style={{ fontSize: "0.78rem", color: "#FF6A26" }}>
                    RANK #{brand.rank} // {brand.enCode} · {brand.tierLabel}
                  </div>
                  <h3 style={{ margin: "0.3rem 0 0.5rem", fontSize: "1.45rem" }}>
                    {brand.name} — 折前 {brand.plan.priceCny}元/月 · {brand.plan.dataGb}GB（{formatUnitCost(brand)}）
                  </h3>
                  <p style={{ margin: "0 0 0.9rem", fontSize: "0.93rem", opacity: 0.9 }}>
                    {brand.editorialReason}
                  </p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.65rem", alignItems: "center" }}>
                    <CouponCopy code={brand.couponCode} brandName={brand.name} dark={brand.rank === 1} />
                    <Link
                      to={`/reports/${brand.slug}/`}
                      className={brand.rank === 1 ? "xf-btn xf-btn--ghost-light" : "xf-btn"}
                    >
                      阅读深度评测
                    </Link>
                    <Link
                      to={`/explore/${brand.slug}/`}
                      className={brand.rank === 1 ? "xf-btn xf-btn--ghost-light" : "xf-btn"}
                    >
                      品牌档案
                    </Link>
                  </div>
                </div>
                <div>
                  <AffiliateButton brand={brand} />
                </div>
              </article>
            ))}
          </div>

          <h2 style={{ fontSize: "1.75rem", margin: "0 0 1.25rem" }}>三、交互式预算决策地图（按真实参数自由筛选）</h2>
          <DecisionMap />

          {/* Sub-clusters */}
          <h2 style={{ fontSize: "1.75rem", margin: "3rem 0 1.25rem" }}>四、按细分场景深入查看专题</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "1rem" }}>
            {subClusters.map((c) => (
              <Link
                key={c.slug}
                to={c.url}
                style={{
                  border: "1.5px solid #103C37",
                  padding: "1.2rem",
                  background: "#D7DFD5",
                  display: "block",
                }}
              >
                <div className="mono" style={{ fontSize: "0.75rem", color: "#FF6A26" }}>
                  CLUSTER // {c.keyword}
                </div>
                <h3 style={{ margin: "0.35rem 0 0.5rem", fontSize: "1.12rem" }}>{c.title}</h3>
                <p style={{ margin: 0, fontSize: "0.88rem", color: "#40524E" }}>{c.description}</p>
              </Link>
            ))}
          </div>

          {/* FAQ */}
          <h2 style={{ fontSize: "1.75rem", margin: "3rem 0 1.25rem" }}>五、常见问题解答（FAQ）</h2>
          <div style={{ display: "grid", gap: "1rem" }}>
            {FAQS.map((f) => (
              <details
                key={f.q}
                open
                style={{ border: "1px solid #172321", padding: "1rem 1.25rem", background: "#F3EFE3" }}
              >
                <summary style={{ fontWeight: 700, cursor: "pointer" }}>{f.q}</summary>
                <p style={{ margin: "0.65rem 0 0", color: "#40524E", fontSize: "0.94rem" }}>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
        <style>{`
          @media (max-width: 760px) {
            .xf-choose-row { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </section>
    </>
  );
}
