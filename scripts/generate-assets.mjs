import fs from "node:fs";
import path from "node:path";

const publicDir = path.resolve("public");
const artDir = path.join(publicDir, "art");
fs.mkdirSync(artDir, { recursive: true });

// 1. Favicon SVG
const faviconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
  <rect width="64" height="64" fill="#103C37"/>
  <polygon points="8,8 26,8 56,56 38,56" fill="#F3EFE3"/>
  <polygon points="56,8 38,8 8,56 26,56" fill="#FF6A26" opacity="0.92"/>
  <polygon points="24,24 40,24 32,36" fill="#172321"/>
</svg>`;
fs.writeFileSync(path.join(publicDir, "favicon.svg"), faviconSvg, "utf8");
fs.writeFileSync(path.join(publicDir, "apple-touch-icon.svg"), faviconSvg, "utf8");

// 2. Open Graph Cover SVG (1200x630)
const ogSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630">
  <rect width="1200" height="630" fill="#F3EFE3"/>
  <polygon points="0,0 740,0 460,630 0,630" fill="#103C37"/>
  <polygon points="620,0 760,0 1200,630 1060,630" fill="#FF6A26"/>
  <polygon points="740,0 820,0 540,630 460,630" fill="#A4C6B5" opacity="0.35"/>
  <g stroke="#E8D4A8" stroke-width="1" opacity="0.35" fill="none">
    <path d="M0,120 Q300,80 600,190 T1200,140"/>
    <path d="M0,260 Q320,210 640,320 T1200,260"/>
    <path d="M0,410 Q350,360 700,470 T1200,390"/>
  </g>
  <text x="72" y="130" fill="#E8D4A8" font-family="monospace" font-size="22" letter-spacing="6">JICHANGX // X-FOLD EDITION</text>
  <text x="72" y="290" fill="#F3EFE3" font-family="sans-serif" font-weight="800" font-size="96">机场X</text>
  <text x="72" y="365" fill="#A4C6B5" font-family="sans-serif" font-size="34">中文机场推荐 · 预算决策地图 · 独立评测</text>
  <text x="72" y="550" fill="#E8D4A8" font-family="monospace" font-size="24">https://jichangx.net/</text>
</svg>`;
fs.writeFileSync(path.join(publicDir, "og-cover.svg"), ogSvg, "utf8");

