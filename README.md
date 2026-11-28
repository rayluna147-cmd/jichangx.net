# 机场X (JICHANGX) — X-FOLD

- **正式域名**：`https://jichangx.net/`
- **视觉主题**：`X-FOLD`（交叉折面解构主义动态数字空间）
- **技术栈**：React Router v7 Framework Mode（`ssr: false` + 全路由静态预渲染）+ Vite + React 19 + TypeScript + React Bits + CSS Modules/原创CSS + Markdown + Zod + Pagefind
- **构建输出目录**：`build/client/`

## 常用命令

```bash
npm run dev        # 启动开发服务器
npm run check      # React Router typegen + TypeScript 类型检查
npm run build      # 全路由静态预渲染 + Sitemap/Robots/RSS/404 + Pagefind 中文索引
npm run preview    # 启动本地静态预览服务器 (http://127.0.0.1:4173/)
npm run validate   # 全站 HTML、六品牌白名单、优惠码、推广链接与旧域名零残留校验
npm run seo:audit  # Sitemap、Canonical 与 JSON-LD 自动化审计
npm run indexnow   # IndexNow 差异化提交（默认 dry-run，上线后加 --live）
```

Windows 用户可直接双击根目录 `打开网站预览.bat` 一键启动本地预览并打开浏览器。

## 永久交接文档

完整交接文档位于根目录 `AGENTS.md` 及 `docs/` 目录。
