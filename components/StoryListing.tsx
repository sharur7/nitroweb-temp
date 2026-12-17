'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ArrowUpRight, Search, X } from 'lucide-react';
import { urlFor } from '@/sanity/lib/client';
import { getYouTubeVideoId } from '@/lib/youtube';
import { storyHref, type StoryCollection, type StoryPreview } from '@/lib/sanity-stories';
import { SKY } from '@/components/landing/GlassOrb';
import { Eyebrow, Heading, Lead, ghostBtn, glowCard, plainCard } from '@/components/landing/primitives';
import { track } from '@/lib/posthog';
import { cn } from '@/lib/utils';

/*
 * Listing for Use cases and Customers, in the landing design: aligned search
 * and filter pills (same toolbar as Templates), one featured story, then an
 * even three-column grid.
 */

const TOP_FILTERS = 8;
const PAGE_SIZE = 12;

function coverUrl(item: StoryPreview, square: boolean): string | null {
  if (item.mainImage?.asset) {
    return square ? urlFor(item.mainImage).width(900).height(900).url() : urlFor(item.mainImage).width(1200).auto('format').url();
  }
  const videoId = item.mainVideoLink ? getYouTubeVideoId(item.mainVideoLink) : null;
  return videoId ? `https://img.youtube.com/vi/${videoId}/hqdefault.jpg` : null;
}

/**
 * Topics inferred from a story's title and summary. Used only when the CMS has
 * no categories or tags for a story, so the filters are still useful.
 */
const TOPIC_RULES: [string, RegExp][] = [
  ['Healthcare', /clinic|medical|health|x-ray|patient|drug|heart|meal|lab report|wearable|triage/i],
  ['Security', /secur|threat|spoof|attack|permission|audit|fraud|cryptograph|compliance/i],
  ['DevOps & SRE', /kubernetes|linux|sre\b|devops|cockroach|devtron|troubleshoot|remediation|breaking change|api diff|openapi/i],
  ['Finance & insurance', /bank|financ|insurance|claim|quote|quant|trading|billing|licens/i],
  ['Research & data', /research|literature|review|analytics|report|data|experiment|evidence/i],
  ['Productivity', /email|meeting|task|calendar|content|cms|career|roadmap|property|legal|intake/i],
  ['Industrial', /factory|industrial|inspection|simulation|engineering|space/i],
];

function labelsOf(item: StoryPreview): string[] {
  const fromCms = [...(item.categories?.map((c) => c.title) ?? []), ...(item.tags?.map((t) => t.title) ?? [])].filter(Boolean);
  if (fromCms.length > 0) return fromCms;
  const text = `${item.title} ${item.excerpt ?? ''}`;
  return TOPIC_RULES.filter(([, re]) => re.test(text)).map(([name]) => name);
}

const monthFmt = new Intl.DateTimeFormat('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' });