// 3. Brand & Section Architectural X-FOLD Artworks
const artworks = [
  {
    file: "brand-guangnianti.svg",
    code: "GNT-01",
    title: "光年梯",
    sub: "18 CNY / 120GB",
    bg: "#103C37",
    accent: "#FF6A26",
    sec: "#E8D4A8",
    line: "#A4C6B5",
    geom: `<polygon points="0,0 440,0 260,520 0,520" fill="#172321" opacity="0.55"/>
           <polygon points="120,0 210,0 520,520 430,520" fill="#FF6A26"/>
           <polygon points="500,0 590,0 240,520 150,520" fill="#E8D4A8" opacity="0.88"/>
           <circle cx="320" cy="260" r="140" fill="none" stroke="#A4C6B5" stroke-width="2" stroke-dasharray="8 6"/>`,
  },
  {
    file: "brand-jilianyun.svg",
    code: "JLY-02",
    title: "极连云",
    sub: "18 CNY / 100GB",
    bg: "#172321",
    accent: "#A4C6B5",
    sec: "#F3EFE3",
    line: "#FF6A26",
    geom: `<polygon points="0,120 640,0 640,260 0,380" fill="#103C37"/>
           <polygon points="80,0 160,0 480,520 400,520" fill="#A4C6B5" opacity="0.85"/>
           <polygon points="460,0 520,0 220,520 160,520" fill="#FF6A26" opacity="0.9"/>
           <rect x="200" y="140" width="240" height="240" fill="none" stroke="#E8D4A8" stroke-width="2" transform="rotate(15 320 260)"/>`,
  },
  {
    file: "brand-kuaili.svg",
    code: "KLI-03",
    title: "快狸",
    sub: "15 CNY / 50GB",
    bg: "#F3EFE3",
    accent: "#103C37",
    sec: "#FF6A26",
    line: "#172321",
    geom: `<polygon points="0,0 320,0 640,520 320,520" fill="#103C37"/>
           <polygon points="440,0 640,0 320,520 120,520" fill="#E8D4A8" opacity="0.9"/>
           <polygon points="280,140 360,140 440,380 200,380" fill="#FF6A26" opacity="0.92"/>`,
  },
  {
    file: "brand-sujie.svg",
    code: "SJE-04",
    title: "速界",
    sub: "15 CNY / 50GB",
    bg: "#103C37",
    accent: "#D7DFD5",
    sec: "#FF6A26",
    line: "#E8D4A8",
    geom: `<polygon points="0,0 640,180 640,520 0,340" fill="#172321"/>
           <line x1="60" y1="0" x2="580" y2="520" stroke="#D7DFD5" stroke-width="46"/>
           <line x1="580" y1="0" x2="60" y2="520" stroke="#FF6A26" stroke-width="24"/>
           <circle cx="320" cy="260" r="92" fill="#103C37" stroke="#E8D4A8" stroke-width="3"/>`,
  },
  {
    file: "brand-edgenova.svg",
    code: "EDG-05",
    title: "边缘节点",
    sub: "25 CNY / 100GB",
    bg: "#172321",
    accent: "#FF6A26",
    sec: "#A4C6B5",
    line: "#F3EFE3",
    geom: `<polygon points="0,0 640,0 320,260" fill="#103C37"/>
           <polygon points="0,520 640,520 320,260" fill="#103C37" opacity="0.7"/>
           <polygon points="290,0 350,0 520,520 460,520" fill="#FF6A26"/>
           <polygon points="120,0 180,0 350,520 290,520" fill="#E8D4A8" opacity="0.8"/>`,
  },
  {
    file: "brand-kexinyun.svg",
    code: "KXY-06",
    title: "可信云",
    sub: "15 CNY / 60GB",
    bg: "#D7DFD5",
    accent: "#103C37",
    sec: "#FF6A26",
    line: "#172321",
    geom: `<polygon points="0,0 260,0 560,520 300,520" fill="#103C37"/>
           <polygon points="380,0 640,0 340,520 80,520" fill="#A4C6B5" opacity="0.88"/>
           <polygon points="240,180 400,180 320,360" fill="#FF6A26"/>`,
  },
  {
    file: "fold-hero.svg",
    code: "XF-00",
    title: "X-FOLD",
    sub: "SPATIAL FOLDING",
    bg: "#103C37",
    accent: "#FF6A26",
    sec: "#F3EFE3",
    line: "#A4C6B5",
    geom: `<polygon points="0,0 400,0 200,520 0,520" fill="#172321"/>
           <polygon points="160,0 240,0 540,520 460,520" fill="#FF6A26"/>
           <polygon points="480,0 560,0 260,520 180,520" fill="#F3EFE3" opacity="0.9"/>`,
  },
  {
    file: "fold-map.svg",
    code: "XF-MAP",
    title: "DECISION MAP",
    sub: "PRICE × DATA",
    bg: "#172321",
    accent: "#E8D4A8",
    sec: "#FF6A26",
    line: "#A4C6B5",
    geom: `<g stroke="#A4C6B5" stroke-width="1" opacity="0.35">
             <line x1="80" y1="0" x2="80" y2="520"/><line x1="200" y1="0" x2="200" y2="520"/>
             <line x1="320" y1="0" x2="320" y2="520"/><line x1="440" y1="0" x2="440" y2="520"/>
             <line x1="0" y1="130" x2="640" y2="130"/><line x1="0" y1="260" x2="640" y2="260"/>
             <line x1="0" y1="390" x2="640" y2="390"/>
           </g>
           <circle cx="240" cy="140" r="24" fill="#FF6A26"/>
           <circle cx="240" cy="210" r="18" fill="#A4C6B5"/>
           <circle cx="160" cy="360" r="18" fill="#E8D4A8"/>
           <circle cx="480" cy="210" r="16" fill="#F3EFE3"/>`,
  },
  {
    file: "fold-terrain.svg",
    code: "XF-GEO",
    title: "TERRAIN",
    sub: "KNOWLEDGE MATRIX",
    bg: "#F3EFE3",
    accent: "#103C37",
    sec: "#FF6A26",
    line: "#103C37",
    geom: `<g fill="none" stroke="#103C37" stroke-width="2" opacity="0.55">
             <path d="M0,100 Q160,20 320,120 T640,90"/>
             <path d="M0,180 Q180,100 360,200 T640,170"/>
             <path d="M0,260 Q200,180 400,280 T640,250"/>
             <path d="M0,340 Q220,260 440,360 T640,330"/>
           </g>
           <polygon points="320,80 420,260 320,440 220,260" fill="#FF6A26" opacity="0.88"/>`,
  },
  {
    file: "fold-archive.svg",
    code: "XF-ARC",
    title: "JOURNAL",
    sub: "ORIGINAL RESEARCH",
    bg: "#103C37",
    accent: "#E8D4A8",
    sec: "#FF6A26",
    line: "#A4C6B5",
    geom: `<rect x="64" y="64" width="512" height="392" fill="none" stroke="#E8D4A8" stroke-width="2"/>
           <polygon points="64,64 320,260 64,456" fill="#172321" opacity="0.7"/>
           <polygon points="576,64 320,260 576,456" fill="#FF6A26" opacity="0.85"/>`,
  },
  {
    file: "fold-search.svg",
    code: "XF-SRC",
    title: "SEARCH",
    sub: "PAGEFIND ZH-CN",
    bg: "#172321",
    accent: "#FF6A26",
    sec: "#F3EFE3",
    line: "#A4C6B5",
    geom: `<circle cx="300" cy="240" r="130" fill="none" stroke="#F3EFE3" stroke-width="18"/>
           <line x1="395" y1="335" x2="540" y2="480" stroke="#FF6A26" stroke-width="26"/>`,
  },
];

for (const art of artworks) {
  const isLight = art.bg === "#F3EFE3" || art.bg === "#D7DFD5";
  const textColor = isLight ? "#172321" : "#F3EFE3";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 520" width="640" height="520">
  <rect width="640" height="520" fill="${art.bg}"/>
  ${art.geom}
  <g font-family="monospace" fill="${textColor}">
    <text x="28" y="42" font-size="16" letter-spacing="3" opacity="0.85">${art.code} // JICHANGX</text>
    <text x="28" y="468" font-family="sans-serif" font-weight="800" font-size="42">${art.title}</text>
    <text x="28" y="498" font-size="16" letter-spacing="2" opacity="0.85">${art.sub}</text>
  </g>
</svg>`;
  fs.writeFileSync(path.join(artDir, art.file), svg, "utf8");
}

console.log(`Generated ${artworks.length + 3} SVG assets in public/`);
