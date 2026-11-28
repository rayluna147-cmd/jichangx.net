import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

const SITE_HOST = "jichangx.net";
const SITE_URL = `https://${SITE_HOST}`;
const INDEXNOW_KEY = "jichangx20261128xfoldindexnowkey";
const BUILD_DIR = path.resolve("build/client");
const STATE_FILE = path.resolve("docs/indexnow-state.json");
const isLive = process.argv.includes("--live");

const sitemapPath = path.join(BUILD_DIR, "sitemap.xml");
if (!fs.existsSync(sitemapPath)) {
  console.error("sitemap.xml not found. Run npm run build first.");
  process.exit(1);
}

const sitemap = fs.readFileSync(sitemapPath, "utf8");
const locs = [...sitemap.matchAll(/<loc>(https:\/\/jichangx\.net(\/[^<]*))<\/loc>/g)].map((m) => ({
  url: m[1],
  path: m[2],
}));

const prevState = fs.existsSync(STATE_FILE)
  ? JSON.parse(fs.readFileSync(STATE_FILE, "utf8"))
  : { hashes: {}, history: [] };

const currentHashes = {};
const changedUrls = [];

for (const item of locs) {
  const htmlFile =
    item.path === "/"
      ? path.join(BUILD_DIR, "index.html")
      : path.join(BUILD_DIR, item.path.replace(/^\//, ""), "index.html");
  const content = fs.existsSync(htmlFile) ? fs.readFileSync(htmlFile, "utf8") : "";
  const hash = crypto.createHash("sha256").update(content).digest("hex").slice(0, 16);
  currentHashes[item.url] = hash;
  if (prevState.hashes[item.url] !== hash) {
    changedUrls.push(item.url);
  }
}

console.log(`IndexNow mode: ${isLive ? "LIVE" : "DRY-RUN"}`);
console.log(`Total sitemap URLs: ${locs.length}, Changed/New URLs: ${changedUrls.length}`);

if (!isLive) {
  console.log("Dry-run complete. Run with --live after production deployment is verified.");
  process.exit(0);
}

if (changedUrls.length === 0) {
  console.log("No changed URLs to submit.");
  process.exit(0);
}

const payload = {
  host: SITE_HOST,
  key: INDEXNOW_KEY,
  keyLocation: `${SITE_URL}/${INDEXNOW_KEY}.txt`,
  urlList: changedUrls,
};

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify(payload),
});

console.log(`IndexNow HTTP Status: ${res.status}`);
if (res.status === 200 || res.status === 202) {
  const nextState = {
    hashes: currentHashes,
    lastSubmittedAt: new Date().toISOString(),
    history: [
      ...(prevState.history ?? []),
      { at: new Date().toISOString(), status: res.status, count: changedUrls.length },
    ],
  };
  fs.writeFileSync(STATE_FILE, JSON.stringify(nextState, null, 2), "utf8");
  console.log("State updated.");
} else {
  console.error("IndexNow submission failed; state NOT updated.");
  process.exit(1);
}
