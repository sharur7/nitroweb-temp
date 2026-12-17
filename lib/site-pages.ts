/**
 * The pages a visitor can land on, plus URLs that moved or that people guess.
 * Used by next.config redirects (MOVED_PAGES) and by the 404 page to suggest
 * "maybe this is the page you are looking for" (suggestPages).
 */

export type SitePage = {
  path: string;
  title: string;
  description: string;
  /** Extra words people type in URLs for this page. */
  keywords?: string[];
  external?: boolean;
};

export const SITE_PAGES: SitePage[] = [
  { path: '/', title: 'Home', description: 'The production MCP platform for teams and enterprises.', keywords: ['home', 'index', 'nitrostack'] },
  { path: '/sdk', title: 'SDK', description: 'Open-source TypeScript and Python framework for typed MCP servers.', keywords: ['framework', 'typescript', 'python', 'library', 'cli'] },
  { path: '/studio', title: 'Studio', description: 'Desktop IDE to run, chat with, and trace your MCP server.', keywords: ['nitrostudio', 'ide', 'download', 'desktop', 'inspector'] },
  { path: '/cloud', title: 'Cloud', description: 'Managed MCP hosting with push to deploy and rollback.', keywords: ['nitrocloud', 'hosting', 'deploy', 'host'] },
  { path: '/nitrochat', title: 'Chat', description: 'White-label AI chat for your MCP tools.', keywords: ['chat', 'chatbot', 'assistant', 'widget'] },
  { path: '/mcp-workflow', title: 'MCP Workflow', description: 'Multi-step MCP workflows. Coming soon.', keywords: ['workflow', 'workflows', 'orchestration'] },
  { path: '/cloud/pricing', title: 'Pricing', description: 'Plans for individuals, teams, and enterprises.', keywords: ['pricing', 'price', 'plans', 'plan', 'billing', 'cost'] },
  { path: '/case-studies', title: 'Customers', description: 'Customer stories from teams running NitroStack in production.', keywords: ['customers', 'case', 'study', 'stories', 'clients'] },
  { path: '/use-cases', title: 'Use cases', description: 'MCP servers teams run in production.', keywords: ['use', 'case', 'examples', 'showcase'] },
  { path: '/startup-program', title: 'Startup program', description: 'A free MCP POC and support for early teams.', keywords: ['startup', 'startups', 'partner', 'program'] },
  { path: '/free-pocs', title: 'Free POC', description: 'Our engineers build your first MCP server with you.', keywords: ['poc', 'proof', 'concept', 'free'] },
  { path: '/compare', title: 'Compare', description: 'How NitroStack compares with other MCP tools.', keywords: ['compare', 'comparison', 'alternative', 'vs', 'versus'] },
  { path: '/templates', title: 'Templates', description: 'Ready-to-use MCP server templates.', keywords: ['template', 'templates', 'servers', 'directory', 'catalog'] },
  { path: '/mcp-servers', title: 'MCP servers', description: 'What an MCP server is and how to build one.', keywords: ['mcp', 'server', 'servers'] },
  { path: '/mcp-hosting', title: 'MCP hosting', description: 'Hosting options for production MCP servers.', keywords: ['hosting', 'host'] },
  { path: '/code-mode', title: 'Code Mode', description: 'Run tool calls as code with NitroStack Code Mode.', keywords: ['code', 'mode', 'codemode'] },
  { path: '/blog', title: 'Blog', description: 'Engineering notes and MCP guides.', keywords: ['blog', 'posts', 'articles', 'news'] },
  { path: '/events', title: 'Events', description: 'Buildathons, workshops, and meetups.', keywords: ['events', 'event', 'meetup', 'workshop'] },
  { path: '/hackathon/quad', title: 'Quad buildathon', description: 'Quad × NitroStack buildathon.', keywords: ['hackathon', 'buildathon', 'quad'] },
  { path: '/mcptothemoon', title: 'MCP To The Moon', description: 'The NitroStack × MCP To The Moon partnership.', keywords: ['moon', 'community', 'partnership'] },
  { path: '/moonpack', title: 'MoonPack', description: 'Claim your MoonPack creator kit.', keywords: ['moonpack', 'creator', 'kit'] },
  { path: '/pass', title: 'Creator Pass', description: 'The NitroStack creator pass and leaderboard.', keywords: ['pass', 'creator', 'leaderboard'] },
  { path: '/creators', title: 'Creators', description: 'Builders shipping MCP apps with NitroStack.', keywords: ['creators', 'builders'] },
  { path: '/creator-builds', title: 'Creator builds', description: 'MCP apps built by the community.', keywords: ['builds', 'projects', 'showcase'] },
  { path: '/university', title: 'University program', description: 'Bring NitroStack workshops to your campus.', keywords: ['university', 'college', 'campus'] },
  { path: '/students-program', title: 'Students program', description: 'Credits and learning for students.', keywords: ['student', 'students'] },
  { path: '/contact', title: 'Contact sales', description: 'Talk to the NitroStack team.', keywords: ['contact', 'sales', 'demo', 'support', 'help', 'about', 'team'] },
  { path: '/privacy', title: 'Privacy policy', description: 'How we handle your data.', keywords: ['privacy', 'gdpr', 'data'] },
  { path: '/terms', title: 'Terms of service', description: 'The terms for using NitroStack.', keywords: ['terms', 'tos', 'legal'] },
  { path: '/dpa', title: 'Data processing agreement', description: 'Our DPA for customers.', keywords: ['dpa', 'processing', 'agreement'] },
  { path: 'https://docs.nitrostack.ai', title: 'Documentation', description: 'Quickstarts, SDK reference, and guides.', keywords: ['docs', 'documentation', 'guide', 'guides', 'reference', 'quickstart', 'api'], external: true },
];

