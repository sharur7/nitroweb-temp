import type { BuildIdea, PassStats, ShipMode } from './types';

export const PASS_STATS: PassStats = {
  builders: 146,
  apps: 189,
  deployments: 334,
};

export const BUILD_IDEAS: BuildIdea[] = [
  { id: 'sales', title: 'AI Sales Agent', desc: 'Qualify leads & close deals', icon: '⚡' },
  { id: 'crm', title: 'CRM Assistant', desc: 'Sync contacts & follow-ups', icon: '🎯' },
  { id: 'recruit', title: 'Recruiting Copilot', desc: 'Screen candidates faster', icon: '👥' },
  { id: 'notes', title: 'Meeting Notes Agent', desc: 'Summarize every call', icon: '📝' },
  { id: 'support', title: 'Support Automation', desc: 'Resolve tickets with AI', icon: '🛟' },
  { id: 'research', title: 'Research Assistant', desc: 'Deep dives on demand', icon: '🔬' },
  { id: 'marketing', title: 'Marketing Agent', desc: 'Campaigns on autopilot', icon: '📣' },
  { id: 'finance', title: 'Finance Agent', desc: 'Reports & forecasts', icon: '📊' },
  { id: 'personal', title: 'Personal AI Assistant', desc: 'Your daily co-pilot', icon: '✨' },
  { id: 'youtube', title: 'YouTube MCP Server', desc: 'Channel ops & analytics', icon: '▶️' },
  { id: 'docs', title: 'Docs Copilot', desc: 'Search & write docs', icon: '📚' },
  { id: 'deploy', title: 'Deploy Pipeline Agent', desc: 'Ship with one command', icon: '🚀' },
];

export const SHIP_MODES: ShipMode[] = [
  { id: 'god', time: 'Today', mode: 'God Mode', popularity: '94%', popularityNum: 94 },
  { id: 'legend', time: 'Tomorrow', mode: 'Legend Mode', popularity: '5%', popularityNum: 5 },
  { id: 'mediocre', time: 'This Weekend', mode: 'Mediocre Mode', popularity: '1%', popularityNum: 1 },
  { id: 'baby', time: 'This Month', mode: 'Baby Mode', popularity: '0%', popularityNum: 0 },
];

export const CTA_DISCLAIMERS = [
  "Don't click if you're okay being behind in MCP.",
  'Ignore this if staying average sounds exciting.',
  'Skip this if you enjoy watching others ship first.',
];

export function pickDisclaimer(): string {
  return CTA_DISCLAIMERS[Math.floor(Math.random() * CTA_DISCLAIMERS.length)];
}
