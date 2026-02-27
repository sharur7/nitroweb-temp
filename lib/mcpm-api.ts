/**
 * Types and helpers for mcpm.sh servers API: https://www.mcpm.sh/api/servers.json
 * Response is an object keyed by server id; each value is a server entry.
 */

export interface McpmServerEntry {
  name: string;
  display_name: string;
  description: string;
  repository?: { type: string; url: string };
  homepage?: string;
  author?: { name: string };
  license?: string;
  categories?: string[];
  tags?: string[];
  installations?: {
    npm?: {
      type: string;
      command: string;
      args: string[];
      env?: Record<string, string>;
    };
  };
  arguments?: Record<string, { description: string; required?: boolean; example?: string }>;
  tools?: Array<{ name: string; description: string; inputSchema?: unknown }>;
}

export type McpmServersResponse = Record<string, McpmServerEntry>;

const MCPM_SERVERS_URL = 'https://www.mcpm.sh/api/servers.json';

const LOGO_COLORS = [
  'bg-purple-500',
  'bg-emerald-500',
  'bg-violet-500',
  'bg-amber-500',
  'bg-orange-500',
  'bg-rose-500',
  'bg-blue-500',
  'bg-cyan-500',
  'bg-slate-400',
  'bg-gray-800',
  'bg-white',
] as const;

function hashSlug(slug: string): number {
  let h = 0;
  for (let i = 0; i < slug.length; i++) {
    h = (h << 5) - h + slug.charCodeAt(i);
    h |= 0;
  }
  return Math.abs(h);
}

export interface TemplateItemFromApi {
  slug: string;
  name: string;
  description: string;
  logoLetter: string;
  logoColor: string;
  url: string;
  categories: string[];
  config: {
    url: string;
    transport: string;
    headers: Record<string, string>;
  };
  /** npm install command if available */
  npxCommand?: string;
}

export function mapMcpmToTemplate(key: string, entry: McpmServerEntry): TemplateItemFromApi {
  const slug = key;
  const name = entry.display_name || entry.name || slug;
  const letter = (name.charAt(0) || slug.charAt(0) || 'M').toUpperCase();
  const colorIndex = hashSlug(slug) % LOGO_COLORS.length;
  const logoColor = LOGO_COLORS[colorIndex];
  const url = entry.homepage || entry.repository?.url || `https://www.mcpm.sh/servers/${slug}`;
  const categories = entry.categories ?? [];
  const npxArgs = entry.installations?.npm?.args;
  const npxCommand =
    npxArgs && npxArgs.length > 0 ? `npx ${npxArgs.join(' ')}` : undefined;

  return {
    slug,
    name,
    description: entry.description || `MCP server: ${name}`,
    logoLetter: letter,
    logoColor,
    url,
    categories: Array.isArray(categories) ? categories : [],
    config: {
      url: npxCommand || url,
      transport: 'stdio',
      headers: {},
    },
    npxCommand,
  };
}

export async function fetchMcpmServers(): Promise<McpmServersResponse> {
  const res = await fetch(MCPM_SERVERS_URL, {
    next: { revalidate: 3600 },
    headers: { Accept: 'application/json' },
  });
  if (!res.ok) throw new Error(`mcpm servers fetch failed: ${res.status}`);
  return res.json() as Promise<McpmServersResponse>;
}

export async function getMcpmTemplates(): Promise<TemplateItemFromApi[]> {
  const data = await fetchMcpmServers();
  return Object.entries(data).map(([key, entry]) => mapMcpmToTemplate(key, entry));
}

export async function getMcpmTemplateBySlug(slug: string): Promise<TemplateItemFromApi | null> {
  const data = await fetchMcpmServers();
  const entry = data[slug];
  if (!entry) return null;
  return mapMcpmToTemplate(slug, entry);
}
