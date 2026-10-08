import Image from 'next/image';
import Link from 'next/link';
import { format } from 'date-fns';
import { ArrowRight, Calendar, MapPin, Monitor } from 'lucide-react';
import { urlFor } from '@/sanity/lib/client';
import {
  groupEventsByMonth,
  type SanityEvent,
} from '@/lib/events';

function formatMonthHeading(monthKey: string): string {
  return format(new Date(`${monthKey}-01T12:00:00`), 'MMMM yyyy');
}

function EventCard({ event }: { event: SanityEvent }) {
  const href = `/events/${event.slug.current}`;
  const image = event.mainImage?.asset
    ? urlFor(event.mainImage).width(800).auto('format').url()
    : null;

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card">
      <Link href={href} className="block shrink-0">
        <div className="aspect-[1200/630] overflow-hidden border-b border-border bg-muted/70">
          {image ? (
            <Image
              src={image}
              alt={event.mainImage?.alt || event.title}
              width={800}
              height={420}
              className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
            />
          ) : (
            <div className="flex h-full min-h-[140px] items-center justify-center text-sm text-foreground/30">
              {format(new Date(event.startDate), 'd MMM')}
            </div>
          )}
        </div>
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-3 flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-foreground/45">
          <span className="inline-flex items-center gap-1">
            {event.eventType === 'online' ? (
              <Monitor className="h-3 w-3" aria-hidden />
            ) : (
              <MapPin className="h-3 w-3" aria-hidden />
            )}
            {event.eventType === 'online' ? 'Online' : 'In person'}
          </span>
          <span aria-hidden>•</span>
          <span>{event.venue}</span>
        </div>
        <h3 className="font-poppins text-lg font-bold leading-snug text-foreground">
          <Link href={href} className="transition-colors hover:text-sky-blue">
            {event.title}
          </Link>
        </h3>
        <p className="mt-2 font-poppins text-xs text-foreground/40">
          <Calendar className="mr-1.5 inline h-3.5 w-3.5" aria-hidden />
          {(() => {
            const d = new Date(event.startDate);
            const minutes = d.getMinutes();
            const showTime = minutes === 0 || minutes === 30;
            const startFormatted = showTime ? format(d, 'd MMM yyyy · h:mm a') : format(d, 'd MMM yyyy');
            if (!event.endDate) return startFormatted;
            const endD = new Date(event.endDate);
            const endFormatted = showTime ? format(endD, 'd MMM yyyy · h:mm a') : format(endD, 'd MMM yyyy');
            return `${startFormatted} to ${endFormatted}`;
          })()}
        </p>
        {event.excerpt ? (
          <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-foreground/55">
            {event.excerpt}
          </p>
        ) : null}
        <Link
          href={href}
          className="mt-4 inline-flex items-center text-sm font-bold text-foreground hover:text-sky-blue"
        >
          Event details
          <ArrowRight className="ml-2 size-4" />
        </Link>
      </div>
    </article>
  );
}

function EventMonthGroup({
  monthKey,
  events,
}: {
  monthKey: string;
  events: SanityEvent[];
}) {
  return (
    <div>
      <div className="mb-6 flex items-center gap-3">
        <h3 className="font-poppins text-lg font-bold tracking-tight text-foreground sm:text-xl">
          {formatMonthHeading(monthKey)}
        </h3>
        <span className="rounded-full border border-border bg-muted/70 px-2.5 py-0.5 text-xs font-semibold text-foreground/50">
          {events.length} {events.length === 1 ? 'event' : 'events'}
        </span>
        <div className="h-px flex-1 bg-border/60" />
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {events.map((event) => (
          <EventCard key={event._id} event={event} />
        ))}
      </div>
    </div>
  );
}

export function EventsListing({
  upcoming,
  past,
}: {
  upcoming: SanityEvent[];
  past: SanityEvent[];
}) {
  if (upcoming.length === 0 && past.length === 0) {
    return (
      <div className="py-20 text-center">
        <p className="text-xl font-medium text-foreground/30">More events are on the way.</p>
      </div>
    );
  }

  return (
    <div className="space-y-16">
      <section>
        <h2 className="mb-8 font-poppins text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Upcoming events
        </h2>
        {upcoming.length > 0 ? (
          <div className="space-y-12">
            {groupEventsByMonth(upcoming).map((group) => (
              <EventMonthGroup key={group.monthKey} monthKey={group.monthKey} events={group.events} />
            ))}
          </div>
        ) : (
          <p className="text-sm text-foreground/45">No upcoming events right now.</p>
        )}
      </section>

      {past.length > 0 ? (
        <section>
          <h2 className="mb-8 font-poppins text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Past events
          </h2>
          <div className="space-y-12">
            {groupEventsByMonth(past).map((group) => (
              <EventMonthGroup key={group.monthKey} monthKey={group.monthKey} events={group.events} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
