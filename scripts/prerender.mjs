/**
 * 빌드 후 dist/ 정적 페이지 생성 (단일 소스 manual-articles.ts + getServerSideProps.ts 사용)
 */
import { readFileSync, writeFileSync, existsSync, mkdirSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, resolve, join } from "path";
import { getActiveManualArticles } from "../src/data/manual-articles.ts";
import { getServerSideProps } from "../src/server/getServerSideProps.ts";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");
const DIST = resolve(ROOT, "dist");
const SITE_URL = "https://zip9.kr";

function htmlEscape(s) {
  return String(s || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function writeFile(p, content) {
  const dir = dirname(p);
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
  writeFileSync(p, content, "utf8");
}

function renderWithTemplate(template, ssrProps) {
  let html = template;
  html = html.replace(
    /<title>[\s\S]*?<\/title>/i,
    `<title>${htmlEscape(ssrProps.meta.title)}</title>`
  );
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${htmlEscape(ssrProps.meta.description)}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${htmlEscape(ssrProps.meta.canonical)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${htmlEscape(ssrProps.meta.title)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${htmlEscape(ssrProps.meta.description)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${htmlEscape(ssrProps.meta.canonical)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:type" content="${htmlEscape(ssrProps.meta.ogType)}" />`
  );

  if (ssrProps.meta.ogImage) {
    html = html.replace(
      "</head>",
      `  <meta property="og:image" content="${htmlEscape(ssrProps.meta.ogImage)}" />\n</head>`
    );
  }

  if (ssrProps.jsonLd) {
    html = html.replace(
      "</head>",
      `  <script type="application/ld+json">${JSON.stringify(ssrProps.jsonLd)}</script>\n</head>`
    );
  }

  const initPayload = JSON.stringify({
    pageType: ssrProps.pageType,
    article: ssrProps.article,
    category: ssrProps.category,
    subpage: ssrProps.subpage,
    initialArticles: ssrProps.initialArticles,
    initialState: ssrProps.initialState,
  }).replace(/</g, "\\u003c");

  html = html.replace(
    "</head>",
    `  <script id="__INITIAL_DATA__" type="application/json">${initPayload}</script>\n</head>`
  );

  html = html.replace(
    /<div id="root"><\/div>/,
    `<div id="root">${ssrProps.htmlBody}</div>`
  );

  return html;
}

function main() {
  const indexPath = join(DIST, "index.html");
  if (!existsSync(indexPath)) {
    console.error("[prerender] dist/index.html not found.");
    process.exit(1);
  }

  const template = readFileSync(indexPath, "utf8");
  const articles = getActiveManualArticles();
  let count = 0;

  // 1) Home
  const homeProps = getServerSideProps("/", {}, articles, SITE_URL);
  writeFile(indexPath, renderWithTemplate(template, homeProps));
  count++;

  // 2) Categories
  for (const slug of ["moving", "homecare"]) {
    const props = getServerSideProps(`/category/${slug}`, {}, articles, SITE_URL);
    writeFile(join(DIST, "category", slug, "index.html"), renderWithTemplate(template, props));
    count++;
  }

  // 3) Static pages
  for (const page of ["about", "contact", "privacy"]) {
    const props = getServerSideProps(`/${page}`, {}, articles, SITE_URL);
    writeFile(join(DIST, page, "index.html"), renderWithTemplate(template, props));
    count++;
  }

  // 4) Articles
  for (const art of articles) {
    const props = getServerSideProps(`/post/${art.slug}`, {}, articles, SITE_URL);
    writeFile(join(DIST, "post", art.slug, "index.html"), renderWithTemplate(template, props));
    count++;
  }

  // Copy ads.txt
  const adsSrc = join(ROOT, "public", "ads.txt");
  if (existsSync(adsSrc)) {
    writeFile(join(DIST, "ads.txt"), readFileSync(adsSrc, "utf8"));
  }

  console.log(`[prerender] generated ${count} clean personal blog HTML pages (${articles.length} articles).`);
}

main();
