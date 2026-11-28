export const SITE = {
  name: "机场X",
  enName: "JICHANGX",
  shortName: "JCX.",
  themeName: "X-FOLD",
  domain: "jichangx.net",
  url: "https://jichangx.net",
  locale: "zh-CN",
  language: "zh-Hans",
  tagline: "打破选择的惯性 — 中文机场推荐、套餐坐标研究与独立评测平台",
  description:
    "机场X（JICHANGX）是面向中文用户的独立机场推荐与套餐价格研究平台，提供交互式预算决策地图、六大品牌深度评测、月付流量成本对比、客户端教程与网络百科。",
  publisher: "机场X编辑部",
  email: "editorial@jichangx.net",
  established: "2026-11-28",
  lastUpdated: "2026-11-28",
  colors: {
    deepGreen: "#103C37",
    highOrange: "#FF6A26",
    mineralWhite: "#F3EFE3",
    glacierGreen: "#A4C6B5",
    sandstoneGold: "#E8D4A8",
    deepGraphite: "#172321",
    paleGrayGreen: "#D7DFD5",
  },
} as const;

export interface NavItem {
  label: string;
  enLabel: string;
  to: string;
  index: string;
  description: string;
  image: string;
}

export const NAV_ITEMS: NavItem[] = [
  {
    index: "01",
    label: "首页",
    enLabel: "X-FOLD INDEX",
    to: "/",
    description: "交叉折面动态空间与全景入口",
    image: "/art/fold-hero.svg",
  },
  {
    index: "02",
    label: "机场推荐",
    enLabel: "CHOOSE",
    to: "/choose/",
    description: "六大品牌综合排序、预算分层与选购结论",
    image: "/art/brand-guangnianti.svg",
  },
  {
    index: "03",
    label: "品牌探索",
    enLabel: "EXPLORE",
    to: "/explore/",
    description: "六个指定推广品牌的独立档案与参数核验",
    image: "/art/brand-jilianyun.svg",
  },
  {
    index: "04",
    label: "深度评测",
    enLabel: "REPORTS",
    to: "/reports/",
    description: "六篇2500字级独立深度分析与购买前清单",
    image: "/art/brand-kuaili.svg",
  },
  {
    index: "05",
    label: "决策地图",
    enLabel: "DECISION MAP",
    to: "/decision-map/",
    description: "二维价格×流量交互坐标与多条件筛选",
    image: "/art/fold-map.svg",
  },
  {
    index: "06",
    label: "套餐研究",
    enLabel: "RESEARCH",
    to: "/research/",
    description: "月付、年付、流量成本与不限时套餐专题",
    image: "/art/brand-sujie.svg",
  },
  {
    index: "07",
    label: "品牌对比",
    enLabel: "VERSUS",
    to: "/versus/",
    description: "双品牌与多品牌真实参数横向对比",
    image: "/art/brand-edgenova.svg",
  },
  {
    index: "08",
    label: "客户端",
    enLabel: "MANUAL",
    to: "/manual/",
    description: "Clash Verge、Shadowrocket、sing-box 与多平台指南",
    image: "/art/brand-kexinyun.svg",
  },
  {
    index: "09",
    label: "网络百科",
    enLabel: "KNOWLEDGE",
    to: "/knowledge/",
    description: "IPLC/IEPL、延迟、流量倍率、DNS 与风险识别",
    image: "/art/fold-terrain.svg",
  },
  {
    index: "10",
    label: "全部文章",
    enLabel: "JOURNAL",
    to: "/journal/",
    description: "原创长尾专题与编辑部独立研究归档",
    image: "/art/fold-archive.svg",
  },
  {
    index: "11",
    label: "全文搜索",
    enLabel: "SEARCH",
    to: "/search/",
    description: "Pagefind 离线中文全文检索（Ctrl+K）",
    image: "/art/fold-search.svg",
  },
];

export const FOOTER_LEGAL_LINKS = [
  { label: "评测方法", to: "/methodology/" },
  { label: "关于机场X", to: "/about/" },
  { label: "商业合作说明", to: "/disclosure/" },
  { label: "隐私政策", to: "/privacy/" },
  { label: "使用条款", to: "/terms/" },
  { label: "联系与更正", to: "/contact/" },
];