/**
 * Moved or commonly guessed URLs and where they live now. These become real
 * redirects in next.config.ts, so visitors never see a 404 for them.
 */
export const MOVED_PAGES: { source: string; destination: string; permanent: boolean }[] = [
  { source: '/pricing', destination: '/cloud/pricing', permanent: true },
  { source: '/plans', destination: '/cloud/pricing', permanent: true },
  { source: '/enterprise', destination: '/#enterprise', permanent: false },
  { source: '/nitrocloud', destination: '/cloud', permanent: true },
  { source: '/nitrostudio', destination: '/studio', permanent: true },
  { source: '/chat', destination: '/nitrochat', permanent: true },
  { source: '/startups', destination: '/startup-program', permanent: true },
  { source: '/startup', destination: '/startup-program', permanent: true },
  { source: '/poc', destination: '/free-pocs', permanent: true },
  { source: '/free-poc', destination: '/free-pocs', permanent: true },
  { source: '/customers', destination: '/case-studies', permanent: true },
  { source: '/case-study', destination: '/case-studies', permanent: true },
  { source: '/use-case', destination: '/use-cases', permanent: true },
  { source: '/workflow', destination: '/mcp-workflow', permanent: true },
  { source: '/workflows', destination: '/mcp-workflow', permanent: true },
  { source: '/blog/introducing-nitrostack', destination: '/blog', permanent: true },
  { source: '/docs', destination: 'https://docs.nitrostack.ai', permanent: false },
  { source: '/docs/:path*', destination: 'https://docs.nitrostack.ai/docs/:path*', permanent: false },
  { source: '/quickstart', destination: 'https://docs.nitrostack.ai/quick-start', permanent: false },
  { source: '/support', destination: 'https://docs.nitrostack.ai/docs/support', permanent: false },
  { source: '/login', destination: 'https://cloud.nitrostack.ai/auth/login', permanent: false },
  { source: '/signin', destination: 'https://cloud.nitrostack.ai/auth/login', permanent: false },
  { source: '/signup', destination: 'https://cloud.nitrostack.ai/auth/signup', permanent: false },
  { source: '/register', destination: 'https://cloud.nitrostack.ai/auth/signup', permanent: false },
  { source: '/github', destination: 'https://github.com/nitrocloudofficial/nitrostack', permanent: false },
  { source: '/discord', destination: 'https://discord.gg/QkYesRzU4r', permanent: false },
];

const words = (s: string) =>
  s
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length > 1);

/** Edit distance, for catching typos like /studoi or /templtes. */
function distance(a: string, b: string): number {
  const dp = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let prev = dp[0];
    dp[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const tmp = dp[j];
      dp[j] = Math.min(dp[j] + 1, dp[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = tmp;
    }
  }
  return dp[b.length];
}

/**
 * Rank site pages by how well they match a path that was not found: exact
 * section matches, shared words, and near-miss spellings.
 */
export function suggestPages(pathname: string, limit = 4): SitePage[] {
  const segs = pathname.toLowerCase().split('/').filter(Boolean);
  const terms = words(pathname);
  if (terms.length === 0) return [];
  const scored = SITE_PAGES.filter((p) => p.path !== '/').map((page) => {
    const pageSegs = page.path.toLowerCase().split('/').filter(Boolean);
    const vocab = new Set([...words(page.path), ...words(page.title), ...(page.keywords ?? [])]);
    let score = 0;
    // same first section (e.g. /blog/old-post → /blog)
    if (segs[0] && pageSegs[0] === segs[0]) score += 6;
    for (const t of terms) {
      if (vocab.has(t)) score += 3;
      else {
        for (const v of vocab) {
          if (v.length > 3 && t.length > 3 && (v.startsWith(t) || t.startsWith(v))) {
            score += 2;
            break;
          }
          if (v.length > 3 && t.length > 3 && distance(t, v) <= (Math.min(t.length, v.length) >= 8 ? 3 : Math.min(t.length, v.length) >= 5 ? 2 : 1)) {
            score += 2.5;
            break;
          }
        }
      }
    }
    return { page, score };
  });
  return scored
    .filter((s) => s.score >= 2)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((s) => s.page);
}
