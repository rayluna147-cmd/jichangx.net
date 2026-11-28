import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";
import { z } from "zod";

export const ContentCategorySchema = z.enum([
  "reports",
  "choose",
  "research",
  "versus",
  "manual",
  "knowledge",
  "journal",
]);

export type ContentCategory = z.infer<typeof ContentCategorySchema>;

export const ArticleFrontmatterSchema = z.object({
  title: z.string(),
  slug: z.string(),
  category: ContentCategorySchema,
  description: z.string(),
  keyword: z.string(),
  parentUrl: z.string().default("/"),
  publishedAt: z.string(),
  updatedAt: z.string(),
  author: z.string().default("机场X编辑部"),
  readingMinutes: z.number().default(6),
  relatedBrands: z.array(z.string()).default([]),
  faqs: z
    .array(
      z.object({
        q: z.string(),
        a: z.string(),
      })
    )
    .default([]),
  draft: z.boolean().default(false),
});

export type ArticleFrontmatter = z.infer<typeof ArticleFrontmatterSchema>;

export interface Article extends ArticleFrontmatter {
  url: string;
  bodyMarkdown: string;
  bodyHtml: string;
  charCount: number;
  headings: Array<{ id: string; text: string; level: number }>;
}

const CONTENT_ROOT = path.resolve(process.cwd(), "app/content");

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\u4e00-\u9fa5a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function renderMarkdownWithToc(md: string) {
  const headings: Array<{ id: string; text: string; level: number }> = [];
  const renderer = new marked.Renderer();

  renderer.heading = ({ tokens, depth }) => {
    const text = tokens.map((t) => ("text" in t ? t.text : t.raw)).join("");
    const id = slugifyHeading(text) || `sec-${headings.length + 1}`;
    if (depth === 2 || depth === 3) {
      headings.push({ id, text, level: depth });
    }
    return `<h${depth} id="${id}">${text}</h${depth}>\n`;
  };

  const bodyHtml = marked.parse(md, { renderer, gfm: true, breaks: false }) as string;
  return { bodyHtml, headings };
}

export function getArticlesByCategory(category: ContentCategory): Article[] {
  const dir = path.join(CONTENT_ROOT, category);
  if (!fs.existsSync(dir)) return [];

  const files = fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md") && !f.startsWith("_"))
    .sort();

  const articles: Article[] = [];
  for (const file of files) {
    const raw = fs.readFileSync(path.join(dir, file), "utf8");
    const parsed = matter(raw);
    const fm = ArticleFrontmatterSchema.parse({
      ...parsed.data,
      category,
      slug: parsed.data.slug ?? file.replace(/\.md$/, ""),
    });
    if (fm.draft) continue;

    const { bodyHtml, headings } = renderMarkdownWithToc(parsed.content);
    const chineseChars = (parsed.content.match(/[\u4e00-\u9fa5]/g) || []).length;
    const url = `/${category}/${fm.slug}/`;

    articles.push({
      ...fm,
      url,
      bodyMarkdown: parsed.content,
      bodyHtml,
      charCount: chineseChars,
      headings,
    });
  }
  return articles;
}

export function getArticle(
  category: ContentCategory,
  slug: string
): Article | undefined {
  return getArticlesByCategory(category).find((a) => a.slug === slug);
}

export function getAllArticles(): Article[] {
  const cats: ContentCategory[] = [
    "reports",
    "choose",
    "research",
    "versus",
    "manual",
    "knowledge",
    "journal",
  ];
  return cats.flatMap((c) => getArticlesByCategory(c));
}
