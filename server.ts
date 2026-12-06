import express from "express";
import path from "path";
import cors from "cors";
import dotenv from "dotenv";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import {
  getActiveManualArticles,
  ManualArticle,
} from "./src/data/manual-articles";
import { getServerSideProps } from "./src/server/getServerSideProps";

dotenv.config();

const app = express();
const PORT = 3000;
const SITE_URL = "https://zip9.kr";
const BLOG_NAME = "이사·집관리 노트";
const BLOG_DESC =
  "이사와 자취, 집 안 크고 작은 수리를 겪으며 직접 정리해 둔 생활 메모입니다.";

app.use(cors());
app.use(express.json());

function getActivePostsList(): ManualArticle[] {
  const now = new Date();
  const kst = new Date(
    now.getTime() + (9 * 60 + now.getTimezoneOffset()) * 60000
  );
  const todayStr = kst.toISOString().split("T")[0];
  const timeStr = `${String(kst.getHours()).padStart(2, "0")}:${String(
    kst.getMinutes()
  ).padStart(2, "0")}`;
  return getActiveManualArticles(todayStr, timeStr);
}

function xmlEscape(str: string): string {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

// Redirect www -> apex domain
app.use((req, res, next) => {
  const host = req.headers.host || "";
  if (host === "www.zip9.kr") {
    return res.redirect(301, `${SITE_URL}${req.originalUrl}`);
  }
  next();
});

// AdSense ads.txt
app.get("/ads.txt", (_req, res) => {
  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  return res.send(
    "google.com, pub-9552509372228899, DIRECT, f08c47fec0942fa0\n"
  );
});

// Clean robots.txt
app.get("/robots.txt", (_req, res) => {
  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  return res.send(
    `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${SITE_URL}/sitemap.xml\n`
  );
});

// Dynamic sitemap.xml from active manual articles ONLY
app.get("/sitemap.xml", (_req, res) => {
  const activePosts = getActivePostsList();
  const todayStr = activePosts[0]?.publishedAt || new Date().toISOString().split("T")[0];

  let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
  xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;
  xml += `  <url>\n    <loc>${SITE_URL}/</loc>\n    <lastmod>${todayStr}</lastmod>\n    <priority>1.0</priority>\n  </url>\n`;
  xml += `  <url>\n    <loc>${SITE_URL}/category/moving</loc>\n    <lastmod>${todayStr}</lastmod>\n    <priority>0.8</priority>\n  </url>\n`;
  xml += `  <url>\n    <loc>${SITE_URL}/category/homecare</loc>\n    <lastmod>${todayStr}</lastmod>\n    <priority>0.8</priority>\n  </url>\n`;

  for (const page of ["about", "contact", "privacy"]) {
    xml += `  <url>\n    <loc>${SITE_URL}/${page}</loc>\n    <lastmod>${todayStr}</lastmod>\n    <priority>0.5</priority>\n  </url>\n`;
  }

  for (const post of activePosts) {
    xml += `  <url>\n    <loc>${SITE_URL}/post/${encodeURIComponent(post.slug)}</loc>\n    <lastmod>${post.publishedAt || todayStr}</lastmod>\n    <priority>0.9</priority>\n  </url>\n`;
  }

  xml += `</urlset>\n`;
  res.setHeader("Content-Type", "application/xml; charset=utf-8");
  return res.send(xml);
});

// Dynamic RSS 2.0 feed from active manual articles ONLY
app.get("/rss.xml", (_req, res) => {
  const activePosts = getActivePostsList();
  const nowUtc = new Date().toUTCString();

  let rss = `<?xml version="1.0" encoding="UTF-8"?>\n`;
  rss += `<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">\n`;
  rss += `  <channel>\n`;
  rss += `    <title>${xmlEscape(BLOG_NAME)}</title>\n`;
  rss += `    <link>${SITE_URL}/</link>\n`;
  rss += `    <description>${xmlEscape(BLOG_DESC)}</description>\n`;
  rss += `    <language>ko-KR</language>\n`;
  rss += `    <lastBuildDate>${nowUtc}</lastBuildDate>\n`;
  rss += `    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />\n`;

  for (const post of activePosts.slice(0, 30)) {
    const link = `${SITE_URL}/post/${encodeURIComponent(post.slug)}`;
    const pubDate = new Date(`${post.publishedAt}T09:00:00+09:00`).toUTCString();
    rss += `    <item>\n`;
    rss += `      <title>${xmlEscape(post.title)}</title>\n`;
    rss += `      <link>${link}</link>\n`;
    rss += `      <guid isPermaLink="true">${link}</guid>\n`;
    rss += `      <description>${xmlEscape(post.summary[0] || "")}</description>\n`;
    rss += `      <category>${xmlEscape(post.category)}</category>\n`;
    rss += `      <pubDate>${pubDate}</pubDate>\n`;
    rss += `    </item>\n`;
  }

  rss += `  </channel>\n</rss>\n`;
  res.setHeader("Content-Type", "application/xml; charset=utf-8");
  return res.send(rss);
});

app.get("/api/health", (_req, res) => {
  const activePosts = getActivePostsList();
  res.json({
    status: "ok",
    postCount: activePosts.length,
  });
});

app.get("/api/posts", (_req, res) => {
  const posts = getActivePostsList();
  res.json({
    posts,
    totalCount: posts.length,
  });
});

function htmlEscape(s: string): string {
  return String(s || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function injectMeta(
  html: string,
  title: string,
  description: string,
  canonical: string,
  ogType: string,
  robots = "index, follow",
  ogImage?: string
): string {
  let out = html;
  out = out.replace(
    /<title>[\s\S]*?<\/title>/i,
    `<title>${htmlEscape(title)}</title>`
  );
  out = out.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${htmlEscape(description)}" />`
  );
  out = out.replace(
    /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="robots" content="${htmlEscape(robots)}" />`
  );
  out = out.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${htmlEscape(canonical)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${htmlEscape(title)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${htmlEscape(description)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${htmlEscape(canonical)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:type" content="${htmlEscape(ogType)}" />`
  );
  if (ogImage) {
    out = out.replace(
      "</head>",
      `  <meta property="og:image" content="${htmlEscape(ogImage)}" />\n</head>`
    );
  }
  return out;
}

async function startServer() {
  let viteInstance: any = null;

  const getBaseUrl = (req: express.Request): string => {
    const host = req.headers.host || "";
    if (host.includes("zip9.kr")) return SITE_URL;
    const protocol =
      req.secure || req.headers["x-forwarded-proto"] === "https"
        ? "https"
        : "http";
    return `${protocol}://${host}`;
  };

  const handleHtmlServing = async (
    req: express.Request,
    res: express.Response
  ) => {
    try {
      const isProd = process.env.NODE_ENV === "production";
      const indexHtmlPath = isProd
        ? path.join(process.cwd(), "dist", "index.html")
        : path.join(process.cwd(), "index.html");

      if (!fs.existsSync(indexHtmlPath)) {
        return res.status(404).send("index.html not found");
      }

      let html = fs.readFileSync(indexHtmlPath, "utf-8");
      if (!isProd && viteInstance) {
        html = await viteInstance.transformIndexHtml(req.originalUrl, html);
      }

      const baseUrl = getBaseUrl(req);
      const activePosts = getActivePostsList();
      const ssrProps = getServerSideProps(
        req.path,
        req.query,
        activePosts,
        baseUrl
      );

      // Canonicalize /post/:id -> /post/:slug cleanly
      if (ssrProps.pageType === "post" && ssrProps.article) {
        const currentSlug = decodeURIComponent(
          req.path.replace(/^\/post\//, "").replace(/\/$/, "")
        );
        if (currentSlug && currentSlug !== ssrProps.article.slug) {
          return res.redirect(
            301,
            `/post/${encodeURIComponent(ssrProps.article.slug)}`
          );
        }
      }

      html = injectMeta(
        html,
        ssrProps.meta.title,
        ssrProps.meta.description,
        ssrProps.meta.canonical,
        ssrProps.meta.ogType,
        ssrProps.meta.robots,
        ssrProps.meta.ogImage
      );

      if (ssrProps.jsonLd) {
        const ld = `<script type="application/ld+json">${JSON.stringify(ssrProps.jsonLd)}</script>`;
        html = html.replace("</head>", `  ${ld}\n</head>`);
      }

      const initTag = `<script id="__INITIAL_DATA__" type="application/json">${JSON.stringify({
        pageType: ssrProps.pageType,
        article: ssrProps.article,
        category: ssrProps.category,
        subpage: ssrProps.subpage,
        initialArticles: ssrProps.initialArticles,
        initialState: ssrProps.initialState,
      }).replace(/</g, "\\u003c")}</script>`;
      html = html.replace("</head>", `  ${initTag}\n</head>`);

      if (html.includes('<div id="root"></div>')) {
        html = html.replace(
          '<div id="root"></div>',
          `<div id="root">${ssrProps.htmlBody}</div>`
        );
      }

      res.setHeader("Content-Type", "text/html; charset=utf-8");
      if (ssrProps.statusCode === 410 || ssrProps.statusCode === 404) {
        res.setHeader("X-Robots-Tag", "noindex, nofollow");
      }
      return res.status(ssrProps.statusCode || 200).send(html);
    } catch (err) {
      console.error("HTML rendering error:", err);
      return res.status(500).send("Internal Server Error");
    }
  };

  if (process.env.NODE_ENV !== "production") {
    viteInstance = await createViteServer({
      server: { middlewareMode: true },
      appType: "custom",
    });

    app.get("/", handleHtmlServing);
    app.get("/post/:slug", handleHtmlServing);
    app.get("/category/:category", handleHtmlServing);
    app.get("/about", handleHtmlServing);
    app.get("/contact", handleHtmlServing);
    app.get("/privacy", handleHtmlServing);

    app.use(viteInstance.middlewares);
    app.get("*", handleHtmlServing);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath, { index: false }));

    app.get("/", handleHtmlServing);
    app.get("/post/:slug", handleHtmlServing);
    app.get("/category/:category", handleHtmlServing);
    app.get("/about", handleHtmlServing);
    app.get("/contact", handleHtmlServing);
    app.get("/privacy", handleHtmlServing);
    app.get("*", handleHtmlServing);
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[zip9] Personal blog server running on http://localhost:${PORT}`);
  });
}

startServer();
