/**
 * Shared content for the NitroStack × MCP To The Moon University Program.
 *
 * Referenced by `/university` (apply as a host campus) and `/students-program`
 * (nominate your campus / claim student perks).
 */

import type { LucideIcon } from 'lucide-react';
import {
  Rocket,
  Cloud,
  Zap,
  Globe,
  Briefcase,
  Award,
} from 'lucide-react';

export const PARTNER_LOGO =
  'https://res.cloudinary.com/dbtfmldin/image/upload/v1781850552/mcp-to-the-moon_d8y1uj.png';

export const NITROSTACK_WORDMARK =
  'https://res.cloudinary.com/dbtfmldin/image/upload/v1781850552/NitroStack-Logo_mcimcn.svg';

export interface ProgramStat {
  big: string;
  label: string;
  sub: string;
}

export const PROGRAM_STATS: ProgramStat[] = [
  {
    big: '10,000+',
    label: 'MCP Servers published in first 6 months',
    sub: 'Fastest-growing protocol in AI',
  },
  {
    big: '$1T+',
    label: 'Enterprise value being redesigned around agentic AI',
    sub: 'Every major tech company invested',
  },
  {
    big: '2026',
    label: 'MCP listed as #1 skill gap in AI engineering roles',
    sub: 'Massive hiring demand, tiny supply',
  },
];

export interface ProgramFormat {
  name: string;
  bullets: string[];
}

export const PROGRAM_FORMATS: ProgramFormat[] = [
  {
    name: 'Format A · 1 Day',
    bullets: [
      'Morning: Workshop + Demo (open to all students)',
      'Afternoon: Buildathon (interested builders)',
      'Best for fast-paced, high-energy formats',
      'Ideal for colleges with tight schedules',
    ],
  },
  {
    name: 'Format B · 2 Days',
    bullets: [
      'Day 1: Deep-dive Workshop (open to all students)',
      'Day 2: Full Buildathon (builders)',
      'Best for tech fests or dedicated AI events',
      'Ideal for maximising participation & depth',
    ],
  },
];

export interface ProgramRequirement {
  requirement: string;
  details: string;
  owner: 'University' | 'Students' | 'Joint';
}

export const PROGRAM_REQUIREMENTS: ProgramRequirement[] = [
  {
    requirement: 'Venue — Workshop',
    details:
      'Auditorium or large lecture hall; projector + mic. The larger, the better — we want maximum student participation.',
    owner: 'University',
  },
  {
    requirement: 'Venue — Buildathon',
    details: 'Lab or open space with tables; power strips, strong Wi-Fi.',
    owner: 'University',
  },
  {
    requirement: 'Student promotion',
    details:
      'Internal announcement via student body / CS/IT/ECE clubs ~2 weeks prior. We want broad reach across all departments.',
    owner: 'University',
  },
  {
    requirement: 'Point of contact',
    details: 'One faculty coordinator for logistics communication.',
    owner: 'University',
  },
  {
    requirement: 'Laptops',
    details:
      'Students bring their own; browser + internet is sufficient (no install required).',
    owner: 'Students',
  },
  {
    requirement: 'Travel & accommodation',
    details:
      'For the NitroStack team (if outstation); to be discussed per engagement.',
    owner: 'Joint',
  },
];

export interface StudentPerk {
  icon: LucideIcon;
  title: string;
  description: string;
  featured?: boolean;
}

