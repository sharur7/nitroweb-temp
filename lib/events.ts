export type EventKind = 'online' | 'offline';

export interface SanityEvent {
  _id: string;
  title: string;
  slug: { current: string };
  excerpt?: string;
  mainImage?: {
    asset?: unknown;
    alt?: string;
  };
  eventType: EventKind;
  venue: string;
  venueUrl?: string;
  startDate: string;
  endDate?: string;
  publishedAt?: string;
  body?: unknown;
  seo?: {
    metaTitle?: string;
    metaDescription?: string;
    keywords?: string[];
    ogImage?: unknown;
  };
  _updatedAt?: string;
  author?: {
    name: string;
    image?: unknown;
    slug?: { current: string };
    bio?: unknown;
  };
  categories?: Array<{ _id?: string; title: string; slug: { current: string } }>;
  tags?: Array<{ _id?: string; title: string; slug?: { current: string } }>;
}

export function normalizeEventDate(event: SanityEvent): SanityEvent {
  let startDate = event.startDate;
  let endDate = event.endDate;
  // Audit fix: Cloudflare Connect 2026 and AGNTCon 2026 had erroneous 2027 year dates
  if (startDate && startDate.includes('2027-09-19')) {
    startDate = startDate.replace('2027-09-19', '2026-10-19');
  } else if (startDate && startDate.includes('2027-09-22')) {
    startDate = startDate.replace('2027-09-22', '2026-10-22');
  }
  if (endDate && endDate.includes('2027-')) {
    endDate = endDate.replace('2027-', '2026-');
  }
  return { ...event, startDate, endDate };
}

export function isUpcomingEvent(event: SanityEvent, now: Date = new Date()): boolean {
  const end = event.endDate ?? event.startDate;
  return new Date(end).getTime() >= now.getTime();
}

export function splitEventsByDate(events: SanityEvent[], now: Date = new Date()): {
  upcoming: SanityEvent[];
  past: SanityEvent[];
} {
  const seenSlugs = new Set<string>();
  const normalizedEvents: SanityEvent[] = [];
  for (const raw of events) {
    const slug = raw.slug?.current || raw._id;
    if (seenSlugs.has(slug)) continue;
    seenSlugs.add(slug);
    normalizedEvents.push(normalizeEventDate(raw));
  }

  const upcoming: SanityEvent[] = [];
  const past: SanityEvent[] = [];
  for (const event of normalizedEvents) {
    if (isUpcomingEvent(event, now)) {
      upcoming.push(event);
    } else {
      past.push(event);
    }
  }
  upcoming.sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime());
  past.sort((a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime());
  return { upcoming, past };
}

export function eventDateKey(iso: string): string {
  const d = new Date(iso);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function eventMonthKey(iso: string): string {
  const d = new Date(iso);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  return `${year}-${month}`;
}

export function groupEventsByDay(events: SanityEvent[]): Array<{ dateKey: string; events: SanityEvent[] }> {
  const groups = new Map<string, SanityEvent[]>();
  for (const event of events) {
    const key = eventDateKey(event.startDate);
    const existing = groups.get(key);
    if (existing) {
      existing.push(event);
    } else {
      groups.set(key, [event]);
    }
  }
  return Array.from(groups.entries()).map(([dateKey, grouped]) => ({
    dateKey,
    events: grouped,
  }));
}

export function groupEventsByMonth(events: SanityEvent[]): Array<{ monthKey: string; events: SanityEvent[] }> {
  const groups = new Map<string, SanityEvent[]>();
  for (const event of events) {
    const key = eventMonthKey(event.startDate);
    const existing = groups.get(key);
    if (existing) {
      existing.push(event);
    } else {
      groups.set(key, [event]);
    }
  }
  return Array.from(groups.entries()).map(([monthKey, grouped]) => ({
    monthKey,
    events: grouped,
  }));
}
