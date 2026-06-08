import type { LeaderboardEntry } from './types';
import { avatarIdForCreator } from '@/lib/creator-picture-url';
import {
  HOME_DEVELOPER_TESTIMONIALS,
  type DeveloperTestimonial,
} from '@/lib/developer-testimonials';
import { pickLeaderboardIdeaForAuthor } from './leaderboard-ideas';

type TestimonialLike = DeveloperTestimonial;

const LUIS_NAME = 'Luis Felipe H Mora';
const DHAVAL_NAME = 'Dhaval Sharma';

const EXCLUDED_LEADERBOARD_NAMES = new Set(['Shubham Singh', 'Pallav Tripathi']);

function isExcludedFromLeaderboard(t: TestimonialLike): boolean {
  return EXCLUDED_LEADERBOARD_NAMES.has(t.author.name);
}

function isLuis(t: TestimonialLike): boolean {
  return t.author.name === LUIS_NAME;
}

function isDhaval(t: TestimonialLike): boolean {
  return t.author.name === DHAVAL_NAME;
}

/** Luis #1; Dhaval excluded from ranks 2–5 (appears at #6 or later). */
export function orderPassLeaderboardTestimonials(
  testimonials: TestimonialLike[],
): TestimonialLike[] {
  const eligible = testimonials.filter((t) => !isExcludedFromLeaderboard(t));
  const luis = eligible.find(isLuis);
  const dhaval = eligible.find(isDhaval);
  const rest = eligible.filter((t) => !isLuis(t) && !isDhaval(t));

  const topFive: TestimonialLike[] = [];
  if (luis) topFive.push(luis);
  for (const t of rest) {
    if (topFive.length >= 5) break;
    topFive.push(t);
  }

  const ordered: TestimonialLike[] = [...topFive];
  if (dhaval) ordered.push(dhaval);
  for (const t of rest) {
    if (ordered.includes(t)) continue;
    ordered.push(t);
  }

  return ordered;
}

function firstName(full: string): string {
  return full.split(' ')[0] ?? full;
}

function entryFromTestimonial(
  t: TestimonialLike,
  rank: number,
  usedIdeaIds: Set<string>,
): LeaderboardEntry {
  const idea = pickLeaderboardIdeaForAuthor(t.author.name, usedIdeaIds);
  return {
    rank,
    name: firstName(t.author.name),
    fullName: t.author.name,
    avatar: t.author.avatar,
    creatorId: `testimonial-${rank}`,
    buildId: null,
    avatarId: avatarIdForCreator(t.author.name, t.author.name),
    imageUrl: t.author.avatar,
    building: idea.label,
    ideaLabel: idea.label,
    ideaShort: idea.short,
    ideaDetail: idea.detail,
    ideaCategory: idea.category,
  };
}

/** Build top-10 pass leaderboard from hard-coded home-page developer testimonials. */
export function buildLeaderboardFromTestimonials(
  testimonials: TestimonialLike[],
): LeaderboardEntry[] {
  const source = orderPassLeaderboardTestimonials(
    testimonials.length > 0 ? testimonials : HOME_DEVELOPER_TESTIMONIALS,
  );

  const entries: LeaderboardEntry[] = [];
  const usedIdeaIds = new Set<string>();
  let rank = 1;

  for (let i = 0; i < source.length && entries.length < 10; i++) {
    entries.push(entryFromTestimonial(source[i], rank++, usedIdeaIds));
  }

  return entries;
}

export function getPassLeaderboardEntries(): LeaderboardEntry[] {
  return buildLeaderboardFromTestimonials(HOME_DEVELOPER_TESTIMONIALS);
}
