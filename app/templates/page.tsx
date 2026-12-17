'use client';

import React, { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { Check, ChevronRight, Copy, LayoutGrid, List, Loader2, Search } from 'lucide-react';
import PageShell from '@/components/PageShell';
import { LANDING_KEYFRAMES } from '@/components/landing/keyframes';
import { SKY } from '@/components/landing/GlassOrb';
import { ProductArt } from '@/components/landing/ProductArt';
import { TemplatesVisual } from '@/components/landing/heroVisuals';
import { BLUE_WASHES, CardTitle, Container, Eyebrow, Heading, Lead, Section, ghostBtn, plainCard, primaryBtn } from '@/components/landing/primitives';
import { getMcpmTemplates, type TemplateItemFromApi } from '@/lib/mcpm-api';
import { cn } from '@/lib/utils';
import { track } from '@/lib/posthog';

/** Cards shown before "Show more". */
const PAGE_SIZE = 24;

/** Category pills shown next to search; the rest are in "Browse by category". */
const TOP_CATEGORIES = 8;

const STEPS = [
  { step: '01', title: 'Find a server', description: 'Search the directory by product, category, or use case, then open a listing to review its connection details.' },
  { step: '02', title: 'Copy the configuration', description: 'Copy the listed command or server URL and add any environment variables required by that provider.' },
  { step: '03', title: 'Connect and test', description: 'Open the configuration in NitroStudio to inspect tools, provide test inputs, and check the server response.' },
];

function CopyButton({ url, small }: { url: string; small?: boolean }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      }}
      aria-label="Copy URL"
      className={cn(
        'flex shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-[#187CF4]/10 hover:text-[#1366D6] dark:hover:text-[#9BD0FF]',
        small ? 'h-7 w-7' : 'h-8 w-8'
      )}
    >
      {copied ? <Check className="h-3.5 w-3.5 text-[#1366D6] dark:text-[#7FB8FF]" /> : <Copy className="h-3.5 w-3.5" />}
    </button>
  );
}

function Logo({ t, size = 'md' }: { t: TemplateItemFromApi; size?: 'md' | 'lg' }) {
  return (
    <span
      className={cn(
        'flex shrink-0 items-center justify-center rounded-full bg-[#187CF4]/10 font-medium text-[#1366D6] dark:text-[#9BD0FF]',
        size === 'lg' ? 'h-12 w-12 text-base' : 'h-10 w-10 text-sm',
        t.logoColor,
        // letters sit on the template's own colour, so keep them white (black on white)
        t.logoColor && t.logoColor !== 'bg-white' && 'text-white',
        t.logoColor === 'bg-white' && 'text-black'
      )}
    >
      {t.logoLetter}
    </span>
  );
}

function Categories({ cats }: { cats: string[] }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {cats.map((cat) => (
        <span key={cat} className="rounded-full bg-[#187CF4]/[0.08] px-2.5 py-0.5 text-[11px] text-[#1366D6] dark:bg-white/[0.06] dark:text-[#9BD0FF]">
          {cat}
        </span>
      ))}
    </div>
  );
}

