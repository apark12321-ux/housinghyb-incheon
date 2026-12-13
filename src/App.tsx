import React, { useState, useEffect, useMemo } from "react";
import { Search, X, ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react";
import {
  ManualArticle,
  BLOG_CATEGORIES,
  getActiveManualArticles,
} from "./data/manual-articles";
import {
  getArticleMedia,
  enhanceArticleContentWithImages,
} from "./data/article-media";

const POSTS_PER_PAGE = 10;
const BLOG_NAME = "이사·집관리 노트";
const BLOG_DESC =
  "이사와 자취, 집 안 크고 작은 수리를 겪으며 직접 정리해 둔 생활 메모입니다.";
const CONTACT_EMAIL = "apark12321@gmail.com";

type StaticPage = "about" | "contact" | "privacy" | null;

interface InitialServerData {
  pageType?: string;
  article?: ManualArticle | null;
  category?: string | null;
  subpage?: string | null;
  initialArticles?: ManualArticle[];
  initialState?: {
    selectedCategory?: string;
    activeArticleSlug?: string | null;
    activeLegalTab?: string | null;
  };
}

function getInitialServerData(): InitialServerData | null {
  if (typeof window !== "undefined") {
    const el = document.getElementById("__INITIAL_DATA__");
    if (el && el.textContent) {
      try {
        return JSON.parse(el.textContent);
      } catch {
        return null;
      }
    }
  }
  return null;
}

function formatDate(dateStr: string): string {
  return (dateStr || "").replace(/-/g, ".");
}

function resolveCategoryFromPath(pathname: string): string {
  if (!pathname.startsWith("/category/")) return "전체";
  const raw = decodeURIComponent(
    pathname.replace(/^\/category\//, "").replace(/\/$/, "")
  );
  if (raw === "moving" || raw === "이사 기록") return "이사 기록";
  if (raw === "homecare" || raw === "집 관리 메모") return "집 관리 메모";
  return "전체";
}

function categoryToSlug(category: string): string {
  if (category === "이사 기록") return "moving";
  if (category === "집 관리 메모") return "homecare";
  return "all";
}

function resolveStaticPage(pathname: string): StaticPage {
  if (pathname === "/about") return "about";
  if (pathname === "/contact") return "contact";
  if (pathname === "/privacy") return "privacy";
  return null;
}

function resolveArticleSlug(pathname: string): string | null {
  if (pathname.startsWith("/post/")) {
    return decodeURIComponent(
      pathname.replace(/^\/post\//, "").replace(/\/$/, "")
    );
  }
  return null;
}

export default function App() {
  const initialData = useMemo(() => getInitialServerData(), []);

  const [publishTick, setPublishTick] = useState(0);

  useEffect(() => {
    const refreshSchedule = () => setPublishTick((t) => t + 1);
    const intervalId = window.setInterval(refreshSchedule, 5 * 60 * 1000);
    const onVisibility = () => {
      if (document.visibilityState === "visible") {
        refreshSchedule();
      }
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      window.clearInterval(intervalId);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  const articles = useMemo<ManualArticle[]>(() => {
    const liveArticles = getActiveManualArticles();
    const serverArticles = initialData?.initialArticles || [];
    if (liveArticles.length >= serverArticles.length && liveArticles.length > 0) {
      return liveArticles;
    }
    return serverArticles.length > 0 ? serverArticles : liveArticles;
  }, [initialData, publishTick]);

  const [selectedCategory, setSelectedCategory] = useState<string>(() => {
    if (initialData?.initialState?.selectedCategory) {
      const cat = initialData.initialState.selectedCategory;
      if (cat === "이사 기록" || cat === "집 관리 메모") return cat;
    }
    if (typeof window !== "undefined") {
      return resolveCategoryFromPath(window.location.pathname);
    }
    return "전체";
  });

  const [activeSlug, setActiveSlug] = useState<string | null>(() => {
    if (initialData?.initialState?.activeArticleSlug) {
      return initialData.initialState.activeArticleSlug;
    }
    if (typeof window !== "undefined") {
      return resolveArticleSlug(window.location.pathname);
    }
    return null;
  });

  const [staticPage, setStaticPage] = useState<StaticPage>(() => {
    const tab = initialData?.initialState?.activeLegalTab;
    if (tab === "about" || tab === "contact" || tab === "privacy") return tab;
    if (typeof window !== "undefined") {
      return resolveStaticPage(window.location.pathname);
    }
    return null;
  });

  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const activeArticle = useMemo(() => {
    if (!activeSlug) return null;
    const lowered = activeSlug.toLowerCase();
    return (
      articles.find(
        (a) =>
          a.slug.toLowerCase() === lowered || a.id.toLowerCase() === lowered
      ) || null
    );
  }, [activeSlug, articles]);

  const activeMedia = useMemo(
    () => (activeArticle ? getArticleMedia(activeArticle.id) : null),
    [activeArticle]
  );

  const enhancedBodyHtml = useMemo(
    () =>
      activeArticle
        ? enhanceArticleContentWithImages(activeArticle.id, activeArticle.content)
        : "",
    [activeArticle]
  );

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return articles.filter((a) => {
      if (selectedCategory !== "전체" && a.category !== selectedCategory) {
        return false;
      }
      if (q) {
        const inTitle = a.title.toLowerCase().includes(q);
        const inSummary = a.summary.some((s) => s.toLowerCase().includes(q));
        if (!inTitle && !inSummary) return false;
      }
      return true;
    });
  }, [articles, selectedCategory, searchQuery]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredArticles.length / POSTS_PER_PAGE)
  );

  const paginatedArticles = useMemo(() => {
    const start = (currentPage - 1) * POSTS_PER_PAGE;
    return filteredArticles.slice(start, start + POSTS_PER_PAGE);
  }, [filteredArticles, currentPage]);

  const adjacentArticles = useMemo(() => {
    if (!activeArticle) return { prev: null, next: null };
    const idx = articles.findIndex((a) => a.slug === activeArticle.slug);
    return {
      next: idx > 0 ? articles[idx - 1] : null,
      prev: idx >= 0 && idx < articles.length - 1 ? articles[idx + 1] : null,
    };
  }, [activeArticle, articles]);

  useEffect(() => {
    const onPopState = () => {
      const path = window.location.pathname;
      const slug = resolveArticleSlug(path);
      if (slug) {
        setActiveSlug(slug);
        setStaticPage(null);
        return;
      }
      const sp = resolveStaticPage(path);
      if (sp) {
        setStaticPage(sp);
        setActiveSlug(null);
        return;
      }
      setActiveSlug(null);
      setStaticPage(null);
      setSelectedCategory(resolveCategoryFromPath(path));
      setCurrentPage(1);
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    if (typeof document === "undefined") return;
    if (activeArticle) {
      document.title = `${activeArticle.title} — ${BLOG_NAME}`;
    } else if (staticPage === "about") {
      document.title = `소개 — ${BLOG_NAME}`;
    } else if (staticPage === "contact") {
      document.title = `문의 — ${BLOG_NAME}`;
    } else if (staticPage === "privacy") {
      document.title = `개인정보처리방침 — ${BLOG_NAME}`;
    } else if (selectedCategory !== "전체") {
      document.title = `${selectedCategory} — ${BLOG_NAME}`;
    } else {
      document.title = `${BLOG_NAME} — 이사와 집 안 생활 기록`;
    }
  }, [activeArticle, staticPage, selectedCategory]);

  const navigate = (
    e: React.MouseEvent<HTMLAnchorElement> | null,
    url: string,
    action: () => void
  ) => {
    if (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
        return;
      }
      e.preventDefault();
    }
    action();
    if (typeof window !== "undefined") {
      window.history.pushState(null, "", url);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const goHome = (e?: React.MouseEvent<HTMLAnchorElement>) =>
    navigate(e || null, "/", () => {
      setActiveSlug(null);
      setStaticPage(null);
      setSelectedCategory("전체");
      setSearchQuery("");
      setCurrentPage(1);
    });

  const goCategory = (
    category: string,
    e?: React.MouseEvent<HTMLAnchorElement>
  ) => {
    const url =
      category === "전체" ? "/" : `/category/${categoryToSlug(category)}`;
    navigate(e || null, url, () => {
      setActiveSlug(null);
      setStaticPage(null);
      setSelectedCategory(category);
      setCurrentPage(1);
    });
  };

  const goArticle = (
    slug: string,
    e?: React.MouseEvent<HTMLAnchorElement>
  ) =>
    navigate(e || null, `/post/${encodeURIComponent(slug)}`, () => {
      setActiveSlug(slug);
      setStaticPage(null);
      setSearchOpen(false);
    });

  const goStatic = (
    page: Exclude<StaticPage, null>,
    e?: React.MouseEvent<HTMLAnchorElement>
  ) =>
    navigate(e || null, `/${page}`, () => {
      setActiveSlug(null);
      setStaticPage(page);
      setSearchOpen(false);
    });

  return (
    <div className="min-h-screen flex flex-col bg-[#fafaf8] text-stone-900">
      {/* Top Bar: 3-zone clean personal header */}
      <header className="border-b border-stone-200 bg-[#fafaf8]">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
          <a
            href="/"
            onClick={(e) => goHome(e)}
            className="font-serif text-lg font-bold tracking-tight text-stone-900 hover:text-[#2f5d50] transition-colors whitespace-nowrap shrink-0"
          >
            {BLOG_NAME}
          </a>

          <nav
            aria-label="주 메뉴"
            className="hidden sm:flex items-center gap-6 text-sm text-stone-600"
          >
            <a
              href="/"
              onClick={(e) => goCategory("전체", e)}
              className={`whitespace-nowrap shrink-0 transition-colors hover:text-stone-900 hover:underline underline-offset-4 ${
                !activeArticle && !staticPage && selectedCategory === "전체"
                  ? "text-stone-900 font-semibold"
                  : ""
              }`}
            >
              전체 글
            </a>
            {BLOG_CATEGORIES.map((cat) => (
              <a
                key={cat}
                href={`/category/${categoryToSlug(cat)}`}
                onClick={(e) => goCategory(cat, e)}
                className={`whitespace-nowrap shrink-0 transition-colors hover:text-stone-900 hover:underline underline-offset-4 ${
                  !activeArticle && !staticPage && selectedCategory === cat
                    ? "text-stone-900 font-semibold"
                    : ""
                }`}
              >
                {cat}
              </a>
            ))}
            <a
              href="/about"
              onClick={(e) => goStatic("about", e)}
              className={`whitespace-nowrap shrink-0 transition-colors hover:text-stone-900 hover:underline underline-offset-4 ${
                staticPage === "about" ? "text-stone-900 font-semibold" : ""
              }`}
            >
              소개
            </a>
          </nav>

          <button
            type="button"
            onClick={() => {
              setSearchOpen((prev) => !prev);
              if (searchOpen) setSearchQuery("");
            }}
            aria-label={searchOpen ? "검색 닫기" : "글 검색"}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-stone-700 hover:text-stone-900 border border-stone-300 rounded-md bg-white hover:bg-stone-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {searchOpen ? (
              <>
                <X className="w-3.5 h-3.5" />
                <span>닫기</span>
              </>
            ) : (
              <>
                <Search className="w-3.5 h-3.5" />
                <span>검색</span>
              </>
            )}
          </button>
        </div>

        {/* Inline search bar when toggled */}
        {searchOpen && (
          <div className="border-t border-stone-200 bg-white">
            <div className="max-w-4xl mx-auto px-5 sm:px-8 py-3 flex items-center gap-3">
              <Search className="w-4 h-4 text-stone-400 shrink-0" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setActiveSlug(null);
                  setStaticPage(null);
                  setCurrentPage(1);
                }}
                placeholder="찾고 싶은 주제나 단어를 입력해 보세요 (예: 결로, 사다리차, 세탁기)"
                autoFocus
                className="w-full text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none bg-transparent"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="text-xs text-stone-500 hover:text-stone-800 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  지우기
                </button>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-4xl mx-auto px-5 sm:px-8 py-10 sm:py-14">
        {activeArticle ? (
          /* Article Detail View */
          <article className="max-w-[720px] mx-auto">
            <div className="mb-8">
              <div className="flex items-center gap-2 text-xs text-stone-500 mb-4">
                <a
                  href="/"
                  onClick={(e) => goHome(e)}
                  className="hover:text-stone-900 hover:underline underline-offset-4"
                >
                  전체 글
                </a>
                <span aria-hidden="true">/</span>
                <a
                  href={`/category/${categoryToSlug(activeArticle.category)}`}
                  onClick={(e) => goCategory(activeArticle.category, e)}
                  className="hover:text-stone-900 hover:underline underline-offset-4"
                >
                  {activeArticle.category}
                </a>
              </div>

              <h1 className="font-serif text-2xl sm:text-[1.875rem] font-bold text-stone-900 leading-[1.4] tracking-tight mb-4 [text-wrap:balance]">
                {activeArticle.title}
              </h1>

              <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500 tabular-nums pb-6 border-b border-stone-200">
                <time dateTime={activeArticle.publishedAt}>
                  {formatDate(activeArticle.publishedAt)}
                </time>
                <span aria-hidden="true">·</span>
                <span>{activeArticle.category}</span>
                <span aria-hidden="true">·</span>
                <span>읽는 시간 {activeArticle.readTime}</span>
              </div>
            </div>

            {/* Matched Editorial Photo (when available) */}
            {activeMedia?.heroPhoto && (
              <figure className="mb-8">
                <img
                  src={activeMedia.heroPhoto.src}
                  alt={activeMedia.heroPhoto.alt}
                  width={800}
                  height={450}
                  loading="eager"
                  referrerPolicy="no-referrer"
                  className="block w-full h-auto rounded-lg border border-stone-200 bg-[#f7f6f2] object-cover"
                />
                <figcaption className="mt-2.5 text-xs text-stone-500 text-center leading-relaxed">
                  {activeMedia.heroPhoto.caption}
                </figcaption>
              </figure>
            )}

            {/* Quiet Summary Box */}
            {activeArticle.summary && activeArticle.summary.length > 0 && (
              <section
                aria-label="글 요약"
                className="mb-10 p-5 sm:p-6 bg-[#f5f5f2] border border-stone-200 rounded-md"
              >
                <p className="text-xs font-semibold text-stone-700 mb-3">
                  미리 보기
                </p>
                <ul className="space-y-2 text-sm text-stone-700 leading-relaxed list-disc pl-4">
                  {activeArticle.summary.map((line, i) => (
                    <li key={i}>{line}</li>
                  ))}
                </ul>
              </section>
            )}

            {/* Article Body with Section-Matched Editorial Figures */}
            <div
              className="post-prose"
              dangerouslySetInnerHTML={{ __html: enhancedBodyHtml }}
            />

            {/* FAQ Section */}
            {activeArticle.faq && activeArticle.faq.length > 0 && (
              <section
                aria-label="자주 헷갈리는 부분"
                className="mt-14 pt-8 border-t border-stone-200"
              >
                <h2 className="font-serif text-xl font-bold text-stone-900 mb-6">
                  자주 헷갈리는 부분
                </h2>
                <dl className="space-y-6">
                  {activeArticle.faq.map((item, idx) => (
                    <div key={idx} className="space-y-1.5">
                      <dt className="text-[0.98rem] font-semibold text-stone-900">
                        Q. {item.q}
                      </dt>
                      <dd className="text-[0.95rem] text-stone-600 leading-[1.8]">
                        {item.a}
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}

            {/* Prev / Next Navigation */}
            <nav
              aria-label="이전 글과 다음 글"
              className="mt-14 pt-8 border-t border-stone-200 grid grid-cols-1 sm:grid-cols-2 gap-6"
            >
              <div>
                {adjacentArticles.prev && (
                  <a
                    href={`/post/${encodeURIComponent(adjacentArticles.prev.slug)}`}
                    onClick={(e) => goArticle(adjacentArticles.prev!.slug, e)}
                    className="group block space-y-1"
                  >
                    <span className="text-xs text-stone-500">이전 글</span>
                    <p className="text-sm font-medium text-stone-800 group-hover:text-[#2f5d50] group-hover:underline underline-offset-4 leading-snug">
                      {adjacentArticles.prev.title}
                    </p>
                  </a>
                )}
              </div>
              <div className="sm:text-right">
                {adjacentArticles.next && (
                  <a
                    href={`/post/${encodeURIComponent(adjacentArticles.next.slug)}`}
                    onClick={(e) => goArticle(adjacentArticles.next!.slug, e)}
                    className="group block space-y-1"
                  >
                    <span className="text-xs text-stone-500">다음 글</span>
                    <p className="text-sm font-medium text-stone-800 group-hover:text-[#2f5d50] group-hover:underline underline-offset-4 leading-snug">
                      {adjacentArticles.next.title}
                    </p>
                  </a>
                )}
              </div>
            </nav>

            <div className="mt-10 pt-6 border-t border-stone-200">
              <a
                href="/"
                onClick={(e) => goHome(e)}
                className="inline-flex items-center gap-1.5 text-sm text-stone-600 hover:text-stone-900 hover:underline underline-offset-4"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>목록으로 돌아가기</span>
              </a>
            </div>
          </article>
        ) : staticPage === "about" ? (
          /* About Page */
          <article className="max-w-[680px] mx-auto space-y-8">
            <header className="pb-6 border-b border-stone-200">
              <h1 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900">
                소개
              </h1>
            </header>
            <div className="space-y-5 text-[0.98rem] text-stone-700 leading-[1.88]">
              <p>
                안녕하세요. <strong>{BLOG_NAME}(zip9.kr)</strong>는 혼자 살며
                여러 번 이사를 다니고, 낡은 집을 직접 관리하면서 알게 된 크고
                작은 생활 정보를 차곡차곡 적어 두는 개인 블로그입니다.
              </p>
              <p>
                이사할 때마다 헷갈렸던 사다리차와 엘리베이터 선택, 공과금 정산,
                대형 폐기물 버리는 순서부터 겨울철 결로·동파 예방, 욕실 실리콘
                보수, 싱크대 배수구 관리처럼 살다 보면 한 번씩 꼭 찾아보게 되는
                주제들을 정리하고 있습니다.
              </p>
              <p>
                전문 업체나 기관이 운영하는 사이트가 아니라 개인이 일상에서
                직접 찾아보고 정리한 기록이므로, 모든 글은 참고용으로 편하게
                읽어주시면 좋겠습니다. 글에 잘못된 내용이나 수정이 필요한
                부분이 있다면 언제든 이메일로 알려주세요.
              </p>
              <div className="pt-4 border-t border-stone-200 text-sm text-stone-600 space-y-1">
                <p>블로그 이름: {BLOG_NAME}</p>
                <p>주소: https://zip9.kr</p>
                <p>
                  연락처:{" "}
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="text-[#2f5d50] underline underline-offset-4"
                  >
                    {CONTACT_EMAIL}
                  </a>
                </p>
              </div>
            </div>
          </article>
        ) : staticPage === "contact" ? (
          /* Contact Page */
          <article className="max-w-[680px] mx-auto space-y-8">
            <header className="pb-6 border-b border-stone-200">
              <h1 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900">
                문의
              </h1>
            </header>
            <div className="space-y-5 text-[0.98rem] text-stone-700 leading-[1.88]">
              <p>
                블로그 글 내용 중 오타나 사실과 다른 부분, 혹은 함께 정리해
                두면 좋을 생활 주제가 있다면 아래 이메일로 편하게 연락해 주세요.
              </p>
              <div className="p-5 bg-white border border-stone-200 rounded-md space-y-2 text-sm">
                <p className="text-stone-500">이메일</p>
                <p>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="text-base font-medium text-[#2f5d50] underline underline-offset-4"
                  >
                    {CONTACT_EMAIL}
                  </a>
                </p>
                <p className="text-xs text-stone-500 pt-1">
                  개인 블로그라 답장이 조금 늦을 수 있지만, 보내주신 메일은
                  빠짐없이 확인합니다.
                </p>
              </div>
            </div>
          </article>
        ) : staticPage === "privacy" ? (
          /* Privacy Policy Page */
          <article className="max-w-[680px] mx-auto space-y-8">
            <header className="pb-6 border-b border-stone-200">
              <h1 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900">
                개인정보처리방침
              </h1>
            </header>
            <div className="space-y-6 text-[0.95rem] text-stone-700 leading-[1.85]">
              <section className="space-y-2">
                <h2 className="text-base font-semibold text-stone-900">
                  1. 개인정보 수집 여부
                </h2>
                <p>
                  {BLOG_NAME}(https://zip9.kr)는 별도의 회원가입이나 로그인
                  기능이 없는 개인 블로그이며, 방문자의 이름·전화번호 등
                  개인정보를 직접 수집하거나 저장하지 않습니다.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-base font-semibold text-stone-900">
                  2. 쿠키 및 제3자 광고(Google AdSense) 안내
                </h2>
                <p>
                  본 블로그는 운영 비용 충당을 위해 Google AdSense 광고를 게재할
                  수 있습니다. Google을 포함한 제3자 광고 사업자는 쿠키를
                  사용하여 방문자의 이전 웹사이트 방문 기록을 바탕으로 관심사에
                  맞는 광고를 표시할 수 있습니다.
                </p>
                <p>
                  방문자는{" "}
                  <a
                    href="https://adssettings.google.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#2f5d50] underline underline-offset-4"
                  >
                    Google 광고 설정
                  </a>
                  에서 맞춤 광고 사용을 언제든지 해제할 수 있으며, 사용 중인 웹
                  브라우저 설정을 통해 쿠키 저장을 거부하거나 삭제할 수
                  있습니다.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-base font-semibold text-stone-900">
                  3. 문의처
                </h2>
                <p>
                  개인정보 처리와 관련한 문의는{" "}
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="text-[#2f5d50] underline underline-offset-4"
                  >
                    {CONTACT_EMAIL}
                  </a>
                  로 연락해 주시기 바랍니다.
                </p>
              </section>
            </div>
          </article>
        ) : (
          /* Home & Category Feed */
          <div className="max-w-[740px] mx-auto">
            <section className="pb-8 border-b border-stone-200">
              <h1 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 tracking-tight mb-2.5">
                {selectedCategory === "전체" ? BLOG_NAME : selectedCategory}
              </h1>
              <p className="text-sm sm:text-[0.95rem] text-stone-600 leading-relaxed">
                {selectedCategory === "이사 기록"
                  ? "이사 준비부터 계약, 공과금 정리, 입주 전후 점검까지 직접 겪은 내용을 정리했습니다."
                  : selectedCategory === "집 관리 메모"
                    ? "계절별 결로·동파 대비, 가전 청소, 간단한 집 안 보수 방법을 모아 두었습니다."
                    : BLOG_DESC}
              </p>

              {/* Category Filter Controls */}
              <div
                role="tablist"
                aria-label="글 분류"
                className="mt-6 flex items-center gap-5 text-sm border-b border-stone-200 -mb-[33px]"
              >
                {["전체", ...BLOG_CATEGORIES].map((cat) => {
                  const isActive = selectedCategory === cat;
                  const count =
                    cat === "전체"
                      ? articles.length
                      : articles.filter((a) => a.category === cat).length;
                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => goCategory(cat)}
                      className={`pb-3 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? "border-[#2f5d50] text-stone-900 font-semibold"
                          : "border-transparent text-stone-500 hover:text-stone-800"
                      }`}
                    >
                      {cat}{" "}
                      <span className="text-xs text-stone-400 tabular-nums">
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Search result status */}
            {searchQuery.trim() && (
              <div className="pt-6 text-xs text-stone-500">
                &ldquo;{searchQuery.trim()}&rdquo; 검색 결과{" "}
                <span className="font-semibold text-stone-800 tabular-nums">
                  {filteredArticles.length}
                </span>
                건
              </div>
            )}

            {/* Article List */}
            {paginatedArticles.length === 0 ? (
              <div className="py-16 text-center text-sm text-stone-500">
                조건에 맞는 글이 없습니다.
              </div>
            ) : (
              <ul className="divide-y divide-stone-200">
                {paginatedArticles.map((article) => {
                  const media = getArticleMedia(article.id);
                  return (
                    <li key={article.id} className="py-7 first:pt-8">
                      <a
                        href={`/post/${encodeURIComponent(article.slug)}`}
                        onClick={(e) => goArticle(article.slug, e)}
                        className="group flex items-start justify-between gap-4 sm:gap-6"
                      >
                        <div className="min-w-0 flex-1 space-y-2">
                          <div className="flex items-center gap-2 text-xs text-stone-500 tabular-nums">
                            <time dateTime={article.publishedAt}>
                              {formatDate(article.publishedAt)}
                            </time>
                            <span aria-hidden="true">·</span>
                            <span>{article.category}</span>
                            <span aria-hidden="true">·</span>
                            <span>{article.readTime}</span>
                          </div>
                          <h2 className="font-serif text-lg sm:text-[1.22rem] font-bold text-stone-900 group-hover:text-[#2f5d50] transition-colors leading-snug">
                            {article.title}
                          </h2>
                          <p className="text-sm text-stone-600 leading-relaxed line-clamp-2">
                            {article.summary[0]}
                          </p>
                        </div>
                        {media && (
                          <div className="w-28 h-20 sm:w-40 sm:h-[104px] rounded-md overflow-hidden border border-stone-200 bg-[#f7f6f2] shrink-0 mt-1">
                            <img
                              src={media.thumbnail.src}
                              alt={media.thumbnail.alt}
                              width={160}
                              height={104}
                              loading="lazy"
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                            />
                          </div>
                        )}
                      </a>
                    </li>
                  );
                })}
              </ul>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <nav
                aria-label="페이지 이동"
                className="mt-10 pt-6 border-t border-stone-200 flex items-center justify-between text-sm"
              >
                <button
                  type="button"
                  disabled={currentPage <= 1}
                  onClick={() => {
                    setCurrentPage((p) => Math.max(1, p - 1));
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="inline-flex items-center gap-1 px-3 py-1.5 text-stone-700 hover:text-stone-900 disabled:text-stone-300 disabled:cursor-not-allowed cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>이전</span>
                </button>

                <span className="text-xs text-stone-500 tabular-nums">
                  {currentPage} / {totalPages}
                </span>

                <button
                  type="button"
                  disabled={currentPage >= totalPages}
                  onClick={() => {
                    setCurrentPage((p) => Math.min(totalPages, p + 1));
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="inline-flex items-center gap-1 px-3 py-1.5 text-stone-700 hover:text-stone-900 disabled:text-stone-300 disabled:cursor-not-allowed cursor-pointer"
                >
                  <span>다음</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </nav>
            )}
          </div>
        )}
      </main>

      {/* Quiet Personal Footer */}
      <footer className="border-t border-stone-200 bg-[#fafaf8] mt-12">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-stone-500">
          <div className="space-y-1">
            <p className="text-stone-700 font-medium">
              © 2026 {BLOG_NAME} (zip9.kr)
            </p>
            <p>이사와 집 안 생활을 정리하는 개인 기록장</p>
          </div>
          <nav aria-label="하단 메뉴" className="flex items-center gap-5">
            <a
              href="/about"
              onClick={(e) => goStatic("about", e)}
              className="hover:text-stone-900 hover:underline underline-offset-4 whitespace-nowrap"
            >
              소개
            </a>
            <a
              href="/contact"
              onClick={(e) => goStatic("contact", e)}
              className="hover:text-stone-900 hover:underline underline-offset-4 whitespace-nowrap"
            >
              문의
            </a>
            <a
              href="/privacy"
              onClick={(e) => goStatic("privacy", e)}
              className="hover:text-stone-900 hover:underline underline-offset-4 whitespace-nowrap"
            >
              개인정보처리방침
            </a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
