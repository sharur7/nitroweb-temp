import Image from 'next/image';
import Link from 'next/link';
import { format } from 'date-fns';
import { PortableText } from '@portabletext/react';
import { ArrowLeft, Calendar, ChevronRight, MapPin, Monitor } from 'lucide-react';
import { urlFor } from '@/sanity/lib/client';
import { storyPortableTextComponents } from '@/components/story-portable-text';
import type { SanityEvent } from '@/lib/events';

export function EventArticle({ event }: { event: SanityEvent }) {
  const metaDescription = event.seo?.metaDescription || event.excerpt;
  const ogImage = event.seo?.ogImage || event.mainImage;
  const ogImageUrl =
    ogImage && typeof ogImage === 'object'
      ? urlFor(ogImage).width(1200).height(630).url()
      : undefined;
  const isOnline = event.eventType === 'online';

  return (
    <>
      <section className="relative min-w-0 border-b border-border pb-12 pt-28">
        <div className="mx-auto w-full min-w-0 max-w-4xl px-4 sm:px-6">
          <nav className="mb-8 flex flex-wrap items-center gap-2 text-sm text-foreground/40">
            <Link href="/" className="transition-colors hover:text-foreground">
              Home
            </Link>
            <ChevronRight className="h-4 w-4 shrink-0" />
            <Link href="/events" className="transition-colors hover:text-foreground">
              Events
            </Link>
            <ChevronRight className="h-4 w-4 shrink-0" />
            <span className="max-w-[min(100%,220px)] truncate text-foreground/60">{event.title}</span>
          </nav>

          <header className="text-center">
            <div className="mb-4 flex flex-wrap items-center justify-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-signal-blue/20 px-3 py-1 text-xs font-semibold text-signal-blue">
                {isOnline ? <Monitor className="h-3 w-3" /> : <MapPin className="h-3 w-3" />}
                {isOnline ? 'Online' : 'Offline'}
              </span>
            </div>
            <h1 className="mb-6 break-words font-poppins text-3xl! font-normal! leading-tight! tracking-[-0.03em]! text-foreground md:text-4xl! lg:text-5xl!">
              {event.title}
            </h1>
            {event.excerpt ? (
              <p className="mx-auto mb-6 max-w-2xl text-lg leading-relaxed text-foreground/50">
                {event.excerpt}
              </p>
            ) : null}
            <div className="flex flex-col items-center gap-2 text-sm text-foreground/50">
              <p className="inline-flex items-center gap-2">
                <Calendar className="h-4 w-4" aria-hidden />
                <time dateTime={event.startDate}>
                  {format(new Date(event.startDate), 'EEEE, d MMMM yyyy · h:mm a')}
                </time>
                {event.endDate ? (
                  <span>– {format(new Date(event.endDate), 'd MMM yyyy · h:mm a')}</span>
                ) : null}
              </p>
              {event.venueUrl ? (
                <a
                  href={event.venueUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-signal-blue hover:underline"
                >
                  {event.venue}
                </a>
              ) : (
                <p>{event.venue}</p>
              )}
            </div>
          </header>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Event',
            name: event.title,
            description: metaDescription,
            image: ogImageUrl,
            startDate: event.startDate,
            endDate: event.endDate,
            eventAttendanceMode: isOnline
              ? 'https://schema.org/OnlineEventAttendanceMode'
              : 'https://schema.org/OfflineEventAttendanceMode',
            location: isOnline
              ? { '@type': 'VirtualLocation', url: event.venueUrl || 'https://nitrostack.ai/events' }
              : { '@type': 'Place', name: event.venue, url: event.venueUrl },
            organizer: {
              '@type': 'Organization',
              name: 'NitroStack',
              url: 'https://nitrostack.ai',
            },
          }),
        }}
      />

      <article className="mx-auto w-full min-w-0 max-w-4xl px-4 py-12 sm:px-6">
        {event.mainImage?.asset ? (
          <div className="relative mb-10 aspect-[1200/630] w-full overflow-hidden rounded-xl border border-border">
            <Image
              src={urlFor(event.mainImage).width(1200).auto('format').url()}
              alt={event.mainImage.alt || event.title}
              fill
              className="object-cover"
              priority
            />
          </div>
        ) : null}

        {event.body ? (
          <div className="min-w-0 max-w-none break-words text-left [&_ol]:break-words [&_ul]:break-words">
            <PortableText value={event.body as never} components={storyPortableTextComponents} />
          </div>
        ) : null}

        <div className="mt-12 border-t border-border pt-8 text-center sm:text-left">
          <Link
            href="/events"
            className="inline-flex items-center gap-2 text-sm font-medium text-signal-blue transition-all hover:gap-3"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to all events
          </Link>
        </div>
      </article>
    </>
  );
}
