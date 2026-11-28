import React from "react";
import { Link } from "react-router";
import { SITE } from "~/data/site";
import { breadcrumbJsonLd, buildMeta } from "~/lib/seo";
import { DecisionMap } from "~/components/DecisionMap";
import { RankingDisclosure } from "~/components/AffiliateWidgets";

export function meta() {
  return buildMeta({
    title: "交互式预算决策地图 — 二维价格×流量机场筛选与多品牌对比工具",
    description:
      "机场X独创二维预算决策地图：按折前月付价格与每月标称流量实时筛选光年梯、极连云、快狸、速界、边缘节点与可信云，支持单GB成本重排与最多三品牌并列对比。",
    path: "/decision-map/",
    updatedAt: SITE.lastUpdated,
  });
}

export default function DecisionMapPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd([{ name: "首页", path: "/" }, { name: "预算决策地图", path: "/decision-map/" }])) }} />
      <section className="fold-band fold-band--dark" style={{ padding: "3.2rem 0" }}>
        <div className="container">
          <nav className="xf-breadcrumb"><Link to="/">首页</Link> / <span>预算决策地图</span></nav>
          <div className="xf-eyebrow" style={{ color: "#E8D4A8" }}>ORIGINAL TOOL // PRICE × DATA COORDINATE SYSTEM</div>
          <h1 style={{ fontSize: "clamp(2rem, 4vw, 3.3rem)", margin: "0 0 1rem" }}>
            交互式预算决策地图
          </h1>
          <p style={{ maxWidth: "66ch", color: "#D7DFD5", margin: 0 }}>
            横轴为折前月付人民币价格，纵轴为每月标称流量（GB）。拖动滑块设定你的预算上限与最低流量需求，点击坐标点查看详情，或勾选 2–3 个品牌进行并列对比。下方同步提供无 JavaScript 环境下也可直接读取的完整 HTML 参数表。
          </p>
        </div>
      </section>

      <section className="fold-band fold-band--mineral" style={{ padding: "3rem 0 4.5rem" }}>
        <div className="container" style={{ display: "grid", gap: "2rem" }}>
          <DecisionMap />
          <RankingDisclosure />
        </div>
      </section>
    </>
  );
}
