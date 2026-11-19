'use client';

import React, { useState, useMemo, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { urlFor } from '@/sanity/lib/client';
import { Search, X, Mail, ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { track } from '@/lib/posthog';

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

interface Category {
  _id?: string;
  title: string;
  slug?: { current: string } | null;
  description?: string | null;
}

interface Post {
  _id: string;
  _createdAt?: string;
  title: string;
  slug: { current: string };
  excerpt?: string | null;
  publishedAt?: string | null;
  mainImage?: any;
  author?: { name: string; image?: any } | null;
  categories?: Category[] | null;
  tags?: Array<{ title: string; slug?: { current: string } | null }> | null;
}

interface BlogListingProps {
  posts: Post[];
  categories: Category[];
}

/** Cards per page in the grid (3 rows of 3). */
const GRID_PAGE_SIZE = 9;

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

const categoryKey = (c: Category) => (c.slug?.current || c.title).toLowerCase();

const postHref = (post: Post) => (post.slug?.current ? `/blog/${post.slug.current}` : '#');

const postDate = (post: Post) => post.publishedAt || post._createdAt || null;

// Formatted in UTC so the server render and the browser always agree (no hydration mismatch).
const dateFormatter = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'UTC',
});

function formatDate(value: string | null) {
  if (!value) return null;
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? null : dateFormatter.format(d);
}

/** A post belongs to a category if it references it, or carries a tag with the same name. */
function postInCategory(post: Post, active: Category) {
  const key = categoryKey(active);
  const title = active.title.toLowerCase();
  return (
    post.categories?.some((c) => c && (categoryKey(c) === key || c.title?.toLowerCase() === title)) ||
    post.tags?.some((t) => t && t.title?.toLowerCase() === title) ||
    false
  );
}

function matchesSearch(post: Post, q: string) {
  return (
    post.title.toLowerCase().includes(q) ||
    (post.excerpt?.toLowerCase().includes(q) ?? false) ||
    (post.author?.name?.toLowerCase().includes(q) ?? false) ||
    (post.tags?.some((t) => t?.title?.toLowerCase().includes(q)) ?? false) ||
    (post.categories?.some((c) => c?.title?.toLowerCase().includes(q)) ?? false)
  );
}

function trackPostClick(post: Post, clickTarget: string) {
  track('blog_post_clicked', {
    post_id: post._id,
    post_title: post.title,
    post_tags: post.tags?.map((t) => t.title) || [],
    post_author: post.author?.name || '',
    destination_url: postHref(post),
    click_target: clickTarget,
  });
}

/*
 * Note: globals.css styles bare h1/h2/h3 tags (unlayered), which beats Tailwind
 * utilities. The heading typography below uses the `!` modifier so this page's
 * type scale applies without touching the global stylesheet.
 */

/* ------------------------------------------------------------------ */
/* Small pieces                                                        */
/* ------------------------------------------------------------------ */

function AuthorAvatar({ author, size = 20 }: { author?: Post['author']; size?: number }) {
  const name = author?.name || 'NitroStack';
  if (author?.image?.asset) {
    return (
      <Image
        src={urlFor(author.image).width(size * 3).height(size * 3).fit('crop').auto('format').url()}
        alt={name}
        width={size}
        height={size}
        className="shrink-0 rounded-full object-cover ring-1 ring-foreground/10"
        style={{ width: size, height: size }}
      />
    );
  }
  const initials = name
    .split(/\s+/)
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
  return (
    <span
      aria-hidden
      className="inline-flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-signal-blue to-sky-blue font-semibold text-white"
      style={{ width: size, height: size, fontSize: Math.max(8, Math.round(size * 0.42)) }}
    >
      {initials}
    </span>
  );
}

function PostMeta({ post, size = 20, className = '' }: { post: Post; size?: number; className?: string }) {
  const date = formatDate(postDate(post));
  return (
    <div className={`flex min-w-0 items-center gap-2 text-[12.5px] text-muted-foreground ${className}`}>
      <AuthorAvatar author={post.author} size={size} />
      <span className="truncate text-foreground/75">{post.author?.name || 'NitroStack Team'}</span>
      {date && (
        <>
          <span aria-hidden className="text-muted-foreground/40">
            ·
          </span>
          <time dateTime={postDate(post) ?? undefined} className="shrink-0 tabular-nums">
            {date}
          </time>
        </>
      )}
    </div>
  );
}

