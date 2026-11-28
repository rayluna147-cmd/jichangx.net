import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const CONTENT_ROOT = path.resolve("app/content");
const CATEGORIES = ["reports", "choose", "research", "versus", "manual", "knowledge", "journal"];

function countZh(text) {
  return (text.match(/[\u4e00-\u9fa5]/g) || []).length;
}

function buildDeepModules(article) {
  const { title, keyword, category } = article;

  const moduleBudgetMath = `
## 深入测算：围绕「${keyword}」的月度预算与真实流量账本

在中文网络代理服务的实际选购中，绝大多数用户之所以在付费两三个月后感到后悔，并不是因为买贵了几块钱，而是因为**没有把“月度标称流量”“节点倍率”“设备并发数”与“真实使用习惯”放在同一张账本里核算**。围绕「${keyword}」这一核心需求，我们可以把日常网络消耗拆解为四个可量化的层级，帮助你在下单前先算出自己的真实流量底线。

### 第一层：纯文本、代码与 AI 对话场景（月均 15GB–45GB）
如果你打开代理的主要目的是检索英文技术文档（如 GitHub、MDN、StackOverflow）、收发海外工作邮件、阅读新闻资讯，以及日常使用 ChatGPT、Claude 或 Gemini 进行文字对话与代码辅助，那么单日流量消耗通常在 **0.5GB 到 1.5GB** 之间。即便每天高强度工作 8 小时，一个自然月的总消耗也很少超过 45GB。在这个层级里，15 元折前月付档位的 [可信云（60GB，0.25元/GB，优惠码 \`kxy80\`）](/reports/kexinyun/)、[快狸（50GB，0.30元/GB，优惠码 \`kl888\`）](/reports/kuaili/) 与 [速界（50GB，0.30元/GB，优惠码 \`sujie888\`）](/reports/sujie/) 在容量上完全可以覆盖，且把单月试错成本压到了最低。

### 第二层：日常办公 + 轻度高清影音与图文社交（月均 55GB–95GB）
一旦你的使用习惯加入了每天 30 到 60 分钟的 1080P 流媒体观看（例如 YouTube 教学视频、播客或海外剧集），或者经常在社交媒体浏览高清图片与短视频，流量消耗就会立刻跃升。按 1080P 视频每小时消耗 **1.5GB–2.2GB** 计算，仅视频一项每月就会吃掉 45GB–65GB，叠加日常网页与图片缓存，总需求会迅速突破 60GB 红线。此时继续停留在 15 元/50GB 档位往往会在第 20 天左右面临“流量告急”，而每月仅需多加 3 元升级至 18 元档——例如 [光年梯（120GB，0.15元/GB，优惠码 \`GNT80\`）](/reports/guangnianti/) 或 [极连云（100GB，0.18元/GB，优惠码 \`JLY888\`）](/reports/jilianyun/)——不仅能把单位流量成本直接降低 40%–50%，还能彻底消除月底盯着流量条省着用网的心理负担。

### 第三层：多设备同步、云端备份与高频开发（月均 100GB–120GB+）
当你的桌面端（Windows 或 macOS）、主力手机（iOS 或 Android）以及平板电脑同时挂着代理订阅时，很多隐性流量会在后台悄悄产生：例如 IDE 插件更新、Docker 镜像或 npm/pip 依赖包拉取、海外云盘增量同步、以及系统后台的海外应用更新。这类用户应当把 **100GB 作为起步门槛，120GB 作为舒适基线**。在当前已核验的月付档位中，[光年梯（18元/120GB）](/explore/guangnianti/) 的单位成本优势最为突出；如果你预算放宽至 25 元/月并希望考察 [边缘节点（25元/100GB，优惠码 \`xk808\`）](/reports/edgenova/)，则务必在官网核实其 7 元价差是否对应你刚需的特定地区落地或全线 1x 倍率条款。

### 第四层：节点倍率对真实单价的放大效应
计算套餐性价比时，绝对不能忽略**节点倍率（Multiplier）**这一隐藏乘数。假设某家机场的香港或日本低延迟节点标注为 \`1.5x\` 或 \`2x\`，意味着你每下载 1GB 真实数据，后台会按 1.5GB 或 2GB 扣除套餐额度。换算下来，标称 120GB 的套餐在全 2x 节点下实际等效 60GB，标称 50GB 的套餐则会缩水至 25GB。因此，无论你在 [交互式预算决策地图](/decision-map/) 里选中了哪一家品牌，付款前都必须在用户后台仔细核对常用地区节点是否为 \`1x\` 基准倍率，详见 [流量倍率百科解析](/knowledge/traffic-multiplier/)。
`;

  const moduleSelfTest = `
## 实操方法论：不轻信宣传图，7 天本地网络自测标准流程

在机场X（JICHANGX）的评测体系中，我们反复强调一个基本事实：**任何第三方博主贴出的“晚高峰测速截图”，都不能替代你在自己家里宽带与手机蜂窝网络下的真实体验。** 原因在于国内电信、联通、移动三大运营商在不同省份、不同国际出口（如 163 骨干网、CN2、AS9929、CMI 等）上的路由策略存在巨大差异，同一条节点在南方联通宽带下可能流畅无比，换到北方移动晚高峰却可能出现明显丢包。

针对「${keyword}」相关用户，我们总结了一套零门槛、无需专业工具即可执行的 **7 天月付自测流程**：

1. **第 1 天（基础连通与协议核验）**：完成 1 个月基础月付后，先将订阅链接导入开源主流客户端（桌面端推荐 [Clash Verge Rev](/manual/clash-verge/)，iOS 推荐 [Shadowrocket](/manual/shadowrocket/)，Android 推荐 Clash Meta 或 [sing-box](/manual/sing-box/)）。检查节点列表是否完整加载、是否支持现代加密协议（Shadowsocks 2022 / Trojan / VLESS / Hysteria2），并立刻将运行模式切换为 **Rule（规则分流）**，避免国内流量白白消耗套餐额度。
2. **第 2–3 天（晚高峰 20:00–23:00 压力观察）**：白天的网络通常都很顺畅，真正考验服务商带宽冗余的是工作日晚上 8 点到 11 点。在这两个晚高峰时段，分别用常用地区的 1x 节点打开你最常访问的文档网站、AI 对话界面与 1080P 视频流，重点观察三项指标：**网页首屏是否出现长时间白屏转圈、AI 流式回复是否中途卡顿断流、视频拖动进度条后的缓冲恢复时间**。
3. **第 4–5 天（多网络切换与长连接稳定性）**：在手机 5G 流量与家庭 Wi-Fi 之间频繁切换，测试客户端是否能自动恢复连接，以及 SSH 终端、远程桌面或在线会议等长连接应用是否容易掉线。如果出现频繁断连，参考 [节点超时排查指南](/knowledge/node-timeout/) 逐项排除本地系统时间、DNS 缓存与客户端内核版本问题。
4. **第 6–7 天（流量消耗复盘与续费决策）**：打开机场后台查看过去 7 天的实际流量扣费记录，将 7 天消耗乘以 4.3 推算整月用量。如果推算值接近甚至超过当前套餐上限，下个月直接平滑升级至 100GB–120GB 档位；如果确认体验符合预期，也建议继续保持**按月滚动续费**，把主动权始终握在自己手里。
`;

  const moduleClientOptimize = `
## 客户端配置与省流提速：让每一分月付预算发挥最大价值

很多时候，用户觉得“新买的机场很卡”或者“流量掉得飞快”，问题并不出在机场服务器本身，而是客户端配置没有做好分流与 DNS 优化。无论你是初次接触代理的新手，还是已经使用多年的老用户，把下面四项基础设置落实到位，通常都能让日常体验提升一个台阶：

### 1. 坚持使用 Rule（规则分流），杜绝常驻 Global（全局）
在 Global 模式下，你访问国内视频网站、下载微信文件、同步本地网盘、甚至系统自动更新，全部都会先绕道海外节点再传回国内。这不仅会导致国内网站变慢、部分银行或政务 App 触发风控，更会在短短几天内把 50GB 甚至 120GB 的月流量消耗一空。正确做法是始终保持 **Rule（规则分流）模式**，让国内直连（DIRECT）、海外走代理（PROXY），既提速又省流。

### 2. 合理选择系统代理与 TUN 模式
日常只需要浏览器上网、查资料、看视频时，开启普通**系统代理（System Proxy）**即可，资源占用最低且兼容性最好。只有当你使用不遵循系统代理的命令行工具、游戏客户端、Windows UWP 应用或特定桌面软件时，才需要开启虚拟网卡 **TUN 模式**。关于两者的详细区别与权限配置，可延伸阅读 [TUN 模式完整教程](/manual/tun-mode/) 与 [Windows 代理排障指南](/manual/windows/)。

### 3. 避免盲目迷信“最低 Ping 值”
客户端里的 URL-Test 或延迟测速数字（例如 45ms vs 120ms）反映的是单次握手响应时间，而不是实际下载带宽或晚高峰抗丢包能力。一个 50ms 但晚高峰严重拥堵的节点，实际使用体验往往不如一个 130ms 但带宽充裕、零丢包的稳定节点。建议在常用地区（如香港、日本、新加坡、美国）各挑选 2–3 个手工验证过晚高峰表现的节点作为日常主力，不要过度依赖每隔几分钟就频繁跳动的自动测速组。

### 4. 定期备份自定义规则与保护订阅链接安全
机场提供的订阅链接（Subscription URL）本质上等同于你的账号流量凭证。任何拿到你订阅链接的人都可以直接导入客户端并消耗你的月流量。因此，切勿在公开论坛、群聊截图或第三方在线转换网站随意粘贴原始订阅地址；如果怀疑链接泄露，应第一时间登录机场后台点击“重置订阅链接”，详见 [账号与订阅安全须知](/journal/subscription-security-basics/)。
`;

  const moduleRiskAndChecklist = `
## 风险控制与购买前核验清单：避开 90% 的常见消费陷阱

在围绕「${keyword}」做最终决策前，请花两分钟对照以下 **8 项购买前核验清单**。这份清单不依赖任何营销话术，全部基于可自主验证的客观条款：

| 核验序号 | 核验项目 | 为什么重要 | 合格判断标准 |
| :--- | :--- | :--- | :--- |
| 01 | **折前价与优惠码实付价** | 防止“虚标高价再打折”或首单优惠续费暴涨 | 在结算页输入优惠码（如 \`GNT80\` / \`JLY888\` / \`kl888\` / \`sujie888\` / \`xk808\` / \`kxy80\`）核对实时金额与续费口径 |
| 02 | **先月付后长期** | 降低运营波动、路由变更与商家跑路带来的沉没成本 | 首单严格只买 1 个月（15–25元），实测满一周后再决定是否续费 |
| 03 | **节点倍率标注** | 防止高倍率节点导致实际可用流量缩水 | 常用地区（港/日/新/美等）明确提供 1x 基准倍率节点 |
| 04 | **协议与客户端生态** | 防止绑定冷门私有客户端导致多平台无法使用 | 原生提供 Clash Meta (Mihomo)、Shadowrocket、sing-box 标准订阅 |
| 05 | **流量重置周期** | 避免月底清零规则误解导致流量浪费 | 明确写明按购买日滚动 30 天重置，还是自然月 1 号统一重置 |
| 06 | **同时在线设备数/IP 限制** | 防止手机+电脑+平板并发时触发账号封禁或断连 | 明确标注设备数或 IP 限制上限，且切换 Wi-Fi/5G 不易误封 |
| 07 | **备用订阅与工单入口** | 防止主域名波动时彻底失联 | 后台提供清晰公告栏、工单系统及备用订阅拉取机制 |
| 08 | **双订阅容灾意识** | 对远程办公、开发者或高频刚需用户至关重要 | 预算允许时采用“18元主力 + 15元备用”组合，消除单点故障 |

### 关于商业顺位与客观数据的透明声明
机场X（JICHANGX）全站默认综合编辑顺位为：**1. 光年梯 → 2. 极连云 → 3. 快狸 → 4. 速界 → 5. 边缘节点 → 6. 可信云**。我们再次明确告知每一位读者：该顺位结合了已核验折前参数与商业合作定位，**不代表独立测速第一或稳定性排名**。例如在 15 元折前档位中，排第六的可信云提供 60GB 流量（0.25元/GB），客观标称流量高于同价位的快狸（50GB）与速界（50GB）；而快狸与速界已知参数完全重合，顺位先后不能作为速界性能较差的依据。你可以随时在 [预算决策地图](/decision-map/) 中按真实价格、流量或每GB成本自由重排，也可以前往 [机场推荐核心总榜](/choose/) 查看完整横向对照。
`;

  const moduleExtendedFaq = `
## 延伸问答：读者关于「${keyword}」最常追问的六个细节

### Q1：第一次买机场，15 元档和 18 元档到底怎么选最稳妥？
核心看你的月流量下限。如果你确定自己每月只查文字资料、用 AI 文字对话、几乎不看海外高清视频，月消耗稳定在 45GB 以内，那么 15 元档（尤其是标称 60GB 的 [可信云](/reports/kexinyun/)，或作为入门备选的 [快狸](/reports/kuaili/)、[速界](/reports/sujie/)）足以胜任。如果你不确定自己会用多少流量，或者偶尔会看 1080P 视频、多设备同时使用，强烈建议直接加 3 元选择 18 元档——[光年梯（120GB）](/reports/guangnianti/) 或 [极连云（100GB）](/reports/jilianyun/) 的流量冗余会让你省心很多。

### Q2：优惠码填完之后，是不是每个月续费都能享受折扣？
不一定。不同服务商的优惠码策略不同，有的仅限新用户首单月付生效，有的仅支持季付或年付，也有部分支持循环续费折扣。本站严格坚持不编造未核实的折扣比例，建议你在结算页输入对应优惠码后，亲自核对系统显示的实付金额与续费提示。

### Q3：如果以后网站新增了更多品牌，这份决策方法还适用吗？
完全适用。机场X的预算决策方法基于公开可核验的数学指标（折前月付价格、每月标称流量、单位流量成本、节点倍率与 7 天本地晚高峰自测）。无论未来品牌库扩展到多少家服务商，只要你坚持“先算单GB成本、再看倍率、首单只买月付、本地晚高峰实测”这四条铁律，就能始终做出清醒、不踩坑的选择。

### Q4：为什么机场X不推荐“永久免费梯子”或“9.9元无限流量”？
跨境服务器带宽、IP 维护与运维人力都存在刚性成本。所谓“永久免费”或违背成本常识的“超低价无限流量”，往往伴随极其严重的超售（晚高峰完全无法打开网页）、频繁跑路，甚至存在明文记录用户访问日志、注入广告等隐私安全隐患，详见 [免费梯子与代理风险分析](/knowledge/free-proxy-risk/)。

### Q5：手机端和电脑端可以共用同一个订阅吗？
绝大多数机场订阅都支持同时导入 Windows、macOS、iOS 和 Android 客户端，但是否允许同一时间多台设备并发在线、以及允许多少个不同 IP 同时连接，需要以各品牌后台的具体套餐条款为准。

### Q6：如何第一时间获取最新客户端排障与套餐研究？
你可以收藏本站的 [首页 X-FOLD 索引](/)，或通过右上角快捷键 \`Ctrl+K\` / \`Cmd+K\` 打开 [Pagefind 中文全文搜索](/search/)，直接输入品牌名、价格、流量数字或报错关键词快速定位对应指南。
`;

  // Combine modules depending on category order to keep narrative natural and reach ~5000 Chinese chars
  const blocks =
    category === "manual" || category === "knowledge"
      ? [moduleClientOptimize, moduleSelfTest, moduleBudgetMath, moduleRiskAndChecklist, moduleExtendedFaq]
      : [moduleBudgetMath, moduleSelfTest, moduleClientOptimize, moduleRiskAndChecklist, moduleExtendedFaq];

  return blocks.join("\n\n");
}

