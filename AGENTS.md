# AGENTS.md — 机场X (JICHANGX) AI 协作与维护规范

1. **单一数据源**：全部六个品牌（光年梯、极连云、快狸、速界、边缘节点、可信云）的折前月付价格、月流量、优惠码及推广链接统一维护在 `app/data/brands.ts`（Zod 校验），严禁在页面中硬编码。
2. **固定综合推荐顺位**：`1. 光年梯 -> 2. 极连云 -> 3. 快狸 -> 4. 速界 -> 5. 边缘节点 -> 6. 可信云`。商业顺位必须与独立性能测试区分，绝不编造测速数据。
3. **可信云双斜杠保留**：`https://everett7623.kosingaff.com//#/?code=4PQnpXx6` 中的双斜杠必须原样保留。
4. **静态预渲染要求**：`react-router.config.ts` 保持 `ssr: false` 并在 `prerender()` 中枚举全部正式公开路由，确保核心正文、价格、优惠码与 JSON-LD 直接存在于初始 HTML 中。
5. **发布前校验与自动推送**：任何修改后必须依次通过 `npm run check`、`npm run build`、`npm run validate` 与 `npm run seo:audit`，然后自动提交并推送到 `origin main`（`https://github.com/rayluna147-cmd/jichangx.net.git`），无需等待用户手动推送。本仓库已配置 `.git/hooks/post-commit` 自动推送钩子。
6. **长文篇幅标准**：全站关键词文章及后续每周定时推送的新文章，有效中文正文统一控制在 **5000 字左右**（4800–5500 中文字符），内容围绕真实参数数学、场景测算、排障方法、购买前核验清单与透明风险披露展开，禁止编造测速数据。