/*
 * Surfaces follow the brand palette: Obsidian Base #0E0F14 and Layered Charcoal
 * #1B1B20 in dark mode, white on Cloud Canvas in light mode, Signal Blue #187CF4
 * and Sky Blue #05A3FD for accents and glows.
 */
const surface =
  'border border-slate-200/80 bg-white shadow-[0_1px_2px_rgba(18,18,23,0.04),0_12px_32px_-16px_rgba(18,18,23,0.12)] ' +
  'dark:border-white/[0.07] dark:bg-[linear-gradient(180deg,#17181F_0%,#0E0F14_100%)] ' +
  'dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06),0_24px_48px_-24px_rgba(0,0,0,0.8)]';

const surfaceHover =
  'transition-[transform,border-color,box-shadow] duration-500 ease-out hover:border-signal-blue/40 ' +
  'hover:shadow-[0_0_0_1px_rgba(24,124,244,0.15),0_24px_60px_-24px_rgba(24,124,244,0.45)] ' +
  'dark:hover:border-signal-blue/40 dark:hover:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08),0_0_0_1px_rgba(24,124,244,0.18),0_28px_70px_-28px_rgba(24,124,244,0.6)]';

function CoverImage({ post, sizes, priority }: { post: Post; sizes: string; priority?: boolean }) {
  if (post.mainImage?.asset) {
    return (
      <Image
        src={urlFor(post.mainImage).width(1200).auto('format').url()}
        alt={post.mainImage?.alt || post.title}
        fill
        priority={priority}
        sizes={sizes}
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
      />
    );
  }
  return (
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(24,124,244,0.28),transparent_60%),linear-gradient(180deg,#17181F,#0E0F14)]">
      <div className="absolute inset-0 opacity-[0.08] [background-image:linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] [background-size:28px_28px]" />
    </div>
  );
}

/** Soft brand glow in the card's top-right corner; brightens on hover. */
function CornerGlow() {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute -right-24 -top-24 size-64 rounded-full bg-signal-blue/0 blur-3xl transition-colors duration-700 group-hover:bg-signal-blue/20 dark:bg-signal-blue/[0.07] dark:group-hover:bg-signal-blue/25"
    />
  );
}

/** Thin sky-blue light along the top edge on hover. */
function HoverEdge() {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute inset-x-8 top-0 z-10 h-px bg-gradient-to-r from-transparent via-sky-blue to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
    />
  );
}

/** Image framed inside the card with its own rounded corners and hairline ring. */
function ImageFrame({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={`relative overflow-hidden rounded-[14px] bg-slate-100 ring-1 ring-inset ring-black/5 dark:bg-[#0E0F14] dark:ring-white/[0.06] ${className}`}
    >
      {children}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[14px] ring-1 ring-inset ring-black/5 dark:ring-white/[0.06]"
      />
    </div>
  );
}

function FeaturedPost({ post }: { post: Post }) {
  const href = postHref(post);
  return (
    <article
      className={`group relative grid overflow-hidden rounded-[22px] p-2 md:grid-cols-[1.4fr_1fr] ${surface} ${surfaceHover}`}
    >
      <HoverEdge />
      <CornerGlow />
      <ImageFrame className="aspect-[1200/630] md:aspect-auto md:min-h-[340px]">
        <CoverImage post={post} priority sizes="(max-width: 768px) 100vw, 680px" />
      </ImageFrame>

      <div className="relative flex flex-col justify-center px-5 py-7 md:px-9 md:py-8">
        <span
          className={`inline-flex w-fit items-center gap-2 rounded-full px-3 py-1 text-[11.5px] font-medium tracking-[0.01em] text-foreground/85 ${glassControl}`}
        >
          <span className="size-1.5 rounded-full bg-sky-blue shadow-[0_0_8px_rgba(5,163,253,0.9)]" />
          Latest
        </span>

        <h2 className="mt-5 text-[24px]! font-medium! leading-[1.3]! tracking-[-0.02em]! text-foreground text-pretty">
          <Link
            href={href}
            onClick={() => trackPostClick(post, 'featured')}
            className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:underline"
          >
            {post.title}
          </Link>
        </h2>

        {post.excerpt && (
          <p className="mt-4 line-clamp-3 text-[14.5px] leading-[1.7] text-muted-foreground">{post.excerpt}</p>
        )}

        <div className="mt-8 flex items-center justify-between gap-4 border-t border-foreground/[0.07] pt-5">
          <PostMeta post={post} />
          <span className="inline-flex shrink-0 items-center gap-1.5 text-[13px] font-medium text-signal-blue dark:text-sky-blue">
            Read article
            <ArrowRight aria-hidden className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </article>
  );
}

