import React, { useEffect, useState } from "react";
import { Link } from "react-router";
import { BRANDS } from "~/data/brands";
import { SITE } from "~/data/site";
import { buildMeta } from "~/lib/seo";

interface PagefindResult {
  url: string;
  excerpt: string;
  meta: { title?: string };
}

export function meta() {
  return buildMeta({
    title: "站内中文全文搜索 — Pagefind 离线检索",
    description: "在机场X全站检索品牌名称、套餐价格、优惠码、客户端教程与网络百科文章。",
    path: "/search/",
    updatedAt: SITE.lastUpdated,
  });
}

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<PagefindResult[]>([]);
  const [status, setStatus] = useState<"idle" | "loading" | "ready" | "fallback">("idle");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const q = params.get("q");
    if (q) setQuery(q);
  }, []);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    let cancelled = false;
    async function runSearch() {
      setStatus("loading");
      try {
        // Load Pagefind runtime generated in build/client/pagefind/pagefind.js
        const pfPath = "/pagefind/pagefind.js";
        const pagefind = await import(/* @vite-ignore */ pfPath);
        await pagefind.init();
        const search = await pagefind.search(query);
        const top = await Promise.all(search.results.slice(0, 15).map((r: { data: () => Promise<PagefindResult> }) => r.data()));
        if (!cancelled) {
          setResults(top);
          setStatus("ready");
        }
      } catch {
        // Graceful fallback in dev mode before pagefind index is built
        const q = query.trim().toLowerCase();
        const matched = BRANDS.filter(
          (b) =>
            b.name.toLowerCase().includes(q) ||
            b.couponCode.toLowerCase().includes(q) ||
            String(b.plan.priceCny).includes(q) ||
            String(b.plan.dataGb).includes(q)
        ).map((b) => ({
          url: `/reports/${b.slug}/`,
          meta: { title: `${b.name}深度评测（${b.plan.priceCny}元/${b.plan.dataGb}GB · 优惠码 ${b.couponCode}）` },
          excerpt: b.editorialReason,
        }));
        if (!cancelled) {
          setResults(matched);
          setStatus("fallback");
        }
      }
    }

    const timer = setTimeout(runSearch, 160);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [query]);

  return (
    <>
      <section className="fold-band fold-band--dark" style={{ padding: "3.2rem 0" }}>
        <div className="container">
          <div className="xf-eyebrow" style={{ color: "#E8D4A8" }}>
            PAGEFIND ZH-CN // 全文离线检索引擎
          </div>
          <h1 style={{ fontSize: "clamp(2rem, 4vw, 3.2rem)", margin: "0 0 1.25rem" }}>
            站内中文全文搜索
          </h1>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="输入关键词：光年梯、极连云、15元、120GB、Clash Verge、IPLC、GNT80..."
            aria-label="搜索全站文章与品牌"
            style={{
              width: "100%",
              maxWidth: "740px",
              padding: "1rem 1.25rem",
              fontSize: "1.05rem",
              background: "#F3EFE3",
              color: "#172321",
              border: "2px solid #FF6A26",
            }}
          />
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginTop: "0.9rem" }}>
            {["光年梯", "15元", "100GB", "Clash Verge", "优惠码", "IPLC"].map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setQuery(tag)}
                className="mono"
                style={{
                  padding: "0.3rem 0.65rem",
                  border: "1px solid rgba(243,239,227,0.35)",
                  background: "transparent",
                  color: "#E8D4A8",
                  fontSize: "0.8rem",
                  cursor: "pointer",
                }}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="fold-band fold-band--mineral" style={{ padding: "3rem 0 4.5rem" }}>
        <div className="container">
          {!query.trim() ? (
            <p style={{ color: "#40524E" }}>
              请输入品牌名称、价格、流量、客户端或网络术语开始检索。您也可以直接浏览{" "}
              <Link to="/choose/" style={{ textDecoration: "underline" }}>机场推荐</Link> 或{" "}
              <Link to="/decision-map/" style={{ textDecoration: "underline" }}>预算决策地图</Link>。
            </p>
          ) : results.length === 0 ? (
            <p style={{ color: "#40524E" }}>
              {status === "loading" ? "正在检索..." : `未找到与 “${query}” 匹配的结果，建议尝试更短的中文关键词。`}
            </p>
          ) : (
            <div style={{ display: "grid", gap: "1rem" }}>
              <div className="mono" style={{ fontSize: "0.8rem", color: "#40524E" }}>
                找到 {results.length} 条结果
              </div>
              {results.map((r) => (
                <Link
                  key={r.url}
                  to={r.url.replace(/index\.html$/, "")}
                  style={{
                    border: "1.5px solid #172321",
                    padding: "1.2rem",
                    background: "#F3EFE3",
                    display: "block",
                  }}
                >
                  <div style={{ fontWeight: 700, fontSize: "1.12rem", marginBottom: "0.4rem" }}>
                    {r.meta?.title ?? r.url}
                  </div>
                  <div
                    style={{ fontSize: "0.9rem", color: "#40524E" }}
                    dangerouslySetInnerHTML={{ __html: r.excerpt }}
                  />
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
