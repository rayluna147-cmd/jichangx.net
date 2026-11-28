import React from "react";
import { Link, useLoaderData } from "react-router";
import type { Route } from "./+types/article-detail";
import { getArticle, getArticlesByCategory, type ContentCategory } from "~/lib/content.server";
import { getBrandBySlug, type Brand } from "~/data/brands";
import { breadcrumbJsonLd, buildMeta, canonicalUrl } from "~/lib/seo";
import { ProviderSummary, RankingDisclosure } from "~/components/AffiliateWidgets";
import { SITE } from "~/data/site";

const CAT_LABELS: Record<ContentCategory, string> = {
  choose: "机场推荐",
  reports: "深度评测",
  research: "套餐研究",
  versus: "品牌对比",
  manual: "客户端指南",
  knowledge: "网络百科",
  journal: "原创研究",
};

function parseCategoryFromUrl(pathname: string): ContentCategory {
  const seg = pathname.replace(/^\/+|\/+$/g, "").split("/")[0];
  if (seg in CAT_LABELS) return seg as ContentCategory;
  return "journal";
}

export function loader({ request, params }: Route.LoaderArgs) {
  const url = new URL(request.url);
  const category = parseCategoryFromUrl(url.pathname);
  const slug = params.slug ?? "";
  const article = getArticle(category, slug);
  if (!article) throw new Response("Article Not Found", { status: 404 });

  const relatedBrands = article.relatedBrands
    .map((s) => getBrandBySlug(s))
    .filter((b): b is Brand => Boolean(b));

  const siblings = getArticlesByCategory(category)
    .filter((a) => a.slug !== slug)
    .slice(0, 4)
    .map((a) => ({ title: a.title, url: a.url, keyword: a.keyword }));

  return { article, category, relatedBrands, siblings };
}

export function meta({ loaderData }: Route.MetaArgs) {
  if (!loaderData?.article) return [{ title: "文章未找到 | 机场X" }];
  const a = loaderData.article;
  return buildMeta({
    title: a.title,
    description: a.description,
    path: a.url,
    type: "article",
    publishedAt: a.publishedAt,
    updatedAt: a.updatedAt,
  });
}

export default function ArticleDetail() {
  const { article, category, relatedBrands, siblings } = useLoaderData<typeof loader>();
  const catLabel = CAT_LABELS[category];

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    url: canonicalUrl(article.url),
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    inLanguage: "zh-CN",
    author: { "@type": "Organization", name: article.author },
    publisher: { "@id": `${SITE.url}/#organization` },
  };

  const faqSchema =
    article.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: article.faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }
      : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "首页", path: "/" },
              { name: catLabel, path: `/${category}/` },
              { name: article.title, path: article.url },
            ])
          ),
        }}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      {faqSchema && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      )}

      <section className="fold-band fold-band--dark" style={{ padding: "3rem 0" }}>
        <div className="container">
          <nav className="xf-breadcrumb">
            <Link to="/">首页</Link> / <Link to={`/${category}/`}>{catLabel}</Link> /{" "}
            <span>{article.keyword}</span>
          </nav>
          <div className="xf-eyebrow" style={{ color: "#E8D4A8" }}>
            {catLabel} // 更新于 {article.updatedAt} · 约 {article.charCount} 字 · {article.author}
          </div>
          <h1 style={{ fontSize: "clamp(1.75rem, 3.6vw, 2.85rem)", margin: "0 0 1rem", lineHeight: 1.24 }}>
            {article.title}
          </h1>
          <p style={{ maxWidth: "68ch", color: "#D7DFD5", margin: 0, fontSize: "1rem" }}>
            {article.description}
          </p>
        </div>
      </section>

      <section className="fold-band fold-band--mineral" style={{ padding: "3rem 0 4.5rem" }}>
        <div
          className="container"
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 1fr) 280px",
            gap: "2.5rem",
            alignItems: "start",
          }}
          id="xf-article-layout"
        >
          <div>
            {relatedBrands.length > 0 && (
              <div style={{ display: "grid", gap: "1rem", marginBottom: "2rem" }}>
                {relatedBrands.slice(0, 2).map((b) => (
                  <ProviderSummary key={b.slug} brand={b} />
                ))}
              </div>
            )}

            <article
              className="xf-prose"
              dangerouslySetInnerHTML={{ __html: article.bodyHtml }}
            />

            {article.faqs.length > 0 && (
              <div style={{ marginTop: "2.5rem" }}>
                <h2 style={{ fontSize: "1.45rem", marginBottom: "1rem" }}>常见问题（FAQ）</h2>
                <div style={{ display: "grid", gap: "0.85rem" }}>
                  {article.faqs.map((f) => (
                    <details
                      key={f.q}
                      open
                      style={{ border: "1px solid #172321", padding: "0.95rem 1.2rem", background: "#F3EFE3" }}
                    >
                      <summary style={{ fontWeight: 700, cursor: "pointer" }}>{f.q}</summary>
                      <p style={{ margin: "0.55rem 0 0", color: "#40524E", fontSize: "0.92rem" }}>{f.a}</p>
                    </details>
                  ))}
                </div>
              </div>
            )}

            <div style={{ marginTop: "2.5rem" }}>
              <RankingDisclosure />
            </div>
          </div>

          {/* Sticky Editorial TOC & Sibling Links */}
          <aside
            data-pagefind-ignore
            style={{
              position: "sticky",
              top: "calc(var(--header-h) + 1.25rem)",
              display: "grid",
              gap: "1.25rem",
            }}
          >
            {article.headings.length > 0 && (
              <div style={{ border: "1.5px solid #172321", padding: "1.1rem", background: "#D7DFD5" }}>
                <div className="mono" style={{ fontSize: "0.75rem", color: "#FF6A26", marginBottom: "0.65rem" }}>
                  ON THIS PAGE // 目录
                </div>
                <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "0.45rem", fontSize: "0.86rem" }}>
                  {article.headings.map((h) => (
                    <li key={h.id} style={{ paddingLeft: h.level === 3 ? "0.75rem" : 0 }}>
                      <a href={`#${h.id}`} style={{ color: "#103C37" }}>
                        {h.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div style={{ border: "1.5px solid #103C37", padding: "1.1rem", background: "#F3EFE3" }}>
              <div className="mono" style={{ fontSize: "0.75rem", color: "#FF6A26", marginBottom: "0.65rem" }}>
                RELATED // 同频道延伸阅读
              </div>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "0.6rem", fontSize: "0.88rem" }}>
                {siblings.map((s) => (
                  <li key={s.url}>
                    <Link to={s.url} style={{ textDecoration: "underline" }}>
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
        <style>{`
          @media (max-width: 960px) {
            #xf-article-layout { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </section>
    </>
  );
}