export default function TemplatesPage() {
  const [search, setSearch] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [templates, setTemplates] = useState<TemplateItemFromApi[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [category, setCategory] = useState<string | null>(null);
  const [visible, setVisible] = useState(PAGE_SIZE);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const start = performance.now();
      try {
        const fromApi = await getMcpmTemplates();
        const duration_ms = Math.round(performance.now() - start);
        if (cancelled) return;
        setTemplates(fromApi);
        track('core_template_list_viewed', { template_count: fromApi.length });
        track('perf_templates_api_latency', { duration_ms, success: true });
      } catch (e) {
        const duration_ms = Math.round(performance.now() - start);
        if (!cancelled) {
          const message = e instanceof Error ? e.message : 'Failed to load servers';
          setError(message);
          track('perf_templates_api_latency', { duration_ms, success: false });
          track('validation_templates_load_failed', { error_message_hash: message?.substring(0, 50) });
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  // Every category with how many servers it has, most common first.
  const categoryCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const t of templates) for (const c of t.categories) counts.set(c, (counts.get(c) ?? 0) + 1);
    return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  }, [templates]);

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return templates.filter((t) => {
      if (category && !t.categories.includes(category)) return false;
      if (!q) return true;
      return t.name.toLowerCase().includes(q) || t.description.toLowerCase().includes(q) || t.categories.some((c) => c.toLowerCase().includes(q));
    });
  }, [templates, search, category]);

  const shown = filtered.slice(0, visible);

  const pickCategory = (c: string | null, source: 'pills' | 'browse') => {
    setCategory(c);
    setVisible(PAGE_SIZE);
    track('templates_category_selected', { category: c ?? 'all', source });
    if (source === 'browse') document.getElementById('directory')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <PageShell>
      <style>{LANDING_KEYFRAMES}</style>
      <main className="relative isolate overflow-x-clip font-poppins">

        {/* Hero */}
        <section className="relative w-full pb-12 pt-28 sm:pb-16 sm:pt-36" id="templates">
          <Container>
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
              <div>
                <Eyebrow>Templates</Eyebrow>
                <Heading as="h1" size="xl" className="mt-4 text-[2.3rem]! sm:text-[3rem]! md:text-[3.4rem]!">
                  Ready-to-use MCP server templates
                </Heading>
                <Lead className="mt-5 max-w-[52ch]">
                  Find community-sourced MCP servers, copy their connection details, and test their tools in NitroStudio. Browse by integration or use case to
                  connect an existing server without starting from scratch.
                </Lead>
              </div>
              <div className={cn('rounded-2xl p-4 sm:p-8', SKY)}>
                <TemplatesVisual />
              </div>
            </div>

            <ol className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3" aria-label="How to use an MCP server template">
              {STEPS.map((item) => (
                <li key={item.step} className={cn(plainCard, 'rounded-2xl p-6')}>
                  <span className="bg-gradient-to-r from-[#1366D6] to-[#05A3FD] bg-clip-text text-2xl font-medium text-transparent">{item.step}</span>
                  <CardTitle className="mt-3">{item.title}</CardTitle>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                </li>
              ))}
            </ol>
          </Container>
        </section>

        {/* Directory */}
        <Section id="directory">
          <Container>
            {/* Toolbar: one 48px row (search + view toggle), then the filter pills on the same left edge */}
            <div className="flex items-center gap-3">
              <div className="relative min-w-0 flex-1">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#1366D6] dark:text-[#7FB8FF]" />
                <input
                  type="search"
                  aria-label="Search templates"
                  placeholder="Search servers by name, product, or category…"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setVisible(PAGE_SIZE);
                  }}
                  className="h-12 w-full rounded-full border border-border bg-card pl-11 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-[#187CF4] focus:outline-none focus:ring-2 focus:ring-[#187CF4]/20"
                />
              </div>
              <div role="group" aria-label="Layout" className="flex h-12 shrink-0 items-center gap-1 rounded-full border border-border bg-card p-1">
                {(
                  [
                    ['grid', LayoutGrid, 'Grid view'],
                    ['list', List, 'List view'],
                  ] as const
                ).map(([mode, Icon, label]) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setViewMode(mode)}
                    aria-label={label}
                    aria-pressed={viewMode === mode}
                    className={cn(
                      'flex h-10 w-10 items-center justify-center rounded-full transition-colors',
                      viewMode === mode ? 'bg-[#187CF4] text-white' : 'text-muted-foreground hover:text-foreground'
                    )}
                  >
                    <Icon className="h-4 w-4" />
                  </button>
                ))}
              </div>
            </div>

            {/* Category filters: wrap on desktop, swipe on phones; all pills share one height */}
            {categoryCounts.length > 0 ? (
              <nav aria-label="Filter by category" className="-mx-5 mt-4 overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:overflow-visible sm:px-0">
                <ul className="flex w-max items-center gap-2 sm:w-auto sm:flex-wrap">
                  {[null, ...categoryCounts.slice(0, TOP_CATEGORIES).map(([c]) => c)].map((c) => {
                    const on = category === c;
                    const count = c ? categoryCounts.find(([k]) => k === c)?.[1] : templates.length;
                    return (
                      <li key={c ?? 'all'}>
                        <button
                          type="button"
                          aria-pressed={on}
                          onClick={() => pickCategory(c, 'pills')}
                          className={cn(
                            'inline-flex h-9 items-center gap-2 whitespace-nowrap rounded-full border px-4 text-[13px] font-medium transition-colors',
                            on
                              ? 'border-[#187CF4] bg-[#187CF4] text-white'
                              : 'border-border bg-card text-foreground/75 hover:border-[#187CF4]/50 hover:text-foreground'
                          )}
                        >
                          {c ?? 'All'}
                          <span
                            className={cn(
                              'rounded-full px-1.5 text-[11px] leading-[18px] tabular-nums',
                              on ? 'bg-white/20 text-white' : 'bg-[#187CF4]/[0.08] text-[#1366D6] dark:text-[#9BD0FF]'
                            )}
                          >
                            {count}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                  {category && !categoryCounts.slice(0, TOP_CATEGORIES).some(([c]) => c === category) ? (
                    <li>
                      <button
                        type="button"
                        aria-pressed
                        onClick={() => pickCategory(null, 'pills')}
                        className="inline-flex h-9 items-center gap-2 whitespace-nowrap rounded-full border border-[#187CF4] bg-[#187CF4] px-4 text-[13px] font-medium text-white"
                      >
                        {category} <span aria-hidden>×</span>
                      </button>
                    </li>
                  ) : null}
                  {categoryCounts.length > TOP_CATEGORIES ? (
                    <li>
                      <a
                        href="#categories"
                        className="inline-flex h-9 items-center whitespace-nowrap rounded-full border border-dashed border-[#187CF4]/40 px-4 text-[13px] font-medium text-[#1366D6] transition-colors hover:border-[#187CF4] dark:text-[#7FB8FF]"
                      >
                        All {categoryCounts.length} categories
                      </a>
                    </li>
                  ) : null}
                </ul>
              </nav>
            ) : null}

            {!loading && !error ? (
              <div className="mt-6 flex items-center justify-between gap-3 border-t border-border pt-4">
                <p className="text-sm text-muted-foreground">
                  <span className="font-medium text-foreground tabular-nums">{filtered.length}</span> {filtered.length === 1 ? 'server' : 'servers'}
                  {category ? (
                    <>
                      {' '}in <span className="text-foreground">{category}</span>
                    </>
                  ) : null}
                </p>
                {category || search ? (
                  <button
                    type="button"
                    onClick={() => {
                      setSearch('');
                      pickCategory(null, 'pills');
                    }}
                    className="text-sm font-medium text-[#1366D6] hover:underline dark:text-[#7FB8FF]"
                  >
                    Clear filters
                  </button>
                ) : null}
              </div>
            ) : null}

            {loading ? (
              <div className="flex items-center justify-center py-24">
                <Loader2 className="h-8 w-8 animate-spin text-[#1366D6]" />
              </div>
            ) : error ? (
              <p className="py-8 text-center text-amber-600 dark:text-amber-400">Failed to load servers. {error}</p>
            ) : null}

            <div
              className={cn('mt-6', viewMode === 'grid' ? 'grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3' : 'flex flex-col gap-3')}
              style={loading ? { display: 'none' } : undefined}
            >
              {shown.map((template) =>
                viewMode === 'grid' ? (
                  <Link
                    key={template.slug}
                    href={`/templates/${template.slug}`}
                    className={cn(plainCard, 'group flex min-h-[15rem] flex-col gap-4 rounded-2xl p-6 transition-all hover:-translate-y-0.5 hover:border-[#187CF4]/40')}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <CardTitle>{template.name}</CardTitle>
                      <Logo t={template} />
                    </div>
                    <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">{template.description}</p>
                    <div className="mt-auto flex items-center justify-between gap-2">
                      <div className="flex min-w-0 items-center gap-1">
                        <span className="truncate text-xs text-muted-foreground">{template.url.replace(/^https?:\/\//, '')}</span>
                        <CopyButton url={template.url} />
                      </div>
                      <ChevronRight className="h-5 w-5 shrink-0 text-[#1366D6] transition-transform group-hover:translate-x-0.5 dark:text-[#7FB8FF]" />
                    </div>
                    <Categories cats={template.categories} />
                  </Link>
                ) : (
                  <Link
                    key={template.slug}
                    href={`/templates/${template.slug}`}
                    className={cn(plainCard, 'group flex flex-col gap-4 rounded-2xl p-4 transition-colors hover:border-[#187CF4]/40 sm:flex-row sm:items-center sm:gap-6 sm:p-5')}
                  >
                    <Logo t={template} size="lg" />
                    <div className="min-w-0 flex-1">
                      <CardTitle>{template.name}</CardTitle>
                      <p className="truncate text-sm text-muted-foreground">{template.description}</p>
                      <div className="mt-1 flex items-center gap-1">
                        <span className="truncate text-xs text-muted-foreground">{template.url.replace(/^https?:\/\//, '')}</span>
                        <CopyButton url={template.url} small />
                      </div>
                    </div>
                    <div className="shrink-0">
                      <Categories cats={template.categories} />
                    </div>
                    <ChevronRight className="hidden h-5 w-5 shrink-0 text-[#1366D6] sm:block dark:text-[#7FB8FF]" />
                  </Link>
                )
              )}
            </div>

            {filtered.length > shown.length ? (
              <div className="mt-8 flex justify-center">
                <button type="button" onClick={() => setVisible((v) => v + PAGE_SIZE)} className={ghostBtn}>
                  Show more ({filtered.length - shown.length} left)
                </button>
              </div>
            ) : null}

            {filtered.length === 0 && !loading && !error ? <p className="py-12 text-center text-muted-foreground">No servers match your search.</p> : null}

            {/* Every category, at the bottom of the directory */}
            {categoryCounts.length > 0 ? (
              <div id="categories" className="mt-20 scroll-mt-28 border-t border-border pt-14">
                <Eyebrow>Browse by category</Eyebrow>
                <Heading size="md" className="mt-3">
                  {categoryCounts.length} categories, {templates.length} servers
                </Heading>
                <ul className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
                  {categoryCounts.map(([c, n]) => (
                    <li key={c}>
                      <button
                        type="button"
                        onClick={() => pickCategory(c, 'browse')}
                        className={cn(
                          'flex h-11 w-full items-center justify-between gap-3 rounded-full border px-4 text-left text-sm transition-colors',
                          category === c
                            ? 'border-[#187CF4] bg-[#187CF4]/10 text-[#1366D6] dark:text-[#9BD0FF]'
                            : 'border-border bg-card text-foreground/85 hover:border-[#187CF4]/50'
                        )}
                      >
                        <span className="truncate">{c}</span>
                        <span className="shrink-0 rounded-full bg-[#187CF4]/[0.08] px-2 text-[11px] leading-[20px] tabular-nums text-[#1366D6] dark:text-[#9BD0FF]">{n}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            <div className={cn('mt-16 grid grid-cols-1 items-center gap-8 rounded-2xl p-7 sm:p-10 lg:grid-cols-[1.4fr_1fr]', BLUE_WASHES[2])}>
              <div>
                <Heading size="md">Need an MCP server boilerplate instead?</Heading>
                <Lead className="mt-4 max-w-2xl">
                  These listings help you connect to existing MCP servers. To build your own TypeScript MCP server, use the NitroStack SDK to scaffold a project,
                  define tools with typed schemas, and run it locally with hot reload.
                </Lead>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <Link href="/sdk" className={primaryBtn}>
                    Build with the TypeScript SDK
                  </Link>
                  <Link href="/studio" className={ghostBtn}>
                    Test a server in NitroStudio
                  </Link>
                </div>
              </div>
              <div className="hidden aspect-[5/3] overflow-hidden rounded-xl lg:block">
                <ProductArt kind="sdk" />
              </div>
            </div>
          </Container>
        </Section>
      </main>
    </PageShell>
  );
}
