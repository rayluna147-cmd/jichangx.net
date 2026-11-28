import fs from "node:fs";
import path from "node:path";

const BUILD_DIR = path.resolve("build/client");
const FORBIDDEN_DOMAINS = [
  "airportcha.com",
  "youxuanjichang.cc",
  "chatizi.net",
  "jichanglu.vip",
];

const EXPECTED_BRANDS = [
  { name: "光年梯", price: "18", data: "120", coupon: "GNT80", url: "https://gnt001.gntvipaff.cc/#/?code=FRrxGbbY" },
  { name: "极连云", price: "18", data: "100", coupon: "JLY888", url: "https://haozevpn02.jlyvipaff.com/#/?code=6aTAi9bW" },
  { name: "快狸", price: "15", data: "50", coupon: "kl888", url: "https://aolaiyun01.kuailiaff.com/#/?code=AFR8PsiY" },
  { name: "速界", price: "15", data: "50", coupon: "sujie888", url: "https://pygllc.speedworldaff.cc/#/?code=7s0EsI7w" },
  { name: "边缘节点", price: "25", data: "100", coupon: "xk808", url: "https://wep.edgenovaaff.com/#/?code=4wmwcLDL" },
  { name: "可信云", price: "15", data: "60", coupon: "kxy80", url: "https://everett7623.kosingaff.com//#/?code=4PQnpXx6" },
];

const errors = [];

function walkHtml(dir) {
  let out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out = out.concat(walkHtml(full));
    else if (entry.name.endsWith(".html")) out.push(full);
  }
  return out;
}

if (!fs.existsSync(BUILD_DIR)) {
  console.error("ERROR: build/client does not exist. Run npm run build first.");
  process.exit(1);
}

const htmlFiles = walkHtml(BUILD_DIR);
console.log(`Validating ${htmlFiles.length} static HTML files...`);

for (const file of htmlFiles) {
  const rel = path.relative(BUILD_DIR, file);
  const html = fs.readFileSync(file, "utf8");
  for (const bad of FORBIDDEN_DOMAINS) {
    if (html.includes(bad)) errors.push(`Forbidden old domain ${bad} found in ${rel}`);
  }
  if (rel !== "404.html" && rel !== "__spa-fallback.html") {
    if (!/<title>.+<\/title>/i.test(html)) errors.push(`Missing <title> in ${rel}`);
    if (!/<h1[\s>]/i.test(html)) errors.push(`Missing <h1> in ${rel}`);
    if (!/rel="canonical"/i.test(html)) errors.push(`Missing canonical in ${rel}`);
    if (html.length < 2000) errors.push(`Suspiciously thin HTML (${html.length} bytes) in ${rel}`);
  }
}

// Verify /choose/index.html contains all 6 brands, exact coupons, and exact affiliate URLs
const chooseHtml = fs.readFileSync(path.join(BUILD_DIR, "choose/index.html"), "utf8");
for (const b of EXPECTED_BRANDS) {
  if (!chooseHtml.includes(b.name)) errors.push(`/choose/ missing brand ${b.name}`);
  if (!chooseHtml.includes(b.coupon)) errors.push(`/choose/ missing coupon ${b.coupon}`);
  if (!chooseHtml.includes(b.url)) errors.push(`/choose/ missing exact affiliate URL ${b.url}`);
}

// Verify required files
for (const req of ["sitemap.xml", "robots.txt", "rss.xml", "404.html", "pagefind/pagefind.js"]) {
  if (!fs.existsSync(path.join(BUILD_DIR, req))) {
    errors.push(`Missing required build artifact: ${req}`);
  }
}

if (errors.length > 0) {
  console.error("VALIDATION FAILED:\n" + errors.map((e) => ` - ${e}`).join("\n"));
  process.exit(1);
}

console.log(`VALIDATION PASSED: ${htmlFiles.length} HTML pages, all 6 brands/coupons/affiliate URLs verified, zero old-domain leakage.`);
