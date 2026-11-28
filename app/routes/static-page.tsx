import React from "react";
import { Link, useLoaderData } from "react-router";
import type { Route } from "./+types/static-page";
import { SITE } from "~/data/site";
import { breadcrumbJsonLd, buildMeta } from "~/lib/seo";

const STATIC_PAGES: Record<
  string,
  { title: string; en: string; desc: string; paragraphs: string[] }
> = {
  methodology: {
    title: "推荐与评测方法论",
    en: "METHODOLOGY",
    desc: "公开说明机场X的数据核验口径、单位流量成本计算公式、固定编辑顺位与实测边界。",
    paragraphs: [
      "机场X（JICHANGX）坚持以可核验的客观参数作为内容基础：所有收录品牌均以折前月付人民币价格、每月标称流量与官方优惠码进行统一横向对照。",
      "单位流量成本计算公式为：折前月付价格 ÷ 每月标称流量（元/GB）。对于节点倍率、晚高峰吞吐与长期可用率等尚未接入自动化探针核验的维度，我们在每篇评测中明确标记为“待核实项”，绝不编造测速图或虚假评分。",
      "全站默认综合编辑顺位（光年梯→极连云→快狸→速界→边缘节点→可信云）结合了已知参数与商业合作定位，不代表独立性能测试排名。",
    ],
  },
  about: {
    title: "关于机场X（JICHANGX）",
    en: "ABOUT JICHANGX",
    desc: "了解机场X的定位、X-FOLD 独立视觉体系以及我们为中文用户提供的网络服务决策工具。",
    paragraphs: [
      "机场X（https://jichangx.net/）是一个面向中文用户的独立网络服务决策与知识平台，以 X-FOLD 交叉折面为原创视觉语言，融合交互式预算决策地图、六大品牌独立评测、客户端手册与网络百科。",
      "我们的目标是帮助普通用户在信息不对称的代理服务市场中，用透明的价格数学与清晰的购买前核验清单，降低试错成本。",
    ],
  },
  disclosure: {
    title: "商业合作与推广披露",
    en: "AFFILIATE DISCLOSURE",
    desc: "透明披露本站推广链接（rel=sponsored）、合作顺位与编辑独立性原则。",
    paragraphs: [
      "机场X包含指向光年梯、极连云、快狸、速界、边缘节点与可信云的商业推广链接，所有推广链接均规范标注 rel=\"sponsored noopener noreferrer\"。当您通过本站链接完成注册并消费时，本站可能获得推广佣金，这不会增加您的购买成本。",
      "商业合作关系不会促使本站篡改客观价格、流量参数或掩盖其他品牌的真实优势（例如我们明确指出同为15元档的可信云在标称流量上多出10GB）。",
    ],
  },
  privacy: {
    title: "隐私政策",
    en: "PRIVACY POLICY",
    desc: "说明机场X作为纯静态预渲染网站对访客隐私的极简保护原则。",
    paragraphs: [
      "机场X（jichangx.net）采用全静态 HTML 预渲染架构，不要求用户注册账号，不收集个人身份信息，也不在站内存储任何支付凭据。",
      "站内全文搜索由 Pagefind 在您的浏览器本地完成；优惠码复制仅调用浏览器剪贴板 API。当您点击外部品牌推广链接离开本站后，适用目标网站各自的隐私政策。",
    ],
  },
  terms: {
    title: "使用条款",
    en: "TERMS OF USE",
    desc: "使用机场X内容、决策工具与外部链接前的条款说明。",
    paragraphs: [
      "本站提供的所有套餐价格、流量与优惠码均基于核验日期的公开或合作方提供资料，第三方服务商随时可能调整套餐政策，请以目标官网结算页实时显示为准。",
      "读者应遵守所在地适用法律法规，理性评估并自行承担使用第三方网络服务的风险。",
    ],
  },
  contact: {
    title: "联系与内容更正",
    en: "CONTACT & CORRECTIONS",
    desc: "如发现品牌价格变更、优惠码失效或内容勘误，欢迎联系机场X编辑部。",
    paragraphs: [
      `如果您发现本站收录的任一品牌折前价格、月流量或优惠码发生变动，或对客户端教程与网络百科有任何勘误建议，请发邮件至：${SITE.email}。`,
      "我们在核实后会第一时间更新数据中心与对应页面，并在更新记录中标注最新核验日期。",
    ],
  },
};

export function loader({ request }: Route.LoaderArgs) {
  const seg = new URL(request.url).pathname.replace(/^\/+|\/+$/g, "");
  const page = STATIC_PAGES[seg] ?? STATIC_PAGES.about;
  return { seg, page };
}

export function meta({ loaderData }: Route.MetaArgs) {
  if (!loaderData) return [{ title: "关于 | 机场X" }];
  return buildMeta({
    title: loaderData.page.title,
    description: loaderData.page.desc,
    path: `/${loaderData.seg}/`,
    updatedAt: SITE.lastUpdated,
  });
}

export default function StaticPage() {
  const { seg, page } = useLoaderData<typeof loader>();
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "首页", path: "/" },
              { name: page.title, path: `/${seg}/` },
            ])
          ),
        }}
      />
      <section className="fold-band fold-band--dark" style={{ padding: "3.2rem 0" }}>
        <div className="container">
          <nav className="xf-breadcrumb"><Link to="/">首页</Link> / <span>{page.title}</span></nav>
          <div className="xf-eyebrow" style={{ color: "#E8D4A8" }}>INFO // {page.en}</div>
          <h1 style={{ fontSize: "clamp(2rem, 4vw, 3.2rem)", margin: 0 }}>{page.title}</h1>
        </div>
      </section>
      <section className="fold-band fold-band--mineral" style={{ padding: "3.2rem 0 4.5rem" }}>
        <div className="container xf-prose">
          {page.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </section>
    </>
  );
}