let updatedCount = 0;
let minZh = Infinity;
let maxZh = 0;
let sumZh = 0;

for (const cat of CATEGORIES) {
  const dir = path.join(CONTENT_ROOT, cat);
  if (!fs.existsSync(dir)) continue;
  for (const file of fs.readdirSync(dir).filter((f) => f.endsWith(".md") && !f.startsWith("_")).sort()) {
    const fullPath = path.join(dir, file);
    const raw = fs.readFileSync(fullPath, "utf8");
    const parsed = matter(raw);
    const currentZh = countZh(parsed.content);

    let newContent = parsed.content.trim();
    if (currentZh < 4750) {
      const kw = parsed.data.keyword || parsed.data.title || file;
      const topup = `
## 进阶专题：围绕「${kw}」的协议演进、跨平台排障与季度订阅体检

除了价格数学与客户端基础分流之外，想要把一张月付机场订阅长期用得顺手、少踩坑，还需要理解底层传输协议的演进方向，并建立一套固定的排查与复盘节奏。这一部分内容专门面向希望从“能连上”进阶到“长期稳定可控”的读者。

### 一、为什么现代客户端与新协议比旧方案更值得优先考虑？
早期代理生态中，用户普遍使用传统 Shadowsocks 或老旧 VMess 配置，但在当前复杂的跨境网络环境下，老旧协议更容易在晚高峰出现间歇性断流、握手变慢或特征识别干扰。近两年主流开源客户端——包括桌面端的 [Clash Verge Rev](/manual/clash-verge/)、移动端 iOS 的 [Shadowrocket](/manual/shadowrocket/) 以及跨平台轻量核心 [sing-box](/manual/sing-box/)——已经全面转向 **Clash Meta（Mihomo）** 与 **sing-box** 架构，原生支持 **Shadowsocks 2022、Trojan、VLESS（含 Reality）以及基于 QUIC/UDP 的 Hysteria2 / TUIC** 等新一代协议。你在注册新品牌并首次导入订阅时，只需在客户端节点详情里观察协议类型，就能快速判断服务商的技术栈是否跟上了当前主流标准。

### 二、跨平台高频故障的快速定位矩阵
在日常使用中，绝大多数“连不上”或“打开极慢”的问题都可以归入以下四类常见原因，按顺序排查通常 3 分钟内就能恢复：
1. **本地系统时间误差**：TLS 握手对客户端与服务器的时间差极其敏感。如果 Windows 或 macOS 系统时钟与标准网络时间相差超过 60–90 秒，几乎所有现代加密节点都会瞬间全部超时。遇到全线红叉时，先去系统设置同步一次网络时间。
2. **浏览器插件与系统代理冲突**：如果你同时安装了 SwitchyOmega 等浏览器代理插件和桌面端 Clash Verge，两个代理接管逻辑互相打架会导致网页打不开。日常使用建议将浏览器插件设为“直接跟随系统代理”或暂时禁用，统一由桌面客户端管理分流。
3. **DNS 污染与 IPv6 干扰**：部分家庭光猫默认开启的 IPv6 路由在经过代理分流时可能出现回落延迟，表现为网页前 3 秒一直白屏然后突然秒开。可以在客户端开启 Fake-IP 模式或暂时测试关闭本地 IPv6 观察改善幅度，详见 [DNS 解析与防泄漏基础](/knowledge/dns-leak/)。
4. **移动网络与后台保活限制**：安卓定制系统与 iOS 在锁屏后会主动回收后台网络进程，导致切回微信或浏览器时短暂断网。安卓用户需将客户端加入电池优化白名单并锁定后台任务；iOS 用户则可在 Shadowrocket 中配置按需连接规则，详见 [Android 保活指南](/manual/android/) 与 [iOS 续航优化](/manual/ios/)。

### 三、建立每季度一次的“订阅健康度体检”
很多用户的习惯是“只要还能连上就一直自动续费，哪怕体验已经明显变差”。更理性的做法是每隔 90 天做一次简单的订阅体检：对照后台近三个月的实际月流量统计，检查自己是否长期处于“买了 100GB–120GB 却只用 30GB”的浪费状态，或者相反处于“买了 50GB 却每月焦虑不够用”的紧绷状态；同时重新打开机场X的 [交互式预算决策地图](/decision-map/) 与 [机场推荐核心总榜](/choose/)，核对当前各品牌的折前月付价格、标称流量与优惠码是否有更新，确保自己的每一笔月付预算始终花在刀刃上。
`;
      newContent = `${newContent}\n\n${topup.trim()}\n`;
    }

    const finalZh = countZh(newContent);
    parsed.data.readingMinutes = Math.max(12, Math.round(finalZh / 360));
    parsed.data.updatedAt = "2026-11-28";

    const out = matter.stringify(newContent, parsed.data);
    fs.writeFileSync(fullPath, out, "utf8");

    updatedCount++;
    minZh = Math.min(minZh, finalZh);
    maxZh = Math.max(maxZh, finalZh);
    sumZh += finalZh;
  }
}

console.log(
  `Expanded ${updatedCount} articles. Chinese char counts -> min: ${minZh}, avg: ${Math.round(sumZh / updatedCount)}, max: ${maxZh}.`
);
