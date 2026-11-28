import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const SITE_URL = "https://jichangx.net";
const BUILD_DIR = path.resolve("build/client");
const CONTENT_DIR = path.resolve("app/content");
const DOCS_DIR = path.resolve("docs");
const INDEXNOW_KEY = "jichangx20261128xfoldindexnowkey";
const TODAY = "2026-11-28";

fs.mkdirSync(BUILD_DIR, { recursive: true });
fs.mkdirSync(DOCS_DIR, { recursive: true });

// 1. Collect all indexable URLs with real updatedAt dates
const urls = [
  { loc: "/", lastmod: TODAY, priority: "1.0" },
  { loc: "/choose/", lastmod: TODAY, priority: "0.95" },
  { loc: "/decision-map/", lastmod: TODAY, priority: "0.9" },
  { loc: "/explore/", lastmod: TODAY, priority: "0.85" },
  { loc: "/reports/", lastmod: TODAY, priority: "0.9" },
  { loc: "/research/", lastmod: TODAY, priority: "0.85" },
  { loc: "/versus/", lastmod: TODAY, priority: "0.85" },
  { loc: "/manual/", lastmod: TODAY, priority: "0.8" },
  { loc: "/knowledge/", lastmod: TODAY, priority: "0.8" },
  { loc: "/journal/", lastmod: TODAY, priority: "0.8" },
  { loc: "/methodology/", lastmod: TODAY, priority: "0.6" },
  { loc: "/about/", lastmod: TODAY, priority: "0.6" },
  { loc: "/disclosure/", lastmod: TODAY, priority: "0.6" },
  { loc: "/privacy/", lastmod: TODAY, priority: "0.4" },
  { loc: "/terms/", lastmod: TODAY, priority: "0.4" },
  { loc: "/contact/", lastmod: TODAY, priority: "0.5" },
];

const brandSlugs = ["guangnianti", "jilianyun", "kuaili", "sujie", "edgenova", "kexinyun"];
for (const slug of brandSlugs) {
  urls.push({ loc: `/explore/${slug}/`, lastmod: TODAY, priority: "0.88" });
}

const rssItems = [];
const keywordRegistry = [
  {
    keyword: "机场推荐",
    group: "核心转化词",
    intent: "商业决策",
    primaryUrl: "/choose/",
    parentCluster: "/",
    relatedBrands: brandSlugs,
    commercialValue: "high",
    status: "published",
    updatedAt: TODAY,
  },
];

const categories = ["choose", "reports", "research", "versus", "manual", "knowledge", "journal"];
for (const cat of categories) {
  const dir = path.join(CONTENT_DIR, cat);
  if (!fs.existsSync(dir)) continue;
  for (const file of fs.readdirSync(dir).filter((f) => f.endsWith(".md") && !f.startsWith("_")).sort()) {
    const raw = fs.readFileSync(path.join(dir, file), "utf8");
    const { data } = matter(raw);
    if (data.draft) continue;
    const slug = data.slug ?? file.replace(/\.md$/, "");
    const loc = `/${cat}/${slug}/`;
    const lastmod = data.updatedAt ?? TODAY;
    urls.push({ loc, lastmod, priority: cat === "reports" ? "0.9" : "0.75" });

    rssItems.push({
      title: data.title,
      link: `${SITE_URL}${loc}`,
      description: data.description ?? "",
      pubDate: new Date(`${lastmod}T08:00:00Z`).toUTCString(),
    });

    keywordRegistry.push({
      keyword: data.keyword ?? data.title,
      group: cat,
      intent: cat === "reports" || cat === "versus" || cat === "choose" ? "商业对比" : "知识教程",
      primaryUrl: loc,
      parentCluster: data.parentUrl ?? `/${cat}/`,
      relatedBrands: data.relatedBrands ?? [],
      commercialValue: cat === "reports" || cat === "choose" ? "high" : "medium",
      status: "published",
      updatedAt: lastmod,
    });
  }
}

// 2. Write sitemap.xml
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${SITE_URL}${u.loc}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>
`;
fs.writeFileSync(path.join(BUILD_DIR, "sitemap.xml"), sitemapXml, "utf8");

// 3. Write robots.txt
const robotsTxt = `User-agent: *
Allow: /
Disallow: /go/

Sitemap: ${SITE_URL}/sitemap.xml
`;
fs.writeFileSync(path.join(BUILD_DIR, "robots.txt"), robotsTxt, "utf8");

// 4. Write rss.xml
const escapeXml = (s) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>机场X (JICHANGX) — 机场推荐与独立评测</title>
    <link>${SITE_URL}/</link>
    <description>机场X（JICHANGX）六大品牌独立评测、预算决策地图与中文网络知识库。</description>
    <language>zh-CN</language>
    <lastBuildDate>${new Date(`${TODAY}T08:00:00Z`).toUTCString()}</lastBuildDate>
${rssItems
  .slice(0, 40)
  .map(
    (item) => `    <item>
      <title>${escapeXml(item.title)}</title>
      <link>${escapeXml(item.link)}</link>
      <guid>${escapeXml(item.link)}</guid>
      <description>${escapeXml(item.description)}</description>
      <pubDate>${item.pubDate}</pubDate>
    </item>`
  )
  .join("\n")}
  </channel>
</rss>
`;
fs.writeFileSync(path.join(BUILD_DIR, "rss.xml"), rssXml, "utf8");

// 5. Write IndexNow verification key file
fs.writeFileSync(path.join(BUILD_DIR, `${INDEXNOW_KEY}.txt`), INDEXNOW_KEY, "utf8");
fs.writeFileSync(path.resolve("public", `${INDEXNOW_KEY}.txt`), INDEXNOW_KEY, "utf8");

// 6. Write real static 404.html for Cloudflare Pages
const notFoundHtml = `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>404 未找到页面 | 机场X (JICHANGX)</title>
  <meta name="robots" content="noindex" />
  <style>
    body{margin:0;font-family:"Noto Sans SC",sans-serif;background:#F3EFE3;color:#172321;display:grid;place-items:center;min-height:100vh;padding:2rem}
    .box{max-width:600px;border:2px solid #103C37;padding:2.2rem;background:#fff}
    h1{margin:.4rem 0 1rem;font-size:2.2rem}
    a{display:inline-block;margin-right:1rem;padding:.7rem 1.2rem;background:#103C37;color:#F3EFE3;text-decoration:none;font-weight:700}
    a.p{background:#FF6A26;color:#172321}
  </style>
</head>
<body>
  <div class="box">
    <div style="font-family:monospace;color:#FF6A26">ERROR 404 // JICHANGX X-FOLD</div>
    <h1>页面未找到</h1>
    <p>您访问的地址不存在或已迁移。请返回首页或直接进入机场推荐与预算决策地图。</p>
    <a class="p" href="/">返回首页</a>
    <a href="/choose/">机场推荐</a>
    <a href="/decision-map/">预算决策地图</a>
  </div>
</body>
</html>`;
fs.writeFileSync(path.join(BUILD_DIR, "404.html"), notFoundHtml, "utf8");

// 7. Write KEYWORD_REGISTRY.json
fs.writeFileSync(
  path.join(DOCS_DIR, "KEYWORD_REGISTRY.json"),
  JSON.stringify({ site: SITE_URL, updatedAt: TODAY, count: keywordRegistry.length, keywords: keywordRegistry }, null, 2),
  "utf8"
);

console.log(`Postbuild complete: ${urls.length} sitemap URLs, ${rssItems.length} RSS items, robots.txt, 404.html, IndexNow key, KEYWORD_REGISTRY.json.`);
