import Image from 'next/image';
import Link from 'next/link';
import { format } from 'date-fns';
import { ArrowRight, Calendar, MapPin, Monitor } from 'lucide-react';
import { urlFor } from '@/sanity/lib/client';
import { glassControl, surface, surfaceHover } from '@/components/landing/surfaces';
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
    <article className={`group relative flex h-full flex-col overflow-hidden rounded-[20px] p-2 hover:-translate-y-1 motion-reduce:hover:translate-y-0 ${surface} ${surfaceHover}`}>
      <Link href={href} className="block shrink-0">
        <div className="aspect-[1200/630] overflow-hidden rounded-[14px] bg-slate-100 ring-1 ring-inset ring-black/5 dark:bg-[#0E0F14] dark:ring-white/[0.06]">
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
      <div className="flex flex-1 flex-col px-4 pb-4 pt-5">
        <div className="mb-3 flex flex-wrap items-center gap-2 text-[11px] font-medium uppercase tracking-[0.12em] text-[#187CF4] dark:text-[#7FB8FF]">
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
        <h3 className="font-poppins text-[1.15rem]! font-medium! leading-snug! text-foreground">
          <Link href={href} className="transition-colors hover:text-[#187CF4]">
            {event.title}
          </Link>
        </h3>
        <p className="mt-2 font-poppins text-xs text-muted-foreground">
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
          <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-muted-foreground">
            {event.excerpt}
          </p>
        ) : null}
        <Link
          href={href}
          className="mt-5 inline-flex items-center text-sm font-medium text-[#187CF4] hover:text-[#1565D8] dark:text-[#7FB8FF] dark:hover:text-white"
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
        <h3 className="font-poppins text-lg! font-normal! tracking-[-0.01em]! text-foreground sm:text-xl!">
          {formatMonthHeading(monthKey)}
        </h3>
        <span className={`rounded-full px-2.5 py-0.5 text-xs text-foreground/70 ${glassControl}`}>
          {events.length} {events.length === 1 ? 'event' : 'events'}
        </span>
        <div className="h-px flex-1 bg-foreground/10" />
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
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
      <div className={`relative overflow-hidden rounded-[22px] px-6 py-16 text-center ${surface}`}>
        <p className="font-poppins text-[24px] font-medium tracking-[-0.02em] text-foreground">More events are on the way.</p>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
          Join the Discord or follow us on X to hear about new workshops, talks, and meetups first.
        </p>
        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="https://discord.gg/QkYesRzU4r"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center rounded-full bg-[#187CF4] px-6 text-sm font-medium text-white transition-colors hover:bg-[#1565D8]"
          >
            Join the Discord
          </a>
          <a
            href="https://x.com/nitrostackai"
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex h-11 items-center rounded-full px-6 text-sm font-medium text-foreground transition-colors hover:text-[#187CF4] ${glassControl}`}
          >
            Follow on X
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-16">
      <section>
        <h2 className="mb-8 font-poppins text-[1.6rem]! font-normal! leading-[1.2]! tracking-[-0.025em]! text-foreground sm:text-[1.9rem]!">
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
          <h2 className="mb-8 font-poppins text-[1.6rem]! font-normal! leading-[1.2]! tracking-[-0.025em]! text-foreground sm:text-[1.9rem]!">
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
