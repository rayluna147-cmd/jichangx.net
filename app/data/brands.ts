import { z } from "zod";

export const BrandTierSchema = z.enum(["PRIMARY", "FEATURED", "PARTNER"]);

export const PlanSchema = z.object({
  id: z.string(),
  name: z.string(),
  billingCycle: z.literal("monthly"),
  priceCny: z.number().positive(),
  priceNote: z.string(),
  dataGb: z.number().positive(),
  unitCostCnyPerGb: z.number().positive(),
  verifiedAt: z.string(),
});

export const BrandSchema = z.object({
  rank: z.number().int().min(1).max(6),
  slug: z.enum([
    "guangnianti",
    "jilianyun",
    "kuaili",
    "sujie",
    "edgenova",
    "kexinyun",
  ]),
  name: z.string(),
  aliases: z.array(z.string()),
  enCode: z.string(),
  tier: BrandTierSchema,
  tierLabel: z.string(),
  plan: PlanSchema,
  couponCode: z.string(),
  affiliateUrl: z.string().url(),
  goPath: z.string(),
  accentColor: z.string(),
  surfaceColor: z.string(),
  artImage: z.string(),
  editorialReason: z.string(),
  positioning: z.string(),
  bestFor: z.array(z.string()),
  notIdealFor: z.array(z.string()),
  highlights: z.array(z.string()),
  limitations: z.array(z.string()),
  unverifiedItems: z.array(z.string()),
  rankingExplanation: z.string(),
  verifiedAt: z.string(),
  evidenceSources: z.array(z.string()),
});

export type Brand = z.infer<typeof BrandSchema>;
export type BrandSlug = Brand["slug"];

