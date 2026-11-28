# 技术架构说明 (ARCHITECTURE)

- **框架**：React Router v7 Framework Mode（`react-router.config.ts` 设置 `ssr: false` + `prerender()` 动态枚举全部 107 条公开路由）
- **构建输出**：`build/client/`（纯静态 HTML + 资源，无需运行时 Node.js 服务器）
- **数据层**：`app/data/brands.ts`（Zod 强校验单一数据源）+ `app/content/*/*.md`（Markdown + gray-matter + marked）
- **搜索层**：Pagefind v1.6.0（构建后对 `build/client/` 生成中文离线索引，共索引 108 页、7,795 词）
- **商业跳转**：`functions/go/[slug].ts`（可选 Cloudflare Pages Function，严格 6 品牌白名单 302 跳转，无开放重定向）
