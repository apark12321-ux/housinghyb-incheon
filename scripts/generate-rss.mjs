import { writeFileSync, existsSync, mkdirSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, resolve } from "path";
import { getActiveManualArticles } from "../src/data/manual-articles.ts";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");
const DIST = resolve(ROOT, "dist");
const PUBLIC = resolve(ROOT, "public");
const SITE_URL = "https://zip9.kr";
const BLOG_NAME = "이사·집관리 노트";
const BLOG_DESC = "이사와 자취, 집 안 크고 작은 수리를 겪으며 직접 정리해 둔 생활 메모입니다.";

function xmlEscape(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function buildRss(articles) {
  const latest = articles.slice(0, 30);
  const lastBuildDate = new Date().toUTCString();
  const items = latest
    .map((a) => {
      const link = `${SITE_URL}/post/${encodeURIComponent(a.slug)}`;
      const pubDate = new Date(`${a.publishedAt}T09:00:00+09:00`).toUTCString();
      return `    <item>
      <title>${xmlEscape(a.title)}</title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <description>${xmlEscape(a.summary[0] || "")}</description>
      <category>${xmlEscape(a.category)}</category>
      <pubDate>${pubDate}</pubDate>
    </item>`;
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${xmlEscape(BLOG_NAME)}</title>
    <link>${SITE_URL}/</link>
    <description>${xmlEscape(BLOG_DESC)}</description>
    <language>ko-KR</language>
    <lastBuildDate>${lastBuildDate}</lastBuildDate>
    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;
}

if (!existsSync(DIST)) mkdirSync(DIST, { recursive: true });
if (!existsSync(PUBLIC)) mkdirSync(PUBLIC, { recursive: true });

const articles = getActiveManualArticles();
const rss = buildRss(articles);
writeFileSync(resolve(DIST, "rss.xml"), rss, "utf8");
writeFileSync(resolve(PUBLIC, "rss.xml"), rss, "utf8");
console.log(`[rss] generated for ${Math.min(articles.length, 30)} posts -> dist/ & public/`);
