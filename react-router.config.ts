import type { Config } from "@react-router/dev/config";
import fs from "node:fs";
import path from "node:path";

function listSlugs(category: string): string[] {
  const dir = path.resolve(process.cwd(), "app/content", category);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md") && !f.startsWith("_"))
    .map((f) => f.replace(/\.md$/, ""));
}

const BRAND_SLUGS = [
  "guangnianti",
  "jilianyun",
  "kuaili",
  "sujie",
  "edgenova",
  "kexinyun",
];

export default {
  ssr: false,
  async prerender() {
    const staticRoutes = [
      "/",
      "/choose/",
      "/explore/",
      "/reports/",
      "/decision-map/",
      "/research/",
      "/versus/",
      "/manual/",
      "/knowledge/",
      "/journal/",
      "/search/",
      "/methodology/",
      "/about/",
      "/disclosure/",
      "/privacy/",
      "/terms/",
      "/contact/",
    ];

    const brandRoutes = BRAND_SLUGS.map((slug) => `/explore/${slug}/`);
    const categories = [
      "choose",
      "reports",
      "research",
      "versus",
      "manual",
      "knowledge",
      "journal",
    ];

    const contentRoutes = categories.flatMap((cat) =>
      listSlugs(cat).map((slug) => `/${cat}/${slug}/`)
    );

    return [...staticRoutes, ...brandRoutes, ...contentRoutes];
  },
} satisfies Config;