const RAW_BRANDS: Brand[] = [
  {
    rank: 1,
    slug: "guangnianti",
    name: "光年梯",
    aliases: ["光年梯机场"],
    enCode: "GNT-01",
    tier: "PRIMARY",
    tierLabel: "核心主推",
    plan: {
      id: "gnt-18-120",
      name: "月付 120GB 基础档",
      billingCycle: "monthly",
      priceCny: 18,
      priceNote: "折前月付人民币价格",
      dataGb: 120,
      unitCostCnyPerGb: Number((18 / 120).toFixed(4)), // 0.15 元/GB
      verifiedAt: "2026-11-28",
    },
    couponCode: "GNT80",
    affiliateUrl: "https://gnt001.gntvipaff.cc/#/?code=FRrxGbbY",
    goPath: "/go/guangnianti/",
    accentColor: "#FF6A26",
    surfaceColor: "#103C37",
    artImage: "/art/brand-guangnianti.svg",
    editorialReason:
      "18元/月提供120GB标称流量，单位流量成本0.15元/GB，在当前六个收录套餐中标称流量最高、单GB成本最低，同时为本站核心商业主推品牌。",
    positioning: "18元档高流量标杆与单位流量成本最优解",
    bestFor: [
      "月均流量消耗在 80GB–120GB 的高频日常与影音用户",
      "预算控制在 20 元以内但希望获得最大标称流量冗余的用户",
      "多设备同步使用（桌面端 + 移动端）需要更宽裕额度的用户",
    ],
    notIdealFor: [
      "每月仅需 20–40GB 轻度查询、只想压低绝对支出的极简预算用户",
      "在未核实官网实时线路与节点清单前就打算直接购买年付套餐的用户",
    ],
    highlights: [
      "18元/月对应120GB标称流量，折前单位成本仅0.15元/GB，为六款产品中最低",
      "相较同为18元档的极连云多出20GB月流量，流量冗余高出20%",
      "提供专属优惠码 GNT80（实际折扣比例以官网结算页为准）",
    ],
    limitations: [
      "本站当前仅核验一档月付折前套餐，未收录年付或不限时套餐参数",
      "实际晚高峰速度、节点地区数量及流媒体解锁状态需以官网公告与个人网络实测为准",
    ],
    unverifiedItems: [
      "具体节点国家/地区数量及线路类型（直连/中转/IPLC/IEPL）",
      "优惠码 GNT80 的具体折扣率与适用周期",
      "同时在线设备数上限与退款政策细则",
    ],
    rankingExplanation:
      "综合推荐第一名基于两个透明维度：其一，18元/120GB在六个已知套餐中拥有最高标称流量与最低单位流量成本（0.15元/GB）；其二，光年梯为本站核心商业合作主推品牌。此顺位不代表独立测速第一。",
    verifiedAt: "2026-11-28",
    evidenceSources: [
      "品牌合作方提供的折前套餐参数与优惠码清单（2026-11-28）",
      "机场X编辑部单位流量成本计算模型",
    ],
  },
  {
    rank: 2,
    slug: "jilianyun",
    name: "极连云",
    aliases: ["极连云机场"],
    enCode: "JLY-02",
    tier: "FEATURED",
    tierLabel: "重点推广",
    plan: {
      id: "jly-18-100",
      name: "月付 100GB 标准档",
      billingCycle: "monthly",
      priceCny: 18,
      priceNote: "折前月付人民币价格",
      dataGb: 100,
      unitCostCnyPerGb: Number((18 / 100).toFixed(4)), // 0.18 元/GB
      verifiedAt: "2026-11-28",
    },
    couponCode: "JLY888",
    affiliateUrl: "https://haozevpn02.jlyvipaff.com/#/?code=6aTAi9bW",
    goPath: "/go/jilianyun/",
    accentColor: "#A4C6B5",
    surfaceColor: "#103C37",
    artImage: "/art/brand-jilianyun.svg",
    editorialReason:
      "18元/月提供100GB标称流量，单位流量成本0.18元/GB，适合明确需要百GB级月流量、希望在18元预算区间进行双品牌备选比较的用户。",
    positioning: "18元百GB主流预算区间的均衡备选方案",
    bestFor: [
      "每月流量需求稳定在 60GB–100GB 的常规办公与资讯浏览用户",
      "希望在 18 元档同时准备主用与备用订阅的双机场用户",
      "关注 100GB 整数档位且预算低于 20 元的用户",
    ],
    notIdealFor: [
      "单纯追求最低单位流量成本的用户（同价位光年梯多出 20GB）",
      "预算严格限制在 15 元以内的入门级轻度用户",
    ],
    highlights: [
      "18元/月100GB，单位流量成本0.18元/GB，在六款产品中排名第二",
      "相较同为100GB的边缘节点（25元），折前月付低7元，单GB便宜0.07元",
      "提供专属优惠码 JLY888（以结算页实际生效结果为准）",
    ],
    limitations: [
      "在相同18元折前月付下，标称月流量比光年梯少20GB",
      "目前仅收录单档月付基础资料，缺乏公开的长期可用率与节点负载监测数据",
    ],
    unverifiedItems: [
      "具体节点列表、倍率规则与晚高峰带宽表现",
      "优惠码 JLY888 的具体减免幅度与限制条件",
      "客服响应机制与工单处理时效",
    ],
    rankingExplanation:
      "综合推荐第二名反映其在18元主流预算档中的清晰定位：100GB标称流量与0.18元/GB的单价仅次于光年梯，且为本站重点合作推广品牌。建议与光年梯在下单前核对各自最新节点说明。",
    verifiedAt: "2026-11-28",
    evidenceSources: [
      "品牌合作方提供的折前套餐参数与优惠码清单（2026-11-28）",
      "机场X编辑部单位流量成本计算模型",
    ],
  },
  {
    rank: 3,
    slug: "kuaili",
    name: "快狸",
    aliases: ["快狸机场"],
    enCode: "KLI-03",
    tier: "FEATURED",
    tierLabel: "重点推广",
    plan: {
      id: "kl-15-50",
      name: "月付 50GB 轻享档",
      billingCycle: "monthly",
      priceCny: 15,
      priceNote: "折前月付人民币价格",
      dataGb: 50,
      unitCostCnyPerGb: Number((15 / 50).toFixed(4)), // 0.30 元/GB
      verifiedAt: "2026-11-28",
    },
    couponCode: "kl888",
    affiliateUrl: "https://aolaiyun01.kuailiaff.com/#/?code=AFR8PsiY",
    goPath: "/go/kuaili/",
    accentColor: "#E8D4A8",
    surfaceColor: "#172321",
    artImage: "/art/brand-kuaili.svg",
    editorialReason:
      "15元/月提供50GB标称流量，进入门槛与15元低预算档齐平，适合轻度网页查阅、AI文字对话与日常通讯需求。",
    positioning: "15元低门槛入门与轻度流量场景选择",
    bestFor: [
      "每月仅需 20GB–50GB 流量的文档检索、邮件与 AI 对话用户",
      "首次接触代理工具、希望以较低月付金额先体验月付周期的新手",
      "作为主用机场之外的低成本备用线路",
    ],
    notIdealFor: [
      "经常观看高码率 4K 视频或频繁下载大文件的重度流量用户",
      "对单位流量成本高度敏感的用户（0.30元/GB 高于 18 元档与可信云）",
    ],
    highlights: [
      "15元折前月付处于六款产品的最低起步价梯队",
      "50GB 额度足以覆盖多数纯文本检索、代码文档与即时通讯需求",
      "提供专属优惠码 kl888（以官网结算页显示为准）",
    ],
    limitations: [
      "折前单位流量成本为0.30元/GB，在同为15元档中比可信云（60GB）少10GB",
      "与速界已知基础参数完全一致，单凭标称价格与流量无法区分实际线路体验",
    ],
    unverifiedItems: [
      "实际节点覆盖地区、晚高峰速度与流量倍率",
      "优惠码 kl888 的具体优惠比例与适用范围",
      "客户端一键导入支持情况与售后政策",
    ],
    rankingExplanation:
      "综合推荐第三名为重点推广位，定位15元入门档。需要明确告知读者：在仅看标称流量时，同价位可信云提供60GB，快狸与速界均为50GB，因此低预算用户应结合官网实时信息综合判断。",
    verifiedAt: "2026-11-28",
    evidenceSources: [
      "品牌合作方提供的折前套餐参数与优惠码清单（2026-11-28）",
      "机场X编辑部单位流量成本计算模型",
    ],
  },
  {
    rank: 4,
    slug: "sujie",
    name: "速界",
    aliases: ["速界机场", "SpeedWorld"],
    enCode: "SJE-04",
    tier: "PARTNER",
    tierLabel: "合作推广",
    plan: {
      id: "sj-15-50",
      name: "月付 50GB 基础档",
      billingCycle: "monthly",
      priceCny: 15,
      priceNote: "折前月付人民币价格",
      dataGb: 50,
      unitCostCnyPerGb: Number((15 / 50).toFixed(4)), // 0.30 元/GB
      verifiedAt: "2026-11-28",
    },
    couponCode: "sujie888",
    affiliateUrl: "https://pygllc.speedworldaff.cc/#/?code=7s0EsI7w",
    goPath: "/go/sujie/",
    accentColor: "#D7DFD5",
    surfaceColor: "#172321",
    artImage: "/art/brand-sujie.svg",
    editorialReason:
      "15元/月提供50GB标称流量，与快狸在已知折前参数上完全一致；第四名为本站指定编辑推荐顺位，不代表实际网络性能低于快狸。",
    positioning: "15元/50GB 轻预算对照样本与备选入口",
    bestFor: [
      "预算锁定在 15 元/月、希望对比多家轻度套餐服务条件的读者",
      "月流量需求在 50GB 以内的日常资料查询与移动端轻度用户",
      "需要低成本备用订阅以分散单点故障风险的用户",
    ],
    notIdealFor: [
      "每月流量超过 60GB 的用户（加 3 元即可升级至 100GB–120GB 档）",
      "希望仅凭公开参数就能判断其优于同价竞品的读者（需进一步核实官网细节）",
    ],
    highlights: [
      "15元折前月付门槛低，适合先按月小额试错",
      "与快狸同处 15 元/50GB 坐标，是检验“同价同流量如何做进一步筛选”的典型样本",
      "提供专属优惠码 sujie888（以结算页实际抵扣为准）",
    ],
    limitations: [
      "单位流量成本0.30元/GB，在六款产品中与快狸并列最高",
      "在已知参数层面与快狸完全重合，且流量比同为15元的可信云少10GB",
    ],
    unverifiedItems: [
      "节点地区分布、线路架构及不同运营商（电信/联通/移动）适配情况",
      "优惠码 sujie888 的实际折扣与使用限制",
      "是否存在节点倍率差异及设备连接数限制",
    ],
    rankingExplanation:
      "综合推荐第四名属于指定编辑推荐位置。由于速界与快狸在当前已核验的价格（15元）和流量（50GB）上完全相同，本顺位不能作为速界实际性能较差的依据，购买前建议分别核对两家官网说明。",
    verifiedAt: "2026-11-28",
    evidenceSources: [
      "品牌合作方提供的折前套餐参数与优惠码清单（2026-11-28）",
      "机场X编辑部单位流量成本计算模型",
    ],
  },
  {
    rank: 5,
    slug: "edgenova",
    name: "边缘节点",
    aliases: ["边缘", "EdgeNova"],
    enCode: "EDG-05",
    tier: "PARTNER",
    tierLabel: "合作推广",
    plan: {
      id: "edg-25-100",
      name: "月付 100GB 档位",
      billingCycle: "monthly",
      priceCny: 25,
      priceNote: "折前月付人民币价格",
      dataGb: 100,
      unitCostCnyPerGb: Number((25 / 100).toFixed(4)), // 0.25 元/GB
      verifiedAt: "2026-11-28",
    },
    couponCode: "xk808",
    affiliateUrl: "https://wep.edgenovaaff.com/#/?code=4wmwcLDL",
    goPath: "/go/edgenova/",
    accentColor: "#FF6A26",
    surfaceColor: "#172321",
    artImage: "/art/brand-edgenova.svg",
    editorialReason:
      "25元/月提供100GB标称流量，为六款产品中折前月付最高的一档；选择前应重点核实其溢价是否对应更清晰的线路、节点或售后条件。",
    positioning: "25元/100GB 高价差样本与溢价核验对象",
    bestFor: [
      "预算可放宽至 25 元/月、愿意花时间核实官网线路与节点细则的用户",
      "明确需要 100GB 流量且希望在非低价档位寻找差异化服务的用户",
    ],
    notIdealFor: [
      "仅按标称价格与流量做决策的性价比优先用户（18元档已有100GB–120GB）",
      "不打算核实官网附加条件、直接追求低单价的入门用户",
    ],
    highlights: [
      "提供 100GB 主流月流量额度，覆盖多数中高频日常使用场景",
      "折前单位流量成本 0.25元/GB，低于 15元/50GB 两款产品（0.30元/GB）",
      "提供专属优惠码 xk808（折后实际价格以官网结算页为准）",
    ],
    limitations: [
      "折前月付25元比光年梯和极连云高7元，在未核实额外服务优势前价格竞争力偏弱",
      "本站暂未收录其可证实的线路等级、节点数量或SLA承诺，无法仅凭高价推断高稳定性",
    ],
    unverifiedItems: [
      "7元月付溢价是否对应专线/IPLC/IEPL、流媒体解锁或更宽松的设备限制",
      "优惠码 xk808 抵扣后的实际到手价格",
      "实际晚高峰延迟、丢包率与工单服务质量",
    ],
    rankingExplanation:
      "综合推荐第五名反映其较高的折前门槛（25元/100GB）。在缺乏独立线路实测证据的前提下，编辑部无法假设高价必然等于更稳，因此将其置于18元档与15元入门档之后，并提醒读者购买前重点核查服务条款。",
    verifiedAt: "2026-11-28",
    evidenceSources: [
      "品牌合作方提供的折前套餐参数与优惠码清单（2026-11-28）",
      "机场X编辑部单位流量成本计算模型",
    ],
  },
  {
    rank: 6,
    slug: "kexinyun",
    name: "可信云",
    aliases: ["可信云机场"],
    enCode: "KXY-06",
    tier: "PARTNER",
    tierLabel: "合作推广",
    plan: {
      id: "kxy-15-60",
      name: "月付 60GB 实用档",
      billingCycle: "monthly",
      priceCny: 15,
      priceNote: "折前月付人民币价格",
      dataGb: 60,
      unitCostCnyPerGb: Number((15 / 60).toFixed(4)), // 0.25 元/GB
      verifiedAt: "2026-11-28",
    },
    couponCode: "kxy80",
    affiliateUrl: "https://everett7623.kosingaff.com//#/?code=4PQnpXx6",
    goPath: "/go/kexinyun/",
    accentColor: "#A4C6B5",
    surfaceColor: "#103C37",
    artImage: "/art/brand-kexinyun.svg",
    editorialReason:
      "15元/月提供60GB标称流量，在同样15元折前价位中比快狸和速界多出10GB，单位流量成本0.25元/GB，是15元档内标称流量最具优势的选项。",
    positioning: "15元预算区间内的标称流量优势项",
    bestFor: [
      "严格将月预算控制在 15 元、同时希望尽量多拿流量的性价比用户",
      "每月流量在 45GB–60GB 之间、50GB 略显紧绷的轻中度用户",
      "寻找 15 元档备用订阅的理性比价用户",
    ],
    notIdealFor: [
      "每月流量需求超过 80GB 的用户（加 3 元选择 18 元档单位成本更低）",
      "需要经过长期公开测速验证才下单的保守型用户（需自行核实官网信息）",
    ],
    highlights: [
      "同为15元折前月付，比快狸（50GB）和速界（50GB）多出10GB月流量（+20%）",
      "单位流量成本0.25元/GB，优于同价位的0.30元/GB，与25元档边缘节点持平",
      "提供专属优惠码 kxy80（具体折扣以官网结算页为准）",
    ],
    limitations: [
      "综合编辑顺位为第六名，但该顺位属于合作推广排序，不否定其在15元档的流量参数优势",
      "暂未核实具体节点分布、倍率规则与实际晚高峰速度表现",
    ],
    unverifiedItems: [
      "节点地区清单、协议支持（Shadowsocks/Trojan/VMess/VLESS/Hysteria2等）",
      "优惠码 kxy80 的实际抵扣比例",
      "限速策略、同时在线设备数与售后条款",
    ],
    rankingExplanation:
      "可信云在综合推荐榜中位于第六名（合作推广位），但必须如实指出：在三款15元月付产品中，可信云以60GB标称流量和0.25元/GB的单价占据客观参数优势。如果您的预算上限就是15元，应优先将其纳入重点对比。",
    verifiedAt: "2026-11-28",
    evidenceSources: [
      "品牌合作方提供的折前套餐参数与优惠码清单（2026-11-28）",
      "机场X编辑部单位流量成本计算模型",
    ],
  },
];

export const BRANDS: Brand[] = z.array(BrandSchema).parse(RAW_BRANDS);

export const BRAND_MAP: Record<BrandSlug, Brand> = BRANDS.reduce(
  (acc, brand) => {
    acc[brand.slug] = brand;
    return acc;
  },
  {} as Record<BrandSlug, Brand>
);

export const BRAND_SLUGS: BrandSlug[] = BRANDS.map((b) => b.slug);

export function getBrandBySlug(slug: string): Brand | undefined {
  return BRANDS.find((b) => b.slug === slug);
}

export function formatUnitCost(brand: Brand): string {
  return `${brand.plan.unitCostCnyPerGb.toFixed(2)} 元/GB`;
}
