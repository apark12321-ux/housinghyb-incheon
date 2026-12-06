import { writeFileSync, existsSync, mkdirSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, resolve } from "path";
import { getActiveManualArticles } from "../src/data/manual-articles.ts";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");
const DIST = resolve(ROOT, "dist");
const PUBLIC = resolve(ROOT, "public");
const SITE_URL = "https://zip9.kr";

function xmlEscape(s) {
  return String(s || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function buildSitemap(articles) {
  const latestDate = articles[0]?.publishedAt || new Date().toISOString().slice(0, 10);
  const urls = [
    { loc: `${SITE_URL}/`, lastmod: latestDate, priority: "1.0" },
    { loc: `${SITE_URL}/category/moving`, lastmod: latestDate, priority: "0.8" },
    { loc: `${SITE_URL}/category/homecare`, lastmod: latestDate, priority: "0.8" },
    { loc: `${SITE_URL}/about`, lastmod: latestDate, priority: "0.5" },
    { loc: `${SITE_URL}/contact`, lastmod: latestDate, priority: "0.5" },
    { loc: `${SITE_URL}/privacy`, lastmod: latestDate, priority: "0.5" },
  ];

  for (const a of articles) {
    urls.push({
      loc: `${SITE_URL}/post/${encodeURIComponent(a.slug)}`,
      lastmod: a.publishedAt || latestDate,
      priority: "0.9",
    });
  }

  const body = urls
    .map(
      (u) =>
        `  <url>\n    <loc>${xmlEscape(u.loc)}</loc>\n    <lastmod>${u.lastmod}</lastmod>\n    <priority>${u.priority}</priority>\n  </url>`
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;
}

function buildRobots() {
  return `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${SITE_URL}/sitemap.xml\n`;
}

function main() {
  if (!existsSync(DIST)) mkdirSync(DIST, { recursive: true });
  if (!existsSync(PUBLIC)) mkdirSync(PUBLIC, { recursive: true });

  const articles = getActiveManualArticles();
  const sitemapXml = buildSitemap(articles);
  const robotsTxt = buildRobots();

  writeFileSync(resolve(DIST, "sitemap.xml"), sitemapXml, "utf8");
  writeFileSync(resolve(DIST, "robots.txt"), robotsTxt, "utf8");
  writeFileSync(resolve(PUBLIC, "sitemap.xml"), sitemapXml, "utf8");
  writeFileSync(resolve(PUBLIC, "robots.txt"), robotsTxt, "utf8");

  console.log(`[sitemap] generated for ${articles.length} posts -> dist/ & public/`);
}

main();
