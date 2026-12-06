import {
  ManualArticle,
  BLOG_CATEGORIES,
  getActiveManualArticles,
} from "../data/manual-articles";
import {
  getArticleMedia,
  enhanceArticleContentWithImages,
} from "../data/article-media";

export interface ServerSideMeta {
  title: string;
  description: string;
  canonical: string;
  ogType: string;
  ogImage?: string;
  robots?: string;
}

export interface ServerSideProps {
  pageType: "home" | "post" | "category" | "subpage" | "404" | "410";
  statusCode?: number;
  article: ManualArticle | null;
  category: string | null;
  subpage: string | null;
  meta: ServerSideMeta;
  jsonLd: Record<string, unknown> | null;
  htmlBody: string;
  initialArticles: ManualArticle[];
  initialState: {
    selectedCategory: string;
    activeArticleSlug: string | null;
    activeLegalTab: string | null;
  };
}

const SITE_URL = "https://zip9.kr";
const BLOG_NAME = "이사·집관리 노트";
const BLOG_TITLE = "이사·집관리 노트 — 이사와 집 안 생활 기록";
const BLOG_DESC =
  "이사와 자취, 집 안 크고 작은 수리를 겪으며 직접 정리해 둔 생활 메모입니다.";
const CONTACT_EMAIL = "apark12321@gmail.com";

