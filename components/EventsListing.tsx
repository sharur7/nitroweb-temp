'use client';

import React, { useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Calendar, ChevronLeft, ChevronRight, MapPin, Monitor, Search, X } from 'lucide-react';
import { urlFor } from '@/sanity/lib/client';
import { GradientTitle, glassControl, surface, surfaceHover } from '@/components/landing/surfaces';
import { track } from '@/lib/posthog';
import type { SanityEvent } from '@/lib/events';

/*
 * Events listing in the Blog page's design: title, filter pills and search,
 * one large featured card, then a three-column grid of cards with pagination.
 */

const GRID_PAGE_SIZE = 9;

type Filter = 'all' | 'upcoming' | 'past' | 'offline' | 'online';
const FILTERS: { key: Filter; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'upcoming', label: 'Upcoming' },
  { key: 'past', label: 'Past' },
  { key: 'offline', label: 'In person' },
  { key: 'online', label: 'Online' },
];

export type FeaturedPromo = {
  href: string;
  badge: string;
  title: string;
  body: string;
  cta: string;
};

// Formatted in UTC so the server render and the browser agree (no hydration mismatch).
const dayFmt = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
const timeFmt = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', timeZone: 'UTC' });

function eventWhen(event: SanityEvent): string {
  const start = new Date(event.startDate);
  const showTime = start.getUTCMinutes() === 0 || start.getUTCMinutes() === 30;
  const fmt = (d: Date) => (showTime ? `${dayFmt.format(d)} · ${timeFmt.format(d)}` : dayFmt.format(d));
  if (!event.endDate) return fmt(start);
  const end = new Date(event.endDate);
  if (dayFmt.format(start) === dayFmt.format(end)) return showTime ? `${fmt(start)} to ${timeFmt.format(end)}` : fmt(start);
  return `${fmt(start)} to ${fmt(end)}`;
}

const eventHref = (e: SanityEvent) => `/events/${e.slug.current}`;

function Kind({ event }: { event: SanityEvent }) {
  const online = event.eventType === 'online';
  const Icon = online ? Monitor : MapPin;
  return (
    <span className="inline-flex min-w-0 items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.12em] text-[#187CF4] dark:text-[#7FB8FF]">
      <Icon className="size-3 shrink-0" aria-hidden />
      <span className="shrink-0">{online ? 'Online' : 'In person'}</span>
      {event.venue ? (
        <>
          <span aria-hidden>·</span>
          <span className="truncate">{event.venue}</span>
        </>
      ) : null}
    </span>
  );
}