/** Page header: eyebrow, title, intro, and a small stats panel. */
export function StoryPageHeader({ collection, items }: { collection: StoryCollection; items: StoryPreview[] }) {
  const topics = new Set(items.flatMap(labelsOf)).size;
  const latest = items.map((i) => i.publishedAt).filter(Boolean).sort().at(-1);
  const stats = [
    { value: items.length, label: collection.plural.toLowerCase() },
    topics > 0 ? { value: topics, label: 'topics' } : null,
    latest ? { value: monthFmt.format(new Date(latest)), label: 'latest story' } : { value: 'Live', label: 'in production' },
  ].filter((x): x is { value: string | number; label: string } => x !== null);
  return (
    <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-14">
      <div>
        <Eyebrow>{collection.eyebrow}</Eyebrow>
        <Heading as="h1" size="xl" className="mt-4 text-[2.2rem]! sm:text-[2.8rem]! md:text-[3.1rem]!">
          {collection.listTitle}
        </Heading>
        <Lead className="mt-5 max-w-[60ch]">{collection.listDescription}</Lead>
      </div>
      <div className={cn('rounded-2xl p-3 sm:p-4', SKY)}>
        <ul className={cn('grid gap-2 sm:gap-3', stats.length === 3 ? 'grid-cols-3' : 'grid-cols-2')}>
          {stats.map((s) => (
            <li key={s.label} className="rounded-xl bg-background/90 px-3 py-4 text-center sm:py-5">
              <span className="block text-2xl font-medium tabular-nums text-foreground sm:text-3xl">{s.value}</span>
              <span className="mt-1 block text-xs text-muted-foreground">{s.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Labels({ item, max = 3 }: { item: StoryPreview; max?: number }) {
  const labels = labelsOf(item).slice(0, max);
  if (labels.length === 0) return null;
  return (
    <div className="flex flex-wrap gap-1.5">
      {labels.map((l) => (
        <span key={l} className="rounded-full bg-[#187CF4]/[0.08] px-2.5 py-0.5 text-[11px] text-[#1366D6] dark:bg-white/[0.06] dark:text-[#9BD0FF]">
          {l}
        </span>
      ))}
    </div>
  );
}

function Cover({ item, square, sizes, className }: { item: StoryPreview; square: boolean; sizes: string; className?: string }) {
  const image = coverUrl(item, square);
  return (
    <div className={cn('relative overflow-hidden rounded-xl bg-[#187CF4]/[0.06] dark:bg-white/[0.04]', className)}>
      {image ? (
        <Image src={image} alt={item.mainImage?.alt || item.title} fill sizes={sizes} className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]" />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center text-sm text-muted-foreground">NitroStack</div>
      )}
    </div>
  );
}

function FeaturedStory({ collection, item }: { collection: StoryCollection; item: StoryPreview }) {
  const href = storyHref(collection, item.slug?.current);
  return (
    <Link
      href={href}
      onClick={() => track('story_card_clicked', { collection: collection.basePath, slug: item.slug?.current, position: 'featured' })}
      className={cn(glowCard, 'group grid grid-cols-1 gap-2 rounded-2xl p-2 md:grid-cols-[1.35fr_1fr]')}
    >
      <Cover item={item} square={false} sizes="(min-width: 768px) 60vw, 100vw" className="aspect-[1200/630] md:aspect-auto md:min-h-[320px]" />
      <div className="flex flex-col justify-center px-4 py-6 md:px-8">
        <span className="w-fit rounded-full bg-[#187CF4] px-3 py-0.5 text-[11px] font-medium text-white">Featured</span>
        <h2 className="mt-4 font-poppins text-[1.5rem]! font-medium! leading-snug! tracking-[-0.02em]! text-foreground text-pretty">{item.title}</h2>
        {item.excerpt ? <p className="mt-3 line-clamp-3 text-[15px] leading-relaxed text-muted-foreground">{item.excerpt}</p> : null}
        <div className="mt-5">
          <Labels item={item} />
        </div>
        <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-[#1366D6] dark:text-[#7FB8FF]">
          Read the story <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}

function StoryCard({ collection, item }: { collection: StoryCollection; item: StoryPreview }) {
  const href = storyHref(collection, item.slug?.current);
  const square = collection.imageAspect === 'square';
  return (
    <Link
      href={href}
      onClick={() => track('story_card_clicked', { collection: collection.basePath, slug: item.slug?.current, position: 'grid' })}
      className={cn(plainCard, 'group flex h-full flex-col rounded-2xl p-2 transition-all hover:-translate-y-0.5 hover:border-[#187CF4]/40')}
    >
      <Cover item={item} square={square} sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw" className={square ? 'aspect-square' : 'aspect-[1200/630]'} />
      <div className="flex flex-1 flex-col px-3 pb-3 pt-4">
        <Labels item={item} max={2} />
        <h3 className="mt-3 line-clamp-3 font-poppins text-[1.05rem]! font-medium! leading-snug! text-foreground">{item.title}</h3>
        {item.excerpt ? <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">{item.excerpt}</p> : null}
        <div className="mt-auto pt-5">
          <div className="flex items-center justify-between border-t border-border pt-4">
            <span className="text-sm font-medium text-[#1366D6] dark:text-[#7FB8FF]">Read the story</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors group-hover:border-[#187CF4] group-hover:bg-[#187CF4] group-hover:text-white">
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

export function StoryListing({ collection, items }: { collection: StoryCollection; items: StoryPreview[] }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<string | null>(null);
  const [showAllFilters, setShowAllFilters] = useState(false);
  const [visible, setVisible] = useState(PAGE_SIZE);

  // Every category/tag with how many stories use it, most common first.
  const labelCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const item of items) for (const l of new Set(labelsOf(item))) counts.set(l, (counts.get(l) ?? 0) + 1);
    return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  }, [items]);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return items.filter((item) => {
      if (activeFilter && !labelsOf(item).includes(activeFilter)) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.excerpt?.toLowerCase().includes(q) ||
        item.author?.name.toLowerCase().includes(q) ||
        labelsOf(item).some((l) => l.toLowerCase().includes(q))
      );
    });
  }, [items, searchQuery, activeFilter]);

  const isDefault = !activeFilter && !searchQuery.trim();
  const featured = isDefault && filtered.length > 3 ? filtered[0] : null;
  const grid = (featured ? filtered.slice(1) : filtered).slice(0, visible);
  const remaining = (featured ? filtered.length - 1 : filtered.length) - grid.length;
  const pills = showAllFilters ? labelCounts : labelCounts.slice(0, TOP_FILTERS);

  const pick = (label: string | null) => {
    setActiveFilter(label);
    setVisible(PAGE_SIZE);
    track('story_filter_selected', { collection: collection.basePath, filter: label ?? 'all' });
  };

  if (items.length === 0) {
    return (
      <div className={cn(plainCard, 'rounded-2xl px-6 py-16 text-center')}>
        <p className="text-lg text-muted-foreground">More {collection.plural.toLowerCase()} are on the way.</p>
      </div>
    );
  }

  return (
    <>
      {/* Toolbar: search, then filter pills on the same left edge */}
      <div className="relative">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#1366D6] dark:text-[#7FB8FF]" />
        <input
          type="search"
          aria-label={`Search ${collection.plural.toLowerCase()}`}
          placeholder={`Search ${collection.plural.toLowerCase()} by name, industry, or topic…`}
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            setVisible(PAGE_SIZE);
          }}
          className="h-12 w-full rounded-full border border-border bg-card pl-11 pr-11 text-sm text-foreground placeholder:text-muted-foreground focus:border-[#187CF4] focus:outline-none focus:ring-2 focus:ring-[#187CF4]/20 [&::-webkit-search-cancel-button]:hidden"
        />
        {searchQuery ? (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => setSearchQuery('')}
            className="absolute right-3 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        ) : null}
      </div>

      {labelCounts.length > 0 ? (
        <nav aria-label="Filter by topic" className="-mx-5 mt-4 overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:overflow-visible sm:px-0">
          <ul className="flex w-max items-center gap-2 sm:w-auto sm:flex-wrap">
            {[null, ...pills.map(([l]) => l)].map((l) => {
              const on = activeFilter === l;
              const count = l ? labelCounts.find(([k]) => k === l)?.[1] : items.length;
              return (
                <li key={l ?? 'all'}>
                  <button
                    type="button"
                    aria-pressed={on}
                    onClick={() => pick(on && l ? null : l)}
                    className={cn(
                      'inline-flex h-9 items-center gap-2 whitespace-nowrap rounded-full border px-4 text-[13px] font-medium transition-colors',
                      on ? 'border-[#187CF4] bg-[#187CF4] text-white' : 'border-border bg-card text-foreground/75 hover:border-[#187CF4]/50 hover:text-foreground'
                    )}
                  >
                    {l ?? 'All'}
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
            {labelCounts.length > TOP_FILTERS ? (
              <li>
                <button
                  type="button"
                  onClick={() => setShowAllFilters((v) => !v)}
                  className="inline-flex h-9 items-center whitespace-nowrap rounded-full border border-dashed border-[#187CF4]/40 px-4 text-[13px] font-medium text-[#1366D6] transition-colors hover:border-[#187CF4] dark:text-[#7FB8FF]"
                >
                  {showAllFilters ? 'Fewer topics' : `All ${labelCounts.length} topics`}
                </button>
              </li>
            ) : null}
          </ul>
        </nav>
      ) : null}

      <div className="mt-6 flex items-center justify-between gap-3 border-t border-border pt-4">
        <p className="text-sm text-muted-foreground">
          <span className="font-medium tabular-nums text-foreground">{filtered.length}</span> {filtered.length === 1 ? collection.singular.toLowerCase() : collection.plural.toLowerCase()}
          {activeFilter ? (
            <>
              {' '}in <span className="text-foreground">{activeFilter}</span>
            </>
          ) : null}
        </p>
        {!isDefault ? (
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              pick(null);
            }}
            className="text-sm font-medium text-[#1366D6] hover:underline dark:text-[#7FB8FF]"
          >
            Clear filters
          </button>
        ) : null}
      </div>

      {filtered.length > 0 ? (
        <>
          {featured ? (
            <div className="mt-8">
              <FeaturedStory collection={collection} item={featured} />
            </div>
          ) : null}
          <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {grid.map((item) => (
              <li key={item._id}>
                <StoryCard collection={collection} item={item} />
              </li>
            ))}
          </ul>
          {remaining > 0 ? (
            <div className="mt-10 flex justify-center">
              <button type="button" onClick={() => setVisible((v) => v + PAGE_SIZE)} className={ghostBtn}>
                Show more ({remaining} left)
              </button>
            </div>
          ) : null}
        </>
      ) : (
        <div className={cn(plainCard, 'mt-8 rounded-2xl px-6 py-16 text-center')}>
          <p className="text-muted-foreground">No {collection.plural.toLowerCase()} match your search.</p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              pick(null);
            }}
            className="mt-3 text-sm font-medium text-[#1366D6] hover:underline dark:text-[#7FB8FF]"
          >
            Clear filters
          </button>
        </div>
      )}
    </>
  );
}
