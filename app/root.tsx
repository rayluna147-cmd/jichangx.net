import React from "react";
import {
  isRouteErrorResponse,
  Link,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";
import type { Route } from "./+types/root";
import { SiteHeader } from "~/components/SiteHeader";
import { SiteFooter } from "~/components/SiteFooter";
import { organizationJsonLd, websiteJsonLd } from "~/lib/seo";
import "~/styles/tokens.css";
import "~/styles/global.css";

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#103C37" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.svg" />
        <link rel="alternate" type="application/rss+xml" title="机场X RSS" href="/rss.xml" />
        <Meta />
        <Links />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd()) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd()) }}
        />
      </head>
      <body>
        <a href="#main-content" className="skip-link">
          跳至正文内容
        </a>
        <SiteHeader />
        <main id="main-content" data-pagefind-body>
          {children}
        </main>
        <SiteFooter />
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let status = 500;
  let message = "页面加载出现异常。";
  if (isRouteErrorResponse(error)) {
    status = error.status;
    message = error.status === 404 ? "您访问的折面路径不存在或已移动。" : error.statusText;
  }

  return (
    <section className="fold-band fold-band--mineral" style={{ padding: "5rem 0" }}>
      <div className="container">
        <div className="xf-eyebrow">ERROR {status} // JICHANGX</div>
        <h1 style={{ fontSize: "clamp(2.2rem, 5vw, 4rem)", margin: "0 0 1rem" }}>
          {status === 404 ? "404 — 未找到该页面" : `发生错误 (${status})`}
        </h1>
        <p style={{ marginBottom: "2rem", color: "#40524E" }}>{message}</p>
        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
          <Link to="/" className="xf-btn xf-btn--primary">
            返回首页
          </Link>
          <Link to="/choose/" className="xf-btn xf-btn--dark">
            查看机场推荐
          </Link>
          <Link to="/search/" className="xf-btn">
            站内搜索
          </Link>
        </div>
      </div>
    </section>
  );
}
