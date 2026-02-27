export interface TemplateItem {
  slug: string;
  name: string;
  description: string;
  logoLetter: string; // single letter for logo circle, e.g. "P" for Meta Ads
  logoColor: string; // tailwind bg class or similar
  url: string;
  categories: string[];
  config: {
    url: string;
    transport: string;
    headers: Record<string, string>;
  };
}

export const TEMPLATES: TemplateItem[] = [
  {
    slug: "meta-ads",
    name: "Meta Ads",
    description: "Meta advertising platform integration",
    logoLetter: "P",
    logoColor: "bg-purple-500",
    url: "https://mcp.nitrostack.ai/meta-ads-mcp",
    categories: ["advertising", "meta"],
    config: {
      url: "https://mcp.nitrostack.ai/meta-ads-mcp",
      transport: "auto",
      headers: {},
    },
  },
  {
    slug: "supabase",
    name: "Supabase",
    description: "Open-source Firebase alternative with PostgreSQL",
    logoLetter: "S",
    logoColor: "bg-emerald-500",
    url: "https://mcp.nitrostack.ai/supabase-mcp",
    categories: ["database", "backend"],
    config: {
      url: "https://mcp.nitrostack.ai/supabase-mcp",
      transport: "auto",
      headers: {},
    },
  },
  {
    slug: "scrapegraph",
    name: "Scrapegraph",
    description: "Make websites accessible for AI agents",
    logoLetter: "S",
    logoColor: "bg-violet-500",
    url: "https://mcp.nitrostack.ai/scrapegraph-mcp",
    categories: ["scraping", "ai"],
    config: {
      url: "https://mcp.nitrostack.ai/scrapegraph-mcp",
      transport: "auto",
      headers: {},
    },
  },
  {
    slug: "mem0",
    name: "Mem0",
    description: "Memory layer for AI applications",
    logoLetter: "M",
    logoColor: "bg-amber-500",
    url: "https://mcp.nitrostack.ai/mem0-mcp",
    categories: ["memory", "ai"],
    config: {
      url: "https://mcp.nitrostack.ai/mem0-mcp",
      transport: "auto",
      headers: {},
    },
  },
  {
    slug: "browserbase",
    name: "BrowserBase",
    description: "Browser automation for AI agents",
    logoLetter: "B",
    logoColor: "bg-orange-500",
    url: "https://mcp.nitrostack.ai/browserbase-mcp",
    categories: ["browser", "automation"],
    config: {
      url: "https://mcp.nitrostack.ai/browserbase-mcp",
      transport: "auto",
      headers: {},
    },
  },
  {
    slug: "browseruse",
    name: "BrowserUse",
    description: "AI-powered browser automation",
    logoLetter: "B",
    logoColor: "bg-slate-400",
    url: "https://api.browser-use.com/mcp",
    categories: ["browser", "automation"],
    config: {
      url: "https://api.browser-use.com/mcp",
      transport: "auto",
      headers: {},
    },
  },
  {
    slug: "close",
    name: "Close.com",
    description: "CRM and sales engagement",
    logoLetter: "C",
    logoColor: "bg-rose-500",
    url: "https://mcp.nitrostack.ai/close-mcp",
    categories: ["crm", "sales"],
    config: {
      url: "https://mcp.nitrostack.ai/close-mcp",
      transport: "auto",
      headers: {},
    },
  },
  {
    slug: "github",
    name: "GitHub",
    description: "Repository and development workflow",
    logoLetter: "G",
    logoColor: "bg-gray-800",
    url: "https://mcp.nitrostack.ai/github-mcp",
    categories: ["development", "git"],
    config: {
      url: "https://mcp.nitrostack.ai/github-mcp",
      transport: "auto",
      headers: {},
    },
  },
  {
    slug: "linear",
    name: "Linear",
    description: "Project management and issues",
    logoLetter: "L",
    logoColor: "bg-white",
    url: "https://mcp.nitrostack.ai/linear-mcp",
    categories: ["project-management", "issues"],
    config: {
      url: "https://mcp.nitrostack.ai/linear-mcp",
      transport: "auto",
      headers: {},
    },
  },
];

export function getTemplateBySlug(slug: string): TemplateItem | undefined {
  return TEMPLATES.find((t) => t.slug === slug);
}
