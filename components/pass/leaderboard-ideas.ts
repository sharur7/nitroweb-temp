import type { IdeaCategoryId } from '@/lib/idea-categories';
import { categoryLabelFor } from '@/lib/idea-categories';
import { ideaShortText } from '@/lib/idea-categories';

export type LeaderboardIdeaAssignment = {
  id: string;
  title: string;
  category: IdeaCategoryId;
  label: string;
  short: string;
  detail: string;
};

/** Curated MCP build ideas with multi-line copy in a developer voice. */
export const LEADERBOARD_IDEA_POOL: LeaderboardIdeaAssignment[] = [
  {
    id: 'sales',
    title: 'AI Sales Agent',
    category: 'sales-crm',
    label: categoryLabelFor('sales-crm'),
    short: ideaShortText(
      'MCP server that qualifies inbound leads and drafts personalized outbound from live CRM data.',
      80,
    ),
    detail:
      'MCP server on our CRM so reps pull account context and draft follow-ups without tab-hopping. Scores leads, writes next-step copy, and shipped over a weekend hackathon.',
  },
  {
    id: 'crm',
    title: 'CRM Assistant',
    category: 'sales-crm',
    label: categoryLabelFor('sales-crm'),
    short: ideaShortText(
      'Sync contacts, surface stale deals, and auto-log meeting notes back to the CRM.',
      80,
    ),
    detail:
      'CRM copilot on Salesforce that summarizes call notes, tags contacts, and flags stale deals. Read/write tools ship separately so we tested read-only in staging first.',
  },
  {
    id: 'recruit',
    title: 'Recruiting Copilot',
    category: 'hr-recruiting',
    label: categoryLabelFor('hr-recruiting'),
    short: ideaShortText(
      'Screen resumes, score fit against the JD, and schedule screens from one MCP workflow.',
      80,
    ),
    detail:
      "MCP app that scores resumes against the JD and drafts a short fit blurb recruiters can edit. Calendar hooks suggest interview slots based on who's free on the panel.",
  },
  {
    id: 'notes',
    title: 'Meeting Notes Agent',
    category: 'productivity',
    label: categoryLabelFor('productivity'),
    short: ideaShortText(
      'Transcribe calls, extract action items, and push summaries to Slack and Notion.',
      80,
    ),
    detail:
      'Meeting notes agent that pulls owners and due dates from transcripts and posts summaries to Slack. Action items land in Notion with links back to the recording.',
  },
  {
    id: 'support',
    title: 'Support Automation',
    category: 'support',
    label: categoryLabelFor('support'),
    short: ideaShortText(
      'Triage tickets, suggest replies from the knowledge base, and escalate edge cases.',
      80,
    ),
    detail:
      "MCP server searches docs and past tickets, drafts replies in our tone, and escalates when confidence is low. Tier-1 rollout cut first-response time without anyone feeling replaced.",
  },
  {
    id: 'research',
    title: 'Research Assistant',
    category: 'productivity',
    label: categoryLabelFor('productivity'),
    short: ideaShortText(
      'Run deep dives on competitors, markets, and tech choices with cited sources.',
      80,
    ),
    detail:
      'Research agent from the terminal: paste a question, get a structured brief with links. Pulls from approved sources and our wiki, outputs pros/cons tables for Notion.',
  },
  {
    id: 'marketing',
    title: 'Marketing Agent',
    category: 'marketing',
    label: categoryLabelFor('marketing'),
    short: ideaShortText(
      'Draft campaign copy, variant headlines, and sync experiments to the analytics stack.',
      80,
    ),
    detail:
      'MCP app to generate ad variants and push them to our experiment tracker. Hooks into PostHog so we see which angle won without another spreadsheet.',
  },
  {
    id: 'finance',
    title: 'Finance Agent',
    category: 'finance',
    label: categoryLabelFor('finance'),
    short: ideaShortText(
      'Pull live metrics, draft weekly ops summaries, and flag budget anomalies.',
      80,
    ),
    detail:
      "Agent queries billing APIs and drafts weekly summaries with anomalies flagged. Controllers edit the narrative before it goes to leadership.",
  },
  {
    id: 'personal',
    title: 'Personal AI Assistant',
    category: 'productivity',
    label: categoryLabelFor('productivity'),
    short: ideaShortText(
      'Daily briefings, inbox triage, and quick lookups from one personal MCP server.',
      80,
    ),
    detail:
      "Personal MCP for morning briefings, Slack highlights, and PR blockers. Runs on my NitroCloud instance so sensitive stuff stays private.",
  },
  {
    id: 'youtube',
    title: 'YouTube MCP Server',
    category: 'developer',
    label: categoryLabelFor('developer'),
    short: ideaShortText(
      'Channel analytics, thumbnail ideas, and upload metadata from a single MCP surface.',
      80,
    ),
    detail:
      "YouTube MCP wraps the Data API for retention curves, upload comparisons, and title suggestions. Creators trigger it from NitroStudio during planning sessions.",
  },
  {
    id: 'docs',
    title: 'Docs Copilot',
    category: 'developer',
    label: categoryLabelFor('developer'),
    short: ideaShortText(
      'Search internal docs, draft runbooks, and keep API references in sync with code.',
      80,
    ),
    detail:
      "Docs copilot searches our markdown repo and drafts runbook sections when OpenAPI specs drift. Engineers grab the right links from the IDE during PRs.",
  },
  {
    id: 'deploy',
    title: 'Deploy Pipeline Agent',
    category: 'developer',
    label: categoryLabelFor('developer'),
    short: ideaShortText(
      'One-command deploys, rollback hints, and environment health from chat or CLI.',
      80,
    ),
    detail:
      "\"Deploy staging\" as a tool call: checks CI, triggers NitroCloud deploy, posts the URL when green. Surfaces rollback hints if something fails.",
  },
];

function hashAuthor(name: string): number {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = (hash + name.charCodeAt(i) * (i + 1)) % 10_000;
  }
  return hash;
}

/** Deterministic pseudo-random idea per author; no duplicate ideas within one leaderboard. */
export function pickLeaderboardIdeaForAuthor(
  authorName: string,
  usedIds: Set<string>,
): LeaderboardIdeaAssignment {
  const start = hashAuthor(authorName) % LEADERBOARD_IDEA_POOL.length;
  for (let offset = 0; offset < LEADERBOARD_IDEA_POOL.length; offset++) {
    const idea = LEADERBOARD_IDEA_POOL[(start + offset) % LEADERBOARD_IDEA_POOL.length]!;
    if (!usedIds.has(idea.id)) {
      usedIds.add(idea.id);
      return idea;
    }
  }
  return LEADERBOARD_IDEA_POOL[0]!;
}