function PostCard({ post }: { post: Post }) {
  const href = postHref(post);
  return (
    <article
      className={`group relative flex flex-col overflow-hidden rounded-[20px] p-2 hover:-translate-y-1 motion-reduce:hover:translate-y-0 ${surface} ${surfaceHover}`}
    >
      <HoverEdge />
      <CornerGlow />
      <ImageFrame className="aspect-[1200/630]">
        <CoverImage post={post} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 360px" />
      </ImageFrame>

      <div className="relative flex flex-1 flex-col px-4 pb-4 pt-5">
        <h3 className="line-clamp-3 text-[16px]! font-medium! leading-[1.4]! tracking-[-0.01em]! text-foreground text-pretty">
          <Link
            href={href}
            onClick={() => trackPostClick(post, 'card')}
            className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:underline"
          >
            {post.title}
          </Link>
        </h3>

        {post.excerpt && (
          <p className="mt-3 line-clamp-2 text-[13.5px] leading-[1.65] text-muted-foreground">{post.excerpt}</p>
        )}

        <div className="mt-auto pt-6">
          <div className="flex items-center justify-between gap-3 border-t border-foreground/[0.07] pt-4">
            <PostMeta post={post} />
            <span className="flex size-7 shrink-0 items-center justify-center rounded-full border border-foreground/[0.08] text-muted-foreground transition-all duration-300 group-hover:border-signal-blue/50 group-hover:bg-signal-blue group-hover:text-white group-hover:shadow-[0_0_16px_-2px_rgba(24,124,244,0.7)]">
              <ArrowUpRight aria-hidden className="size-3.5" />
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}

/** Frosted-glass treatment shared by the category pills, search field and "Latest" badge. */
const glassControl =
  'border border-slate-200/90 bg-white/60 backdrop-blur-xl shadow-[inset_0_1px_0_0_rgba(255,255,255,0.8),0_1px_2px_rgba(18,18,23,0.04)] ' +
  'dark:border-white/[0.10] dark:bg-white/[0.04] dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08),0_8px_24px_-12px_rgba(0,0,0,0.6)]';

/** Page numbers with ellipses: 1 … 4 5 6 … 12 */
function pageList(current: number, total: number): Array<number | 'gap'> {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const pages = new Set([1, total, current - 1, current, current + 1]);
  const sorted = Array.from(pages).filter((n) => n >= 1 && n <= total).sort((a, b) => a - b);
  const out: Array<number | 'gap'> = [];
  sorted.forEach((n, i) => {
    if (i > 0 && n - sorted[i - 1] > 1) out.push('gap');
    out.push(n);
  });
  return out;
}

function Pagination({ page, total, onChange }: { page: number; total: number; onChange: (p: number) => void }) {
  const base =
    'inline-flex h-9 min-w-9 items-center justify-center rounded-xl px-3 text-[13px] font-medium tabular-nums transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal-blue';
  const idle =
    'border border-foreground/[0.08] bg-white text-muted-foreground hover:border-signal-blue/40 hover:text-foreground dark:bg-white/[0.03] dark:hover:bg-white/[0.06]';
  return (
    <nav aria-label="Blog pagination" className="mt-16 flex items-center justify-center gap-1.5">
      <button
        type="button"
        onClick={() => onChange(page - 1)}
        disabled={page === 1}
        aria-label="Newer posts"
        className={`${base} ${idle} gap-1 disabled:pointer-events-none disabled:opacity-35`}
      >
        <ChevronLeft aria-hidden className="size-4" />
        <span className="hidden sm:inline">Newer</span>
      </button>

      {pageList(page, total).map((n, i) =>
        n === 'gap' ? (
          <span key={`gap-${i}`} className="px-1.5 text-[13px] text-muted-foreground/60">
            …
          </span>
        ) : (
          <button
            key={n}
            type="button"
            onClick={() => onChange(n)}
            aria-label={`Page ${n}`}
            aria-current={n === page ? 'page' : undefined}
            className={`${base} ${
              n === page
                ? 'border border-signal-blue bg-signal-blue text-white shadow-[0_0_0_1px_rgba(24,124,244,0.35),0_8px_24px_-6px_rgba(24,124,244,0.7)]'
                : idle
            }`}
          >
            {n}
          </button>
        )
      )}

      <button
        type="button"
        onClick={() => onChange(page + 1)}
        disabled={page === total}
        aria-label="Older posts"
        className={`${base} ${idle} gap-1 disabled:pointer-events-none disabled:opacity-35`}
      >
        <span className="hidden sm:inline">Older</span>
        <ChevronRight aria-hidden className="size-4" />
      </button>
    </nav>
  );
}

const WRITE_FOR_US_EMAIL = 'contact@nitrostack.ai';
const WRITE_FOR_US_HREF = `mailto:${WRITE_FOR_US_EMAIL}?subject=${encodeURIComponent('Guest post pitch for the NitroStack blog')}`;

function WriteForUs() {
  return (
    <section
      aria-labelledby="write-for-us-heading"
      className={`relative mt-16 overflow-hidden rounded-[22px] px-6 py-12 text-center md:mt-20 md:py-14 ${surface}`}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-sky-blue/70 to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-44 w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-signal-blue/20 blur-[90px] dark:bg-signal-blue/25"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.5] [background-image:radial-gradient(rgba(127,127,140,0.22)_1px,transparent_1px)] [background-size:18px_18px] [mask-image:radial-gradient(ellipse_60%_70%_at_50%_0%,black,transparent)]"
      />
      <span
        className={`relative mx-auto mb-5 flex size-11 items-center justify-center rounded-2xl ${glassControl}`}
      >
        <Image src="/logo.png" alt="NitroStack" width={22} height={22} className="size-[22px] object-contain" />
      </span>
      <h2
        id="write-for-us-heading"
        className="relative text-[24px]! font-medium! leading-[1.2]! tracking-[-0.02em]! text-foreground"
      >
        Write for us
      </h2>
      <p className="relative mx-auto mt-3 max-w-md text-[14px] leading-[1.6] text-muted-foreground">
        Building something with MCP? We&apos;d love to publish your story.
      </p>
      <a
        href={WRITE_FOR_US_HREF}
        onClick={() => track('blog_write_for_us_clicked', { destination: WRITE_FOR_US_EMAIL })}
        className="relative mt-8 inline-flex items-center gap-2 rounded-full bg-signal-blue px-5 py-2.5 text-[13px] font-medium text-white shadow-[0_10px_30px_-10px_rgba(24,124,244,0.85)] transition-all hover:bg-[#1565d8] hover:shadow-[0_12px_36px_-8px_rgba(24,124,244,0.95)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-blue focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        <Mail aria-hidden className="size-4" />
        {WRITE_FOR_US_EMAIL}
      </a>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Listing                                                             */
/* ------------------------------------------------------------------ */

export function BlogListing({ posts, categories }: BlogListingProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const emptyStateFiredRef = useRef(false);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);
  const skipPageResetRef = useRef(true);

  // Every category document in Sanity, plus any category referenced by a post (deduped).
  const categoryTabs = useMemo(() => {
    const map = new Map<string, Category>();
    for (const c of categories) if (c?.title) map.set(categoryKey(c), c);
    for (const p of posts) for (const c of p.categories ?? []) if (c?.title && !map.has(categoryKey(c))) map.set(categoryKey(c), c);
    return Array.from(map.values());
  }, [categories, posts]);

  const activeCategory = useMemo(
    () => categoryTabs.find((c) => categoryKey(c) === activeKey) ?? null,
    [categoryTabs, activeKey]
  );

  // Read ?category=<slug>&page=<n> on load so a filtered or paged view can be linked to.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const fromUrl = params.get('category');
    if (fromUrl && categoryTabs.some((c) => categoryKey(c) === fromUrl.toLowerCase())) {
      setActiveKey(fromUrl.toLowerCase());
    }
    const p = Number(params.get('page'));
    if (Number.isInteger(p) && p > 1) setPage(p);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Press "/" anywhere on the page to jump to search.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      const typing = el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable);
      if (e.key === '/' && !typing && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const filterPosts = (category: Category | null) => {
    let list = posts;
    if (category) list = list.filter((p) => postInCategory(p, category));
    const q = searchQuery.trim().toLowerCase();
    if (q) list = list.filter((p) => matchesSearch(p, q));
    return list;
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const filteredPosts = useMemo(() => filterPosts(activeCategory), [posts, searchQuery, activeCategory]);

  const setUrlParams = (updates: Record<string, string | null>) => {
    const url = new URL(window.location.href);
    for (const [k, v] of Object.entries(updates)) {
      if (v) url.searchParams.set(k, v);
      else url.searchParams.delete(k);
    }
    window.history.replaceState(null, '', url.toString());
  };

  // Back to page 1 whenever the filter or search changes (but not on first load).
  useEffect(() => {
    if (skipPageResetRef.current) {
      skipPageResetRef.current = false;
      return;
    }
    setPage(1);
    setUrlParams({ page: null });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeKey, searchQuery]);

  useEffect(() => {
    if (!searchQuery.trim()) return;
    const timer = setTimeout(() => {
      track('blog_search_used', {
        query_length: searchQuery.length,
        results_count: filteredPosts.length,
        has_active_tag_filter: activeCategory !== null,
      });
    }, 1000);
    return () => clearTimeout(timer);
  }, [searchQuery, filteredPosts.length, activeCategory]);

  useEffect(() => {
    if (filteredPosts.length === 0) {
      if (!emptyStateFiredRef.current) {
        track('blog_empty_state_reached', {
          search_query_length: searchQuery.length,
          active_tag: activeCategory?.title || null,
          total_posts_available: posts.length,
        });
        emptyStateFiredRef.current = true;
      }
    } else {
      emptyStateFiredRef.current = false;
    }
  }, [filteredPosts.length, searchQuery, activeCategory, posts.length]);

  const handleCategoryClick = (category: Category | null) => {
    const nextKey = category ? categoryKey(category) : null;
    const next = nextKey && nextKey !== activeKey ? category : null;

    track('blog_tag_filter_clicked', {
      tag: category?.title || 'all',
      results_count: filterPosts(next).length,
      previous_tag: activeCategory?.title || null,
    });

    setActiveKey(next ? categoryKey(next) : null);
    setUrlParams({ category: next ? categoryKey(next) : null });
  };

  // The newest post is featured on page 1 of the unfiltered view; the rest are paged 9 at a time.
  const isDefaultView = activeCategory === null && !searchQuery.trim();
  const featuredCandidate = isDefaultView && filteredPosts.length > 1 ? filteredPosts[0] : null;
  const gridPosts = featuredCandidate ? filteredPosts.slice(1) : filteredPosts;
  const totalPages = Math.max(1, Math.ceil(gridPosts.length / GRID_PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const featured = currentPage === 1 ? featuredCandidate : null;
  const pagePosts = gridPosts.slice((currentPage - 1) * GRID_PAGE_SIZE, currentPage * GRID_PAGE_SIZE);

  const goToPage = (n: number) => {
    const next = Math.min(Math.max(1, n), totalPages);
    if (next === currentPage) return;
    track('blog_page_changed', { from_page: currentPage, to_page: next, total_pages: totalPages });
    setPage(next);
    setUrlParams({ page: next > 1 ? String(next) : null });
    const top = (resultsRef.current?.getBoundingClientRect().top ?? 0) + window.scrollY - 120;
    window.scrollTo({ top, behavior: 'smooth' });
  };

  const pillClass = (active: boolean) =>
    `inline-flex h-10 items-center whitespace-nowrap rounded-full px-5 text-[13px] font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal-blue ${glassControl} ${
      active
        ? 'border-signal-blue/50! text-signal-blue dark:border-signal-blue/50! dark:bg-signal-blue/[0.12]! dark:text-white shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12),0_0_20px_-6px_rgba(24,124,244,0.65)]!'
        : 'text-muted-foreground hover:text-foreground dark:hover:border-white/20 dark:hover:bg-white/[0.07]'
    }`;

  const renderPill = (c: Category | null) => {
    const active = c ? activeKey === categoryKey(c) : activeCategory === null;
    return (
      <li key={c ? c._id || categoryKey(c) : 'all'}>
        <button
          type="button"
          onClick={() => handleCategoryClick(c)}
          aria-pressed={active}
          title={c?.description || undefined}
          className={pillClass(active)}
        >
          {c ? c.title : 'All'}
        </button>
      </li>
    );
  };

  return (
    <>
      {/* Heading */}
      <header className="relative">
        <h1 className="font-heading text-[40px]! font-medium! leading-none! tracking-[-0.04em]! md:text-[52px]!">
          <span className="bg-gradient-to-br from-foreground via-foreground to-foreground/50 bg-clip-text text-transparent">
            Blog
          </span>
        </h1>

        {/* Categories + search */}
        <div className="mt-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between md:gap-8">
          <nav aria-label="Blog categories" className="-mx-2 -my-3 overflow-x-auto px-2 py-3 [scrollbar-width:none]">
            <ul className="flex items-center gap-2">
              {renderPill(null)}
              {categoryTabs.map((c) => renderPill(c))}
            </ul>
          </nav>

          <div className="group/search relative w-full shrink-0 md:w-72">
            {/* soft brand glow behind the field */}
            <span
              aria-hidden
              className="pointer-events-none absolute -inset-px rounded-full bg-gradient-to-r from-signal-blue/35 via-sky-blue/20 to-signal-blue/35 opacity-50 blur-md transition-opacity duration-300 group-focus-within/search:opacity-90"
            />
            <div className="relative">
              <Search
                aria-hidden
                className="pointer-events-none absolute left-4 top-1/2 z-10 size-4 -translate-y-1/2 text-signal-blue/80 dark:text-sky-blue/80"
              />
              <input
                ref={searchInputRef}
                type="search"
                placeholder="Search posts"
                aria-label="Search blog posts"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={`block h-10 w-full rounded-full pl-11 pr-11 text-[13px] text-foreground transition-all placeholder:text-muted-foreground/70 focus:outline-none [&::-webkit-search-cancel-button]:hidden ${glassControl} border-signal-blue/30! focus:border-signal-blue/60! dark:border-signal-blue/25! dark:focus:border-signal-blue/60!`}
              />
              {searchQuery ? (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => {
                    setSearchQuery('');
                    searchInputRef.current?.focus();
                  }}
                  className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full p-1 text-muted-foreground hover:text-foreground"
                >
                  <X className="size-3.5" />
                </button>
              ) : (
                <kbd className="pointer-events-none absolute right-3 top-1/2 z-10 hidden -translate-y-1/2 rounded-md border border-foreground/10 bg-foreground/[0.04] px-1.5 py-0.5 font-sans text-[11px] text-muted-foreground md:inline-block">
                  /
                </kbd>
              )}
            </div>
          </div>
        </div>
      </header>

      <div ref={resultsRef}>
        {filteredPosts.length > 0 ? (
          <>
            {featured && (
              <section aria-label="Latest post" className="mt-12 md:mt-14">
                <FeaturedPost post={featured} />
              </section>
            )}

            {pagePosts.length > 0 && (
              <section aria-label="All posts" className={featured ? 'mt-14 md:mt-16' : 'mt-12 md:mt-14'}>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
                  {pagePosts.map((post) => (
                    <PostCard key={post._id} post={post} />
                  ))}
                </div>
              </section>
            )}

            {totalPages > 1 && <Pagination page={currentPage} total={totalPages} onChange={goToPage} />}
          </>
        ) : (
          <div className={`mt-14 rounded-[22px] px-6 py-20 text-center ${surface}`}>
            <p className="text-[15px] text-muted-foreground">
              {searchQuery.trim()
                ? 'No posts match your search.'
                : `No posts in ${activeCategory?.title ?? 'this category'} yet.`}
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveKey(null);
                setUrlParams({ category: null, page: null });
              }}
              className="mt-4 text-sm font-medium text-signal-blue hover:underline dark:text-sky-blue"
            >
              View all posts
            </button>
          </div>
        )}
      </div>

      <WriteForUs />
    </>
  );
}