function ImageFrame({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-[14px] bg-slate-100 ring-1 ring-inset ring-black/5 dark:bg-[#0E0F14] dark:ring-white/[0.06] ${className}`}>
      {children}
    </div>
  );
}

function Cover({ event, sizes, priority }: { event: SanityEvent; sizes: string; priority?: boolean }) {
  const src = event.mainImage?.asset ? urlFor(event.mainImage).width(1200).auto('format').url() : null;
  if (src) {
    return (
      <Image
        src={src}
        alt={event.mainImage?.alt || event.title}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
      />
    );
  }
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(circle_at_30%_20%,rgba(24,124,244,0.28),transparent_60%),linear-gradient(180deg,#17181F,#0E0F14)]">
      <span className="font-poppins text-3xl font-medium text-white/80">{dayFmt.format(new Date(event.startDate)).replace(/, \d{4}$/, '')}</span>
    </div>
  );
}

function FeaturedEvent({ event, upcoming }: { event: SanityEvent; upcoming: boolean }) {
  return (
    <article className={`group relative grid overflow-hidden rounded-[22px] p-2 md:grid-cols-[1.4fr_1fr] ${surface} ${surfaceHover}`}>
      <ImageFrame className="aspect-[1200/630] md:aspect-auto md:min-h-[340px]">
        <Cover event={event} sizes="(min-width: 768px) 60vw, 100vw" priority />
      </ImageFrame>
      <div className="relative flex flex-col justify-center px-5 py-7 md:px-9 md:py-8">
        <span className={`inline-flex w-fit items-center gap-2 rounded-full px-3 py-1 text-[11.5px] font-medium text-foreground/85 ${glassControl}`}>
          <span className="size-1.5 rounded-full bg-[#05A3FD] shadow-[0_0_8px_rgba(5,163,253,0.9)]" />
          {upcoming ? 'Next up' : 'Latest'}
        </span>
        <div className="mt-5">
          <Kind event={event} />
        </div>
        <h2 className="mt-3 text-[24px]! font-medium! leading-[1.3]! tracking-[-0.02em]! text-foreground text-pretty">
          <Link
            href={eventHref(event)}
            onClick={() => track('event_card_clicked', { event_slug: event.slug.current, position: 'featured' })}
            className="after:absolute after:inset-0 after:content-[''] focus-visible:underline focus-visible:outline-none"
          >
            {event.title}
          </Link>
        </h2>
        {event.excerpt ? <p className="mt-4 line-clamp-3 text-[14.5px] leading-[1.7] text-muted-foreground">{event.excerpt}</p> : null}
        <div className="mt-8 flex items-center justify-between gap-4 border-t border-foreground/[0.07] pt-5">
          <span className="inline-flex min-w-0 items-center gap-1.5 text-[12.5px] text-muted-foreground">
            <Calendar className="size-3.5 shrink-0" aria-hidden />
            <span className="truncate tabular-nums">{eventWhen(event)}</span>
          </span>
          <span className="inline-flex shrink-0 items-center gap-1.5 text-[13px] font-medium text-[#187CF4] dark:text-[#05A3FD]">
            Event details
            <ArrowRight aria-hidden className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </article>
  );
}

function PromoCard({ promo }: { promo: FeaturedPromo }) {
  return (
    <Link
      href={promo.href}
      className={`group relative flex flex-col gap-6 overflow-hidden rounded-[22px] p-7 sm:flex-row sm:items-center sm:justify-between sm:p-10 ${surface} ${surfaceHover}`}
    >
      <span aria-hidden className="pointer-events-none absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#05A3FD]/70 to-transparent" />
      <div className="relative">
        <span className={`inline-flex w-fit items-center gap-2 rounded-full px-3 py-1 text-[11.5px] font-medium text-foreground/85 ${glassControl}`}>
          <span className="size-1.5 rounded-full bg-[#05A3FD] shadow-[0_0_8px_rgba(5,163,253,0.9)]" />
          {promo.badge}
        </span>
        <h2 className="mt-5 font-poppins text-[26px]! font-medium! leading-tight! tracking-[-0.02em]! text-foreground">{promo.title}</h2>
        <p className="mt-2 max-w-xl text-[14.5px] leading-[1.7] text-muted-foreground">{promo.body}</p>
      </div>
      <span className="relative inline-flex h-11 shrink-0 items-center gap-2 self-start rounded-full bg-[#187CF4] px-6 text-sm font-medium text-white shadow-[0_10px_30px_-10px_rgba(24,124,244,0.85)] transition-colors group-hover:bg-[#1565D8] sm:self-auto">
        {promo.cta} <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </span>
    </Link>
  );
}

function EventCard({ event, upcoming }: { event: SanityEvent; upcoming: boolean }) {
  return (
    <article
      className={`group relative flex flex-col overflow-hidden rounded-[20px] p-2 hover:-translate-y-1 motion-reduce:hover:translate-y-0 ${surface} ${surfaceHover}`}
    >
      <ImageFrame className="aspect-[1200/630]">
        <Cover event={event} sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw" />
        {upcoming ? (
          <span className="absolute left-3 top-3 rounded-full bg-[#187CF4] px-2.5 py-0.5 text-[11px] font-medium text-white shadow">Upcoming</span>
        ) : null}
      </ImageFrame>
      <div className="relative flex flex-1 flex-col px-4 pb-4 pt-5">
        <Kind event={event} />
        <h3 className="mt-3 line-clamp-3 text-[16px]! font-medium! leading-[1.4]! tracking-[-0.01em]! text-foreground text-pretty">
          <Link
            href={eventHref(event)}
            onClick={() => track('event_card_clicked', { event_slug: event.slug.current, position: 'grid' })}
            className="after:absolute after:inset-0 after:content-[''] focus-visible:underline focus-visible:outline-none"
          >
            {event.title}
          </Link>
        </h3>
        {event.excerpt ? <p className="mt-3 line-clamp-2 text-[13.5px] leading-[1.65] text-muted-foreground">{event.excerpt}</p> : null}
        <div className="mt-auto pt-6">
          <div className="flex items-center justify-between gap-3 border-t border-foreground/[0.07] pt-4">
            <span className="inline-flex min-w-0 items-center gap-1.5 text-[12.5px] text-muted-foreground">
              <Calendar className="size-3.5 shrink-0" aria-hidden />
              <span className="truncate tabular-nums">{eventWhen(event)}</span>
            </span>
            <span className="flex size-7 shrink-0 items-center justify-center rounded-full border border-foreground/[0.08] text-muted-foreground transition-all duration-300 group-hover:border-[#187CF4]/50 group-hover:bg-[#187CF4] group-hover:text-white">
              <ArrowUpRight aria-hidden className="size-3.5" />
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}

function Pagination({ page, total, onChange }: { page: number; total: number; onChange: (p: number) => void }) {
  const base = `inline-flex h-10 min-w-10 items-center justify-center rounded-full px-3 text-[13px] font-medium transition-colors ${glassControl}`;
  const idle = 'text-muted-foreground hover:text-foreground';
  return (
    <nav aria-label="Events pagination" className="mt-16 flex items-center justify-center gap-1.5">
      <button type="button" onClick={() => onChange(page - 1)} disabled={page === 1} className={`${base} ${idle} gap-1 disabled:pointer-events-none disabled:opacity-35`}>
        <ChevronLeft aria-hidden className="size-4" />
        <span className="hidden sm:inline">Newer</span>
      </button>
      {Array.from({ length: total }, (_, i) => i + 1).map((n) => (
        <button
          key={n}
          type="button"
          onClick={() => onChange(n)}
          aria-current={n === page ? 'page' : undefined}
          className={`${base} ${n === page ? 'border-[#187CF4]/50! text-[#187CF4] dark:bg-[#187CF4]/[0.12]! dark:text-white' : idle}`}
        >
          {n}
        </button>
      ))}
      <button type="button" onClick={() => onChange(page + 1)} disabled={page === total} className={`${base} ${idle} gap-1 disabled:pointer-events-none disabled:opacity-35`}>
        <span className="hidden sm:inline">Older</span>
        <ChevronRight aria-hidden className="size-4" />
      </button>
    </nav>
  );
}

function HostWithUs() {
  return (
    <section className={`relative mt-16 overflow-hidden rounded-[22px] px-6 py-12 text-center md:mt-20 md:py-14 ${surface}`}>
      <span aria-hidden className="pointer-events-none absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#05A3FD]/70 to-transparent" />
      <span aria-hidden className="pointer-events-none absolute left-1/2 top-0 h-44 w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#187CF4]/20 blur-[90px] dark:bg-[#187CF4]/25" />
      <h2 className="relative text-[24px]! font-medium! leading-[1.2]! tracking-[-0.02em]! text-foreground">Host an MCP event with us</h2>
      <p className="relative mx-auto mt-3 max-w-md text-[14px] leading-[1.6] text-muted-foreground">
        Running a meetup, workshop, or hackathon on agents and MCP? We bring speakers, credits, and a NitroStack demo.
      </p>
      <div className="relative mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <Link href="/contact" className="inline-flex h-11 items-center rounded-full bg-[#187CF4] px-6 text-sm font-medium text-white shadow-[0_10px_30px_-10px_rgba(24,124,244,0.85)] transition-colors hover:bg-[#1565D8]">
          Partner with us
        </Link>
        <a
          href="https://discord.gg/QkYesRzU4r"
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex h-11 items-center rounded-full px-6 text-sm font-medium text-foreground transition-colors hover:text-[#187CF4] ${glassControl}`}
        >
          Join the Discord
        </a>
      </div>
    </section>
  );
}

export function EventsListing({ upcoming, past, promo }: { upcoming: SanityEvent[]; past: SanityEvent[]; promo?: FeaturedPromo }) {
  const [filter, setFilter] = useState<Filter>('all');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const resultsRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  const upcomingIds = useMemo(() => new Set(upcoming.map((e) => e._id)), [upcoming]);
  // Upcoming soonest first, then past most recent first.
  const all = useMemo(
    () => [
      ...[...upcoming].sort((a, b) => +new Date(a.startDate) - +new Date(b.startDate)),
      ...[...past].sort((a, b) => +new Date(b.startDate) - +new Date(a.startDate)),
    ],
    [upcoming, past]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return all.filter((e) => {
      if (filter === 'upcoming' && !upcomingIds.has(e._id)) return false;
      if (filter === 'past' && upcomingIds.has(e._id)) return false;
      if ((filter === 'online' || filter === 'offline') && e.eventType !== filter) return false;
      if (!q) return true;
      return [e.title, e.excerpt, e.venue].some((s) => s?.toLowerCase().includes(q));
    });
  }, [all, filter, query, upcomingIds]);

  const isDefaultView = filter === 'all' && !query.trim();
  // With nothing upcoming, the promo takes the featured slot instead of a past event.
  const showPromo = isDefaultView && upcoming.length === 0 && Boolean(promo);
  const featured = isDefaultView && !showPromo && filtered.length > 1 ? filtered[0] : null;
  const gridEvents = featured ? filtered.slice(1) : filtered;
  const totalPages = Math.max(1, Math.ceil(gridEvents.length / GRID_PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageEvents = gridEvents.slice((currentPage - 1) * GRID_PAGE_SIZE, currentPage * GRID_PAGE_SIZE);
  const showFeatured = currentPage === 1 && featured;

  const goToPage = (n: number) => {
    const next = Math.min(Math.max(1, n), totalPages);
    if (next === currentPage) return;
    setPage(next);
    const top = (resultsRef.current?.getBoundingClientRect().top ?? 0) + window.scrollY - 120;
    window.scrollTo({ top, behavior: 'smooth' });
  };

  const pillClass = (active: boolean) =>
    `inline-flex h-10 items-center whitespace-nowrap rounded-full px-5 text-[13px] font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#187CF4] ${glassControl} ${
      active
        ? 'border-[#187CF4]/50! text-[#187CF4] dark:border-[#187CF4]/50! dark:bg-[#187CF4]/[0.12]! dark:text-white shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12),0_0_20px_-6px_rgba(24,124,244,0.65)]!'
        : 'text-muted-foreground hover:text-foreground dark:hover:border-white/20 dark:hover:bg-white/[0.07]'
    }`;

  return (
    <>
      <header className="relative">
        <GradientTitle>Events</GradientTitle>
        <p className="mt-5 max-w-xl font-poppins text-[15px] leading-relaxed text-muted-foreground">
          Workshops, talks, buildathons, and meetups on Model Context Protocol, with upcoming events first.
        </p>
        <div className="mt-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between md:gap-8">
          <nav aria-label="Event filters" className="-mx-2 -my-3 overflow-x-auto px-2 py-3 [scrollbar-width:none]">
            <ul className="flex items-center gap-2">
              {FILTERS.map((f) => (
                <li key={f.key}>
                  <button
                    type="button"
                    aria-pressed={filter === f.key}
                    onClick={() => {
                      setFilter(f.key);
                      setPage(1);
                      track('events_filter_clicked', { filter: f.key });
                    }}
                    className={pillClass(filter === f.key)}
                  >
                    {f.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
          <div className="group/search relative w-full shrink-0 md:w-72">
            <span
              aria-hidden
              className="pointer-events-none absolute -inset-px rounded-full bg-gradient-to-r from-[#187CF4]/35 via-[#05A3FD]/20 to-[#187CF4]/35 opacity-50 blur-md transition-opacity duration-300 group-focus-within/search:opacity-90"
            />
            <div className="relative">
              <Search aria-hidden className="pointer-events-none absolute left-4 top-1/2 z-10 size-4 -translate-y-1/2 text-[#187CF4]/80 dark:text-[#05A3FD]/80" />
              <input
                ref={searchRef}
                type="search"
                placeholder="Search events"
                aria-label="Search events"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setPage(1);
                }}
                className={`block h-10 w-full rounded-full pl-11 pr-11 text-[13px] text-foreground transition-all placeholder:text-muted-foreground/70 focus:outline-none [&::-webkit-search-cancel-button]:hidden ${glassControl} border-[#187CF4]/30! focus:border-[#187CF4]/60! dark:border-[#187CF4]/25! dark:focus:border-[#187CF4]/60!`}
              />
              {query ? (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => {
                    setQuery('');
                    searchRef.current?.focus();
                  }}
                  className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full p-1 text-muted-foreground hover:text-foreground"
                >
                  <X className="size-3.5" />
                </button>
              ) : null}
            </div>
          </div>
        </div>
      </header>

      <div ref={resultsRef}>
        {/* With nothing upcoming, the featured slot promotes the current buildathon. */}
        {showPromo && currentPage === 1 && promo ? (
          <section aria-label="Featured" className="mt-12 md:mt-14">
            <PromoCard promo={promo} />
          </section>
        ) : null}

        {filtered.length > 0 ? (
          <>
            {showFeatured ? (
              <section aria-label="Featured event" className="mt-12 md:mt-14">
                <FeaturedEvent event={featured} upcoming={upcomingIds.has(featured._id)} />
              </section>
            ) : null}
            {pageEvents.length > 0 ? (
              <section aria-label="All events" className={showFeatured ? 'mt-14 md:mt-16' : 'mt-12 md:mt-14'}>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
                  {pageEvents.map((e) => (
                    <EventCard key={e._id} event={e} upcoming={upcomingIds.has(e._id)} />
                  ))}
                </div>
              </section>
            ) : null}
            {totalPages > 1 ? <Pagination page={currentPage} total={totalPages} onChange={goToPage} /> : null}
          </>
        ) : (
          <div className={`mt-14 rounded-[22px] px-6 py-20 text-center ${surface}`}>
            <p className="text-[15px] text-muted-foreground">
              {query.trim() ? 'No events match your search.' : filter === 'upcoming' ? 'No upcoming events right now. New ones are on the way.' : 'No events here yet.'}
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setFilter('all');
                setPage(1);
              }}
              className="mt-4 text-sm font-medium text-[#187CF4] hover:underline dark:text-[#05A3FD]"
            >
              View all events
            </button>
          </div>
        )}
      </div>

      <HostWithUs />
    </>
  );
}
