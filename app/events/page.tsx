import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { client } from '@/sanity/lib/client';
import { eventsQuery } from '@/sanity/queries';
import PageShell from '@/components/PageShell';
import { BlogBackdrop, GradientTitle, TopGlow, glassControl, surface, surfaceHover } from '@/components/landing/surfaces';
import { EventsListing } from '@/components/EventsListing';
import { splitEventsByDate, type SanityEvent } from '@/lib/events';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'NitroStack Events — Upcoming MCP Meetups, Workshops & Talks',
  description:
    'Upcoming and past NitroStack events. Join workshops, talks, and meetups on Model Context Protocol, MCP servers, and agentic AI.',
  keywords: [
    'NitroStack events',
    'MCP meetup',
    'MCP workshop',
    'Model Context Protocol events',
    'NitroStack talks',
  ],
  alternates: {
    canonical: 'https://nitrostack.ai/events',
  },
  openGraph: {
    title: 'NitroStack Events — Upcoming MCP Meetups & Workshops',
    description:
      'See upcoming and past NitroStack events on Model Context Protocol and agentic AI.',
    type: 'website',
    url: 'https://nitrostack.ai/events',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'NitroStack events' }],
  },
};

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'NitroStack Events',
  description:
    'Upcoming and past NitroStack events on Model Context Protocol, MCP servers, and agentic AI.',
  url: 'https://nitrostack.ai/events',
  publisher: {
    '@type': 'Organization',
    name: 'NitroStack',
    url: 'https://nitrostack.ai',
  },
};

export default async function EventsPage() {
  const events = ((await client.fetch(eventsQuery).catch(() => [])) ?? []) as SanityEvent[];
  const { upcoming, past } = splitEventsByDate(events);

  return (
    <PageShell navVariant="enterprise" footerVariant="landing">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <main className="relative isolate overflow-hidden pb-28 pt-36 md:pb-36 md:pt-44">
        <BlogBackdrop />
        <div className="mx-auto w-full max-w-[1160px] px-5 sm:px-8">
          <header>
            <GradientTitle>Events</GradientTitle>
            <p className="mt-5 max-w-xl font-poppins text-[15px] leading-relaxed text-muted-foreground">
              Workshops, talks, and meetups on Model Context Protocol, grouped by month with upcoming events first.
            </p>
          </header>
          <Link
            href="/hackathon/quad"
            className={`group relative mb-16 mt-10 flex flex-col gap-6 overflow-hidden rounded-[22px] p-7 sm:flex-row sm:items-center sm:justify-between sm:p-10 ${surface} ${surfaceHover}`}
          >
            <TopGlow />
            <div className="relative">
              <span className={`inline-flex w-fit items-center gap-2 rounded-full px-3 py-1 text-[11.5px] font-medium text-foreground/85 ${glassControl}`}>
                <span className="size-1.5 rounded-full bg-[#05A3FD] shadow-[0_0_8px_rgba(5,163,253,0.9)]" />
                Featured buildathon · 24–26 November 2026
              </span>
              <h2 className="mt-5 font-poppins text-[26px]! font-medium! leading-tight! tracking-[-0.02em]! text-foreground">Quad × NitroStack</h2>
              <p className="mt-2 max-w-xl text-[14.5px] leading-[1.7] text-muted-foreground">Reimagine a familiar product with MCP. Three days, solo builders, and one working project to show the world.</p>
            </div>
            <span className="relative inline-flex h-11 shrink-0 items-center gap-2 self-start rounded-full bg-[#187CF4] px-6 text-sm font-medium text-white shadow-[0_10px_30px_-10px_rgba(24,124,244,0.85)] transition-colors group-hover:bg-[#1565D8] sm:self-auto">
              Explore the buildathon <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
          </Link>
          <EventsListing upcoming={upcoming} past={past} />
        </div>
      </main>
    </PageShell>
  );
}
