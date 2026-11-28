import fs from "node:fs";
import path from "node:path";

const BUILD_DIR = path.resolve("build/client");
const sitemap = fs.readFileSync(path.join(BUILD_DIR, "sitemap.xml"), "utf8");
const locs = [...sitemap.matchAll(/<loc>(https:\/\/jichangx\.net(\/[^<]*))<\/loc>/g)].map((m) => m[2]);

let missingHtml = 0;
let missingJsonLd = 0;
let missingCanonical = 0;

for (const loc of locs) {
  const htmlPath = loc === "/" ? path.join(BUILD_DIR, "index.html") : path.join(BUILD_DIR, loc.replace(/^\//, ""), "index.html");
  if (!fs.existsSync(htmlPath)) {
    console.error(`Missing HTML for sitemap URL: ${loc}`);
    missingHtml++;
    continue;
  }
  const html = fs.readFileSync(htmlPath, "utf8");
  if (!html.includes("application/ld+json")) missingJsonLd++;
  if (!html.includes(`https://jichangx.net${loc}`)) missingCanonical++;
}

console.log(`SEO Audit Summary:`);
console.log(` - Sitemap URLs checked: ${locs.length}`);
console.log(` - Missing HTML files: ${missingHtml}`);
console.log(` - Missing JSON-LD: ${missingJsonLd}`);
console.log(` - Missing exact canonical: ${missingCanonical}`);

if (missingHtml > 0 || missingCanonical > 0) {
  process.exit(1);
}
console.log("SEO AUDIT PASSED.");