function htmlEscape(s: unknown): string {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatDate(dateStr: string): string {
  return (dateStr || "").replace(/-/g, ".");
}

function categoryToSlug(category: string): string {
  if (category === "이사 기록") return "moving";
  if (category === "집 관리 메모") return "homecare";
  return "all";
}

function renderShell(innerMainHtml: string): string {
  return `
    <div class="min-h-screen flex flex-col bg-[#fafaf8] text-stone-900">
      <header class="border-b border-stone-200 bg-[#fafaf8]">
        <div class="max-w-4xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
          <a href="/" class="font-serif text-lg font-bold tracking-tight text-stone-900 whitespace-nowrap shrink-0">${BLOG_NAME}</a>
          <nav aria-label="주 메뉴" class="hidden sm:flex items-center gap-6 text-sm text-stone-600">
            <a href="/" class="whitespace-nowrap shrink-0">전체 글</a>
            <a href="/category/moving" class="whitespace-nowrap shrink-0">이사 기록</a>
            <a href="/category/homecare" class="whitespace-nowrap shrink-0">집 관리 메모</a>
            <a href="/about" class="whitespace-nowrap shrink-0">소개</a>
          </nav>
        </div>
      </header>
      <main class="flex-1 w-full max-w-4xl mx-auto px-5 sm:px-8 py-10 sm:py-14">
        ${innerMainHtml}
      </main>
      <footer class="border-t border-stone-200 bg-[#fafaf8] mt-12">
        <div class="max-w-4xl mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-stone-500">
          <div class="space-y-1">
            <p class="text-stone-700 font-medium">© 2026 ${BLOG_NAME} (zip9.kr)</p>
            <p>이사와 집 안 생활을 정리하는 개인 기록장</p>
          </div>
          <nav aria-label="하단 메뉴" class="flex items-center gap-5">
            <a href="/about">소개</a>
            <a href="/contact">문의</a>
            <a href="/privacy">개인정보처리방침</a>
          </nav>
        </div>
      </footer>
    </div>
  `;
}

export function getServerSideProps(
  urlPath: string,
  _query: Record<string, unknown> = {},
  customArticles?: ManualArticle[],
  overrideBaseUrl?: string
): ServerSideProps {
  const baseUrl = overrideBaseUrl || SITE_URL;
  const cleanPath = (urlPath || "/").split("?")[0].replace(/\/+$/, "") || "/";
  const activeArticles = customArticles || getActiveManualArticles();

  // 1. Removed legacy YMYL paths -> 410 Gone so search engines cleanly drop old URLs
  if (
    cleanPath === "/toolkit" ||
    cleanPath === "/announcement" ||
    cleanPath === "/terms" ||
    cleanPath === "/disclaimer"
  ) {
    return {
      pageType: "410",
      statusCode: 410,
      article: null,
      category: null,
      subpage: null,
      meta: {
        title: `삭제된 페이지 — ${BLOG_NAME}`,
        description: "더 이상 운영하지 않는 페이지입니다.",
        canonical: `${baseUrl}/`,
        ogType: "website",
        robots: "noindex, nofollow",
      },
      jsonLd: null,
      htmlBody: renderShell(
        `<div class="max-w-[680px] mx-auto py-12 space-y-4"><h1 class="font-serif text-2xl font-bold">페이지를 찾을 수 없습니다</h1><p class="text-sm text-stone-600">요청하신 페이지는 더 이상 제공되지 않습니다.</p><p><a href="/" class="text-sm text-[#2f5d50] underline">처음으로 돌아가기</a></p></div>`
      ),
      initialArticles: activeArticles,
      initialState: {
        selectedCategory: "전체",
        activeArticleSlug: null,
        activeLegalTab: null,
      },
    };
  }

  // 2. Article Detail (/post/:slug)
  if (cleanPath.startsWith("/post/")) {
    const rawSlug = decodeURIComponent(
      cleanPath.replace(/^\/post\//, "").replace(/\/$/, "")
    ).toLowerCase();
    const article =
      activeArticles.find(
        (a) => a.slug.toLowerCase() === rawSlug || a.id.toLowerCase() === rawSlug
      ) || null;

    if (!article) {
      return {
        pageType: "404",
        statusCode: 404,
        article: null,
        category: null,
        subpage: null,
        meta: {
          title: `글을 찾을 수 없습니다 — ${BLOG_NAME}`,
          description: "요청하신 글이 존재하지 않거나 삭제되었습니다.",
          canonical: `${baseUrl}/`,
          ogType: "website",
          robots: "noindex, nofollow",
        },
        jsonLd: null,
        htmlBody: renderShell(
          `<div class="max-w-[680px] mx-auto py-12 space-y-4"><h1 class="font-serif text-2xl font-bold">글을 찾을 수 없습니다</h1><p class="text-sm text-stone-600">주소가 변경되었거나 삭제된 글입니다.</p><p><a href="/" class="text-sm text-[#2f5d50] underline">전체 글 목록 보기</a></p></div>`
        ),
        initialArticles: activeArticles,
        initialState: {
          selectedCategory: "전체",
          activeArticleSlug: null,
          activeLegalTab: null,
        },
      };
    }

    const pageUrl = `${baseUrl}/post/${encodeURIComponent(article.slug)}`;
    const idx = activeArticles.findIndex((a) => a.slug === article.slug);
    const nextArt = idx > 0 ? activeArticles[idx - 1] : null;
    const prevArt =
      idx >= 0 && idx < activeArticles.length - 1
        ? activeArticles[idx + 1]
        : null;

    const summaryHtml = article.summary
      .map((line) => `<li>${htmlEscape(line)}</li>`)
      .join("");

    const faqHtml = article.faq
      .map(
        (f) => `
        <div class="space-y-1.5">
          <dt class="text-[0.98rem] font-semibold text-stone-900">Q. ${htmlEscape(f.q)}</dt>
          <dd class="text-[0.95rem] text-stone-600 leading-[1.8]">${htmlEscape(f.a)}</dd>
        </div>`
      )
      .join("");

    const media = getArticleMedia(article.id);
    const enhancedHtml = enhanceArticleContentWithImages(
      article.id,
      article.content
    );
    const heroPhotoHtml = media?.heroPhoto
      ? `<figure class="mb-8"><img src="${htmlEscape(media.heroPhoto.src)}" alt="${htmlEscape(media.heroPhoto.alt)}" width="800" height="450" loading="eager" referrerpolicy="no-referrer" class="block w-full h-auto rounded-lg border border-stone-200 bg-[#f7f6f2] object-cover" /><figcaption class="mt-2.5 text-xs text-stone-500 text-center leading-relaxed">${htmlEscape(media.heroPhoto.caption)}</figcaption></figure>`
      : "";

    const mainHtml = `
      <article class="max-w-[720px] mx-auto">
        <header class="mb-8 pb-6 border-b border-stone-200">
          <div class="flex items-center gap-2 text-xs text-stone-500 mb-4">
            <a href="/">전체 글</a>
            <span>/</span>
            <a href="/category/${categoryToSlug(article.category)}">${htmlEscape(article.category)}</a>
          </div>
          <h1 class="font-serif text-2xl sm:text-[1.875rem] font-bold text-stone-900 leading-[1.4] mb-4">${htmlEscape(article.title)}</h1>
          <div class="flex items-center gap-2 text-xs text-stone-500">
            <time datetime="${article.publishedAt}">${formatDate(article.publishedAt)}</time>
            <span>·</span>
            <span>${htmlEscape(article.category)}</span>
            <span>·</span>
            <span>읽는 시간 ${htmlEscape(article.readTime)}</span>
          </div>
        </header>
        ${heroPhotoHtml}
        <section aria-label="글 요약" class="mb-10 p-5 sm:p-6 bg-[#f5f5f2] border border-stone-200 rounded-md">
          <p class="text-xs font-semibold text-stone-700 mb-3">미리 보기</p>
          <ul class="space-y-2 text-sm text-stone-700 leading-relaxed list-disc pl-4">${summaryHtml}</ul>
        </section>
        <div class="post-prose">${enhancedHtml}</div>
        ${
          faqHtml
            ? `<section aria-label="자주 헷갈리는 부분" class="mt-14 pt-8 border-t border-stone-200"><h2 class="font-serif text-xl font-bold text-stone-900 mb-6">자주 헷갈리는 부분</h2><dl class="space-y-6">${faqHtml}</dl></section>`
            : ""
        }
        <nav aria-label="이전 글과 다음 글" class="mt-14 pt-8 border-t border-stone-200 grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>${prevArt ? `<a href="/post/${encodeURIComponent(prevArt.slug)}"><span class="text-xs text-stone-500">이전 글</span><p class="text-sm font-medium text-stone-800">${htmlEscape(prevArt.title)}</p></a>` : ""}</div>
          <div class="sm:text-right">${nextArt ? `<a href="/post/${encodeURIComponent(nextArt.slug)}"><span class="text-xs text-stone-500">다음 글</span><p class="text-sm font-medium text-stone-800">${htmlEscape(nextArt.title)}</p></a>` : ""}</div>
        </nav>
      </article>
    `;

    const ogImageUrl = media ? `${baseUrl}${media.thumbnail.src}` : undefined;

    return {
      pageType: "post",
      statusCode: 200,
      article,
      category: article.category,
      subpage: null,
      meta: {
        title: `${article.title} — ${BLOG_NAME}`,
        description: (article.summary[0] || BLOG_DESC).slice(0, 155),
        canonical: pageUrl,
        ogType: "article",
        ogImage: ogImageUrl,
      },
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: article.title,
        description: article.summary[0] || "",
        ...(ogImageUrl ? { image: ogImageUrl } : {}),
        datePublished: article.publishedAt,
        dateModified: article.date,
        inLanguage: "ko-KR",
        author: {
          "@type": "Person",
          name: article.author || "박지훈",
        },
        mainEntityOfPage: pageUrl,
      },
      htmlBody: renderShell(mainHtml),
      initialArticles: activeArticles,
      initialState: {
        selectedCategory: article.category,
        activeArticleSlug: article.slug,
        activeLegalTab: null,
      },
    };
  }

  // 3. Category Pages (/category/moving, /category/homecare)
  if (cleanPath.startsWith("/category/")) {
    const rawCat = decodeURIComponent(
      cleanPath.replace(/^\/category\//, "").replace(/\/$/, "")
    );
    let targetCategory: string | null = null;
    if (rawCat === "moving" || rawCat === "이사 기록") targetCategory = "이사 기록";
    else if (rawCat === "homecare" || rawCat === "집 관리 메모")
      targetCategory = "집 관리 메모";
    else if (rawCat === "manual" || rawCat === "all") targetCategory = "전체";

    if (!targetCategory) {
      return {
        pageType: "410",
        statusCode: 410,
        article: null,
        category: null,
        subpage: null,
        meta: {
          title: `삭제된 분류 — ${BLOG_NAME}`,
          description: "더 이상 운영하지 않는 분류입니다.",
          canonical: `${baseUrl}/`,
          ogType: "website",
          robots: "noindex, nofollow",
        },
        jsonLd: null,
        htmlBody: renderShell(
          `<div class="max-w-[680px] mx-auto py-12 space-y-4"><h1 class="font-serif text-2xl font-bold">분류를 찾을 수 없습니다</h1><p><a href="/" class="text-sm text-[#2f5d50] underline">전체 글 보기</a></p></div>`
        ),
        initialArticles: activeArticles,
        initialState: {
          selectedCategory: "전체",
          activeArticleSlug: null,
          activeLegalTab: null,
        },
      };
    }

    const filtered =
      targetCategory === "전체"
        ? activeArticles
        : activeArticles.filter((a) => a.category === targetCategory);
    const catSlug =
      targetCategory === "전체" ? "" : `/category/${categoryToSlug(targetCategory)}`;
    const pageUrl = `${baseUrl}${catSlug || "/"}`;
    const listHtml = filtered
      .map((a) => {
        const m = getArticleMedia(a.id);
        const thumbHtml = m
          ? `<div class="w-28 h-20 sm:w-40 sm:h-[104px] rounded-md overflow-hidden border border-stone-200 bg-[#f7f6f2] shrink-0 mt-1"><img src="${htmlEscape(m.thumbnail.src)}" alt="${htmlEscape(m.thumbnail.alt)}" width="160" height="104" loading="lazy" referrerpolicy="no-referrer" class="w-full h-full object-cover" /></div>`
          : "";
        return `
        <li class="py-7">
          <a href="/post/${encodeURIComponent(a.slug)}" class="flex items-start justify-between gap-4 sm:gap-6">
            <div class="min-w-0 flex-1 space-y-2">
              <div class="text-xs text-stone-500"><time datetime="${a.publishedAt}">${formatDate(a.publishedAt)}</time> · ${htmlEscape(a.category)} · ${htmlEscape(a.readTime)}</div>
              <h2 class="font-serif text-lg sm:text-[1.22rem] font-bold text-stone-900">${htmlEscape(a.title)}</h2>
              <p class="text-sm text-stone-600 leading-relaxed">${htmlEscape(a.summary[0])}</p>
            </div>
            ${thumbHtml}
          </a>
        </li>`;
      })
      .join("");

    return {
      pageType: "category",
      statusCode: 200,
      article: null,
      category: targetCategory,
      subpage: null,
      meta: {
        title: `${targetCategory === "전체" ? BLOG_NAME : `${targetCategory} — ${BLOG_NAME}`}`,
        description: `${targetCategory} 관련 생활 기록을 모았습니다.`,
        canonical: pageUrl,
        ogType: "website",
      },
      jsonLd: null,
      htmlBody: renderShell(
        `<div class="max-w-[740px] mx-auto"><header class="pb-8 border-b border-stone-200"><h1 class="font-serif text-2xl sm:text-3xl font-bold text-stone-900 mb-2">${htmlEscape(targetCategory === "전체" ? BLOG_NAME : targetCategory)}</h1><p class="text-sm text-stone-600">${BLOG_DESC}</p></header><ul class="divide-y divide-stone-200">${listHtml}</ul></div>`
      ),
      initialArticles: activeArticles,
      initialState: {
        selectedCategory: targetCategory,
        activeArticleSlug: null,
        activeLegalTab: null,
      },
    };
  }

  // 4. Static Subpages (/about, /contact, /privacy)
  if (cleanPath === "/about") {
    const mainHtml = `
      <article class="max-w-[680px] mx-auto space-y-6">
        <h1 class="font-serif text-2xl sm:text-3xl font-bold text-stone-900 pb-6 border-b border-stone-200">소개</h1>
        <p class="text-[0.98rem] text-stone-700 leading-[1.88]">안녕하세요. ${BLOG_NAME}(zip9.kr)는 혼자 살며 여러 번 이사를 다니고, 낡은 집을 직접 관리하면서 알게 된 크고 작은 생활 정보를 차곡차곡 적어 두는 개인 블로그입니다.</p>
        <p class="text-[0.98rem] text-stone-700 leading-[1.88]">이사할 때마다 헷갈렸던 사다리차와 엘리베이터 선택, 공과금 정산, 대형 폐기물 버리는 순서부터 겨울철 결로·동파 예방, 욕실 실리콘 보수, 싱크대 배수구 관리처럼 살다 보면 한 번씩 꼭 찾아보게 되는 주제들을 정리하고 있습니다.</p>
        <p class="text-[0.98rem] text-stone-700 leading-[1.88]">전문 업체나 기관이 운영하는 사이트가 아니라 개인이 일상에서 직접 찾아보고 정리한 기록이므로, 모든 글은 참고용으로 편하게 읽어주시면 좋겠습니다. 연락처: ${CONTACT_EMAIL}</p>
      </article>
    `;
    return {
      pageType: "subpage",
      statusCode: 200,
      article: null,
      category: null,
      subpage: "about",
      meta: {
        title: `소개 — ${BLOG_NAME}`,
        description: `${BLOG_NAME} 개인 블로그 소개 페이지입니다.`,
        canonical: `${baseUrl}/about`,
        ogType: "website",
      },
      jsonLd: null,
      htmlBody: renderShell(mainHtml),
      initialArticles: activeArticles,
      initialState: {
        selectedCategory: "전체",
        activeArticleSlug: null,
        activeLegalTab: "about",
      },
    };
  }

  if (cleanPath === "/contact") {
    const mainHtml = `
      <article class="max-w-[680px] mx-auto space-y-6">
        <h1 class="font-serif text-2xl sm:text-3xl font-bold text-stone-900 pb-6 border-b border-stone-200">문의</h1>
        <p class="text-[0.98rem] text-stone-700 leading-[1.88]">블로그 글 내용 중 오타나 수정이 필요한 부분, 혹은 의견이 있다면 이메일(${CONTACT_EMAIL})로 연락해 주세요.</p>
      </article>
    `;
    return {
      pageType: "subpage",
      statusCode: 200,
      article: null,
      category: null,
      subpage: "contact",
      meta: {
        title: `문의 — ${BLOG_NAME}`,
        description: `${BLOG_NAME} 문의 안내입니다.`,
        canonical: `${baseUrl}/contact`,
        ogType: "website",
      },
      jsonLd: null,
      htmlBody: renderShell(mainHtml),
      initialArticles: activeArticles,
      initialState: {
        selectedCategory: "전체",
        activeArticleSlug: null,
        activeLegalTab: "contact",
      },
    };
  }

  if (cleanPath === "/privacy") {
    const mainHtml = `
      <article class="max-w-[680px] mx-auto space-y-6">
        <h1 class="font-serif text-2xl sm:text-3xl font-bold text-stone-900 pb-6 border-b border-stone-200">개인정보처리방침</h1>
        <p class="text-[0.95rem] text-stone-700 leading-[1.85]">${BLOG_NAME}(https://zip9.kr)는 별도의 회원가입 기능이 없는 개인 블로그이며 방문자의 개인정보를 직접 수집하지 않습니다.</p>
        <p class="text-[0.95rem] text-stone-700 leading-[1.85]">본 블로그는 Google AdSense 광고를 게재할 수 있으며, Google 등 제3자 광고 사업자는 쿠키를 사용하여 방문 기록 기반의 맞춤 광고를 표시할 수 있습니다. 사용자는 Google 광고 설정(https://adssettings.google.com/) 또는 브라우저 설정에서 쿠키 사용을 거부할 수 있습니다.</p>
        <p class="text-[0.95rem] text-stone-700 leading-[1.85]">문의 이메일: ${CONTACT_EMAIL}</p>
      </article>
    `;
    return {
      pageType: "subpage",
      statusCode: 200,
      article: null,
      category: null,
      subpage: "privacy",
      meta: {
        title: `개인정보처리방침 — ${BLOG_NAME}`,
        description: `${BLOG_NAME} 개인정보처리방침 및 쿠키 안내입니다.`,
        canonical: `${baseUrl}/privacy`,
        ogType: "website",
      },
      jsonLd: null,
      htmlBody: renderShell(mainHtml),
      initialArticles: activeArticles,
      initialState: {
        selectedCategory: "전체",
        activeArticleSlug: null,
        activeLegalTab: "privacy",
      },
    };
  }

  // 5. Home Page (/)
  const homeListHtml = activeArticles
    .slice(0, 10)
    .map((a) => {
      const m = getArticleMedia(a.id);
      const thumbHtml = m
        ? `<div class="w-28 h-20 sm:w-40 sm:h-[104px] rounded-md overflow-hidden border border-stone-200 bg-[#f7f6f2] shrink-0 mt-1"><img src="${htmlEscape(m.thumbnail.src)}" alt="${htmlEscape(m.thumbnail.alt)}" width="160" height="104" loading="lazy" referrerpolicy="no-referrer" class="w-full h-full object-cover" /></div>`
        : "";
      return `
      <li class="py-7">
        <a href="/post/${encodeURIComponent(a.slug)}" class="flex items-start justify-between gap-4 sm:gap-6">
          <div class="min-w-0 flex-1 space-y-2">
            <div class="text-xs text-stone-500"><time datetime="${a.publishedAt}">${formatDate(a.publishedAt)}</time> · ${htmlEscape(a.category)} · ${htmlEscape(a.readTime)}</div>
            <h2 class="font-serif text-lg sm:text-[1.22rem] font-bold text-stone-900">${htmlEscape(a.title)}</h2>
            <p class="text-sm text-stone-600 leading-relaxed">${htmlEscape(a.summary[0])}</p>
          </div>
          ${thumbHtml}
        </a>
      </li>`;
    })
    .join("");

  const categoryNavHtml = BLOG_CATEGORIES.map(
    (cat) =>
      `<a href="/category/${categoryToSlug(cat)}" class="text-stone-500 hover:text-stone-900">${htmlEscape(cat)}</a>`
  ).join(" · ");

  const homeMainHtml = `
    <div class="max-w-[740px] mx-auto">
      <header class="pb-8 border-b border-stone-200 space-y-2.5">
        <h1 class="font-serif text-2xl sm:text-3xl font-bold text-stone-900">${BLOG_NAME}</h1>
        <p class="text-sm text-stone-600">${BLOG_DESC}</p>
        <div class="pt-2 text-xs text-stone-500">분류: <a href="/" class="text-stone-900 font-semibold">전체</a> · ${categoryNavHtml}</div>
      </header>
      <ul class="divide-y divide-stone-200">${homeListHtml}</ul>
    </div>
  `;

  return {
    pageType: "home",
    statusCode: 200,
    article: null,
    category: "전체",
    subpage: null,
    meta: {
      title: BLOG_TITLE,
      description: BLOG_DESC,
      canonical: `${baseUrl}/`,
      ogType: "website",
    },
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "Blog",
      name: BLOG_NAME,
      url: baseUrl,
      description: BLOG_DESC,
      inLanguage: "ko-KR",
    },
    htmlBody: renderShell(homeMainHtml),
    initialArticles: activeArticles,
    initialState: {
      selectedCategory: "전체",
      activeArticleSlug: null,
      activeLegalTab: null,
    },
  };
}
