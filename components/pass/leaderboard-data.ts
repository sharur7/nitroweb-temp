import type { LeaderboardEntry } from './types';
import { avatarIdForCreator } from '@/lib/creator-picture-url';

type TestimonialLike = {
  author: { name: string; handle: string; avatar: string };
  text: string;
};

/** Fallback aligned with home page testimonials (components/Testimonials.tsx) */
export const FALLBACK_TESTIMONIALS: TestimonialLike[] = [
  {
    author: {
      name: 'Emma Thompson',
      handle: '@emmaai',
      avatar:
        'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face',
    },
    text: "NitroStack SDK's decorator API and Zod schemas meant zero runtime type errors from day one. Our team shipped a production MCP server in under a week — security review included.",
  },
  {
    author: {
      name: 'David Park',
      handle: '@davidtech',
      avatar:
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    },
    text: "From git push to a live MCP server with custom domain in under 90 seconds. NitroCloud's scale-to-zero cut our infrastructure costs by 60% in the first quarter.",
  },
  {
    author: {
      name: 'Sofia Rodriguez',
      handle: '@sofiaml',
      avatar:
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face',
    },
    text: "NitroStudio's Ops Canvas showed us a tool call adding 400ms per request — found it in 30 seconds. The visual debugging alone justified switching our entire workflow.",
  },
  {
    author: {
      name: 'James Liu',
      handle: '@jamesliu_dev',
      avatar:
        'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    },
    text: 'Shipped a branded AI chatbot to enterprise customers in 4 days using NitroChat. Full SSE streaming, security headers, rate limiting — compliance approved on first review.',
  },
  {
    author: {
      name: 'Priya Sharma',
      handle: '@priyasharma',
      avatar:
        'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&h=150&fit=crop&crop=face',
    },
    text: 'NitroStack replaced what would have been 6 months of internal platform work — SDK, IDE, hosting, chat client — with a single, integrated ecosystem.',
  },
];

/** Distinct “Building” ideas per author — no short tags */
const IDEAS_BY_AUTHOR: Record<string, string[]> = {
  'Emma Thompson': [
    'Production server with decorator API & Zod schemas',
    'Internal tool registry for sales workflows',
    'CRM-connected research assistant',
  ],
  'David Park': [
    'Live deploy on custom domain in 90 seconds',
    'Scale-to-zero hosting for cost-sensitive teams',
    'Git-push deploy pipeline with edge regions',
  ],
  'Sofia Rodriguez': [
    'Visual debugger for slow tool-call traces',
    'Latency dashboard for agent workflows',
    'Meeting notes agent with live summaries',
  ],
  'James Liu': [
    'Enterprise chatbot with SSE & compliance',
    'Branded customer support copilot',
    'Recruiting screen agent for hiring teams',
  ],
  'Priya Sharma': [
    'Unified SDK + Studio + Cloud stack',
    'Finance reporting agent for ops teams',
    'Marketing campaign automation agent',
  ],
};

function buildingForAuthor(name: string, index: number): string {
  const options = IDEAS_BY_AUTHOR[name];
  if (options?.length) return options[index % options.length];
  return 'AI sales workflow for outbound teams';
}

function firstName(full: string): string {
  return full.split(' ')[0] ?? full;
}

/** Build top-10 leaderboard from home-page testimonial authors */
export function buildLeaderboardFromTestimonials(
  testimonials: TestimonialLike[],
): LeaderboardEntry[] {
  const source =
    testimonials.length > 0 ? testimonials : FALLBACK_TESTIMONIALS;

  const entries: LeaderboardEntry[] = [];
  let rank = 1;

  while (entries.length < 10 && source.length > 0) {
    for (let i = 0; i < source.length && entries.length < 10; i++) {
      const t = source[i];
      const variant = Math.floor(entries.length / source.length);
      entries.push({
        rank: rank++,
        name: firstName(t.author.name),
        avatar: t.author.avatar,
        creatorId: `testimonial-${rank}`,
        avatarId: avatarIdForCreator(t.author.name, t.author.name),
        imageUrl: t.author.avatar,
        building: buildingForAuthor(t.author.name, variant),
      });
    }
  }

  return entries;
}
