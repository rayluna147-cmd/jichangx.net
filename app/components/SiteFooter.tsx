import React from "react";
import { Link } from "react-router";
import { BRANDS } from "~/data/brands";
import { FOOTER_LEGAL_LINKS, NAV_ITEMS, SITE } from "~/data/site";

export function SiteFooter() {
  return (
    <footer
      data-pagefind-ignore
      className="fold-band fold-band--ink"
      style={{
        borderTop: "3px solid #FF6A26",
        padding: "clamp(3rem, 6vw, 5rem) 0 2.5rem",
      }}
    >
      <div className="container">
        {/* Giant FINAL X Banner */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: "2rem",
            paddingBottom: "2.5rem",
            borderBottom: "1px solid rgba(243,239,227,0.18)",
            marginBottom: "2.5rem",
          }}
        >
          <div>
            <div className="mono" style={{ fontSize: "0.78rem", color: "#FF6A26", marginBottom: "0.5rem" }}>
              FINAL X // JICHANGX.NET
            </div>
            <div
              className="display-en"
              style={{
                fontSize: "clamp(3rem, 9vw, 6.8rem)",
                fontWeight: 800,
                lineHeight: 0.92,
                color: "#F3EFE3",
              }}
            >
              JCX<span style={{ color: "#FF6A26" }}>.</span>FOLD
            </div>
          </div>
          <p style={{ maxWidth: "42ch", margin: 0, color: "#A4C6B5", fontSize: "0.94rem" }}>
            {SITE.description}
          </p>
        </div>

        {/* Multi-column Directory */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "2rem",
            marginBottom: "2.5rem",
          }}
        >
          <div>
            <h3 className="mono" style={{ fontSize: "0.78rem", color: "#E8D4A8", margin: "0 0 0.85rem" }}>
              核心频道
            </h3>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "0.45rem", fontSize: "0.9rem" }}>
              {NAV_ITEMS.slice(0, 7).map((item) => (
                <li key={item.to}>
                  <Link to={item.to} style={{ color: "#D7DFD5" }}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mono" style={{ fontSize: "0.78rem", color: "#E8D4A8", margin: "0 0 0.85rem" }}>
              收录品牌档案（持续更新）
            </h3>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "0.45rem", fontSize: "0.9rem" }}>
              {BRANDS.map((b) => (
                <li key={b.slug}>
                  <Link to={`/explore/${b.slug}/`} style={{ color: "#D7DFD5" }}>
                    #{b.rank} {b.name}（{b.plan.priceCny}元/{b.plan.dataGb}GB）
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mono" style={{ fontSize: "0.78rem", color: "#E8D4A8", margin: "0 0 0.85rem" }}>
              知识与工具
            </h3>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "0.45rem", fontSize: "0.9rem" }}>
              <li><Link to="/manual/" style={{ color: "#D7DFD5" }}>客户端使用指南</Link></li>
              <li><Link to="/knowledge/" style={{ color: "#D7DFD5" }}>网络百科</Link></li>
              <li><Link to="/journal/" style={{ color: "#D7DFD5" }}>原创专题归档</Link></li>
              <li><Link to="/search/" style={{ color: "#D7DFD5" }}>Pagefind 中文搜索</Link></li>
              <li><a href="/sitemap.xml" style={{ color: "#A4C6B5" }}>Sitemap.xml</a></li>
              <li><a href="/rss.xml" style={{ color: "#A4C6B5" }}>RSS 订阅</a></li>
            </ul>
          </div>

          <div>
            <h3 className="mono" style={{ fontSize: "0.78rem", color: "#E8D4A8", margin: "0 0 0.85rem" }}>
              透明披露与政策
            </h3>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "0.45rem", fontSize: "0.9rem" }}>
              {FOOTER_LEGAL_LINKS.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} style={{ color: "#D7DFD5" }}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div
          className="mono"
          style={{
            paddingTop: "1.5rem",
            borderTop: "1px solid rgba(243,239,227,0.14)",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            gap: "0.75rem",
            fontSize: "0.76rem",
            color: "#A4C6B5",
          }}
        >
          <span>© 2026 {SITE.name} ({SITE.enName}) · {SITE.url}</span>
          <span>商业披露：本站含推广合作链接，所有价格为折前月付人民币标称参数。</span>
        </div>
      </div>
    </footer>
  );
}
