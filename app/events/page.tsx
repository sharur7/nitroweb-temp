import type { Metadata } from 'next';
import { client } from '@/sanity/lib/client';
import { eventsQuery } from '@/sanity/queries';
import PageShell from '@/components/PageShell';
import { BlogBackdrop } from '@/components/landing/surfaces';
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

/** Only what the listing cards need, so the client payload stays small. */
const toCard = (e: SanityEvent): SanityEvent => ({
  _id: e._id,
  title: e.title,
  slug: e.slug,
  excerpt: e.excerpt,
  mainImage: e.mainImage,
  eventType: e.eventType,
  venue: e.venue,
  startDate: e.startDate,
  endDate: e.endDate,
});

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
          <EventsListing
            upcoming={upcoming.map(toCard)}
            past={past.map(toCard)}
            promo={{
              href: '/hackathon/quad',
              badge: 'Featured buildathon · 24–26 November 2026',
              title: 'Quad × NitroStack',
              body: 'Reimagine a familiar product with MCP. Three days, solo builders, and one working project to show the world.',
              cta: 'Explore the buildathon',
            }}
          />
        </div>
      </main>
    </PageShell>
  );
}