export const STUDENT_PERKS: StudentPerk[] = [
  {
    icon: Rocket,
    title: 'Free Frontier Model Access',
    description:
      'Credits to access the latest models — GPT-4o, Claude Opus, Gemini Ultra — directly from the NitroStack platform.',
    featured: true,
  },
  {
    icon: Cloud,
    title: 'Free MCP Deployments',
    description:
      'Deploy unlimited MCP servers, clients, and gateway instances on NitroStack Cloud at zero cost. No card required.',
    featured: true,
  },
  {
    icon: Zap,
    title: 'Early Access to New Features',
    description:
      'First in line for every new NitroStack Studio, SDK, and Cloud release — before public launch.',
  },
  {
    icon: Globe,
    title: 'MCP To The Moon Community',
    description:
      'Lifetime access to the Discord community — weekly hackathons, AMAs with founders, builder office hours.',
  },
  {
    icon: Briefcase,
    title: 'Internship Fast-Track',
    description:
      'Top buildathon performers get fast-tracked for NitroStack internship interviews across engineering, product, and DevRel.',
  },
  {
    icon: Award,
    title: 'Student Certificate',
    description:
      'Verifiable digital certificate of completion — shareable on LinkedIn, backed by NitroStack credibility.',
  },
];

export interface WorkshopSession {
  index: string;
  duration: string;
  title: string;
  bullets: string[];
  accent?: boolean;
}

export const WORKSHOP_SESSIONS: WorkshopSession[] = [
  {
    index: '1',
    duration: 'Session 1 · ~45 min',
    title: 'The Agentic AI Revolution — Where We Are & Where We\u2019re Going',
    bullets: [
      'From chatbots to autonomous agents: what changed',
      'Multi-agent systems: how specialised agents collaborate',
      'Real industry examples: FMCG, fintech, healthcare, SaaS',
      'The three hard problems: tools, context, and trust',
    ],
  },
  {
    index: '2',
    duration: 'Session 2 · ~45 min',
    title: 'MCP Deep Dive — The Protocol Replacing API Integrations',
    bullets: [
      'What MCP is and why Anthropic, OpenAI & Google adopted it',
      'Architecture: MCP Hosts, Clients, and Servers',
      'Tools, Resources & Prompts — the three MCP primitives',
      'Live comparison: same integration built as an API vs an MCP',
    ],
  },
  {
    index: '3',
    duration: 'Session 3 · ~30 min',
    title: 'NitroStack Live Demo — From Idea to Deployed MCP in 15 Minutes',
    bullets: [
      'Live: building an MCP in NitroStack Studio (natural language → schema → test)',
      'Live: 1-click deploy to NitroStack Cloud',
      'Connecting the MCP to Claude / ChatGPT and watching the agent use it',
      'Q&A — open questions from the audience',
    ],
    accent: true,
  },
];

export interface BuildathonPhase {
  label: string;
  duration: string;
  title: string;
  bullets: string[];
  accent?: boolean;
}

export const BUILDATHON_PHASES: BuildathonPhase[] = [
  {
    label: 'A',
    duration: 'Phase 1 · ~1 hour',
    title: 'Setup & Problem Statement',
    bullets: [
      'NitroStack accounts provisioned; frontier model credits activated',
      'Problem statements revealed (or students pitch their own MCP idea)',
      'Mentors assigned to each team',
      'Kick-off with a 20-minute guided "first MCP" exercise',
    ],
  },
  {
    label: 'B',
    duration: 'Phase 2 · 4–6 hours',
    title: 'Build & Deploy',
    bullets: [
      'Teams build MCPs using NitroStack Studio or SDK',
      'Must deploy to NitroStack Cloud (live endpoint, accessible by judges)',
      'Continuous mentorship from NitroStack engineers',
      'Mid-build check-in: teams demo progress at the halfway mark',
    ],
  },
  {
    label: 'C',
    duration: 'Phase 3 · ~2 hours',
    title: 'Demo Day & Awards',
    bullets: [
      'Each team gets 5 minutes to demo their live MCP to the panel',
      'Judging: creativity, real-world utility, technical execution, demo quality',
      'Top 3 teams win prizes + featured on NitroStack community showcase',
      'All participants receive the NitroStack Student Certificate',
    ],
    accent: true,
  },
];

export const PROGRAM_CONTACT_EMAIL = 'contact@nitrostack.ai';
