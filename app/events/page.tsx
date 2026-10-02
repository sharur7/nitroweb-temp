import type { Metadata } from 'next';
import { client } from '@/sanity/lib/client';
import { eventsQuery } from '@/sanity/queries';
import PageShell from '@/components/PageShell';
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
    <PageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <main className="pb-20 pt-32">
        <div className="container mx-auto mb-16 px-4 text-center">
          <span className="mb-6 inline-block rounded-full border border-border bg-muted/70 px-4 py-1.5 font-poppins text-sm font-medium text-foreground/70">
            Events
          </span>
          <h1 className="text-hero-gradient mx-auto mb-6 max-w-4xl font-poppins text-4xl font-bold leading-[1.1] tracking-[-0.04em] md:text-6xl">
            NitroStack events
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-foreground/50">
            Workshops, talks, and meetups on Model Context Protocol — grouped by month, with upcoming
            events first.
          </p>
        </div>
        <div className="container mx-auto max-w-7xl px-4">
          <EventsListing upcoming={upcoming} past={past} />
        </div>
      </main>
    </PageShell>
  );
}
