import React from "react";
import { Link, useLoaderData } from "react-router";
import type { Route } from "./+types/category-index";
import { getArticlesByCategory, type ContentCategory } from "~/lib/content.server";
import { SITE } from "~/data/site";
import { breadcrumbJsonLd, buildMeta } from "~/lib/seo";

const CATEGORY_META: Record<
  Exclude<ContentCategory, "choose">,
  { title: string; en: string; desc: string }
> = {
  reports: {
    title: "品牌独立深度评测",
    en: "DEEP REPORTS",
    desc: "持续更新的品牌长文深度评测，围绕真实折前月付价格、标称月流量、单位流量成本与购买前核验清单展开。",
  },
  research: {
    title: "套餐价格与流量研究",
    en: "PRICING RESEARCH",
    desc: "系统拆解月付套餐、年付风险、单位流量成本公式与不限时套餐科普。",
  },
  versus: {
    title: "品牌横向对比",
    en: "BRAND VERSUS",
    desc: "八组真实参数对照，不预设单一品牌全胜，聚焦预算差额、流量差值与待核实服务条件。",
  },
  manual: {
    title: "客户端与平台使用指南",
    en: "CLIENT MANUAL",
    desc: "覆盖 Clash Verge Rev、Clash Meta、Shadowrocket、sing-box 与 Windows/macOS/Android/iOS 配置及排障。",
  },
  knowledge: {
    title: "网络百科与风险知识",
    en: "KNOWLEDGE ENCYCLOPEDIA",
    desc: "IPLC/IEPL、延迟与带宽、流量倍率、DNS 泄漏、AI 与流媒体网络需求及风险识别。",
  },
  journal: {
    title: "原创研究与全部文章",
    en: "ORIGINAL JOURNAL",
    desc: "40+ 篇围绕真实用户长尾检索需求编写的原创中文研究与实用指南。",
  },
};

function resolveCategory(pathname: string): Exclude<ContentCategory, "choose"> {
  const seg = pathname.replace(/^\/+|\/+$/g, "").split("/")[0];
  if (seg in CATEGORY_META) return seg as Exclude<ContentCategory, "choose">;
  return "journal";
}

export function loader({ request }: Route.LoaderArgs) {
  const url = new URL(request.url);
  const category = resolveCategory(url.pathname);
  const info = CATEGORY_META[category];
  const articles = getArticlesByCategory(category).map((a) => ({
    slug: a.slug,
    title: a.title,
    description: a.description,
    keyword: a.keyword,
    url: a.url,
    updatedAt: a.updatedAt,
    charCount: a.charCount,
    readingMinutes: a.readingMinutes,
  }));
  return { category, info, articles };
}

export function meta({ loaderData }: Route.MetaArgs) {
  if (!loaderData) return [{ title: "频道 | 机场X" }];
  return buildMeta({
    title: loaderData.info.title,
    description: loaderData.info.desc,
    path: `/${loaderData.category}/`,
    updatedAt: SITE.lastUpdated,
  });
}

export default function CategoryIndex() {
  const { category, info, articles } = useLoaderData<typeof loader>();
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "首页", path: "/" },
              { name: info.title, path: `/${category}/` },
            ])
          ),
        }}
      />
      <section className="fold-band fold-band--dark" style={{ padding: "3.2rem 0" }}>
        <div className="container">
          <nav className="xf-breadcrumb">
            <Link to="/">首页</Link> / <span>{info.title}</span>
          </nav>
          <div className="xf-eyebrow" style={{ color: "#E8D4A8" }}>
            CHANNEL // {info.en} · 共 {articles.length} 篇正式文章
          </div>
          <h1 style={{ fontSize: "clamp(2rem, 4vw, 3.2rem)", margin: "0 0 0.9rem" }}>
            {info.title}
          </h1>
          <p style={{ maxWidth: "62ch", color: "#D7DFD5", margin: 0 }}>{info.desc}</p>
        </div>
      </section>

      <section className="fold-band fold-band--mineral" style={{ padding: "3.2rem 0 4.5rem" }}>
        <div className="container" style={{ display: "grid", gap: "1rem" }}>
          {articles.map((a, idx) => (
            <Link
              key={a.slug}
              to={a.url}
              style={{
                border: "1.5px solid #172321",
                padding: "1.35rem 1.5rem",
                background: idx % 2 === 0 ? "#F3EFE3" : "#D7DFD5",
                display: "grid",
                gridTemplateColumns: "auto minmax(0, 1fr) auto",
                gap: "1.25rem",
                alignItems: "center",
              }}
              className="xf-list-row"
            >
              <span className="mono" style={{ fontSize: "0.85rem", color: "#FF6A26", fontWeight: 700 }}>
                {String(idx + 1).padStart(2, "0")}
              </span>
              <div>
                <h2 style={{ margin: "0 0 0.35rem", fontSize: "1.22rem" }}>{a.title}</h2>
                <p style={{ margin: 0, fontSize: "0.9rem", color: "#40524E" }}>{a.description}</p>
              </div>
              <span className="mono" style={{ fontSize: "0.78rem", color: "#103C37", whiteSpace: "nowrap" }}>
                约 {a.charCount} 字 →
              </span>
            </Link>
          ))}
        </div>
        <style>{`@media (max-width: 700px) { .xf-list-row { grid-template-columns: 1fr !important; gap: 0.5rem !important; } }`}</style>
      </section>
    </>
  );
}
