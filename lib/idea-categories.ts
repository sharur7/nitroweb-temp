export type IdeaCategoryId =
  | 'healthcare'
  | 'finance'
  | 'sales-crm'
  | 'marketing'
  | 'hr-recruiting'
  | 'support'
  | 'developer'
  | 'productivity'
  | 'ecommerce'
  | 'other';

export interface IdeaCategory {
  id: IdeaCategoryId;
  label: string;
}

export const IDEA_CATEGORIES: IdeaCategory[] = [
  { id: 'healthcare', label: 'Healthcare' },
  { id: 'finance', label: 'Finance' },
  { id: 'sales-crm', label: 'Sales & CRM' },
  { id: 'marketing', label: 'Marketing' },
  { id: 'hr-recruiting', label: 'HR & Recruiting' },
  { id: 'support', label: 'Customer Support' },
  { id: 'developer', label: 'Developer Tools' },
  { id: 'productivity', label: 'Productivity' },
  { id: 'ecommerce', label: 'E-commerce' },
  { id: 'other', label: 'Other' },
];

const CATEGORY_KEYWORDS: Record<IdeaCategoryId, string[]> = {
  healthcare: [
    'health',
    'medical',
    'patient',
    'clinical',
    'hospital',
    'doctor',
    'pharma',
    'telehealth',
    'diagnosis',
    'care',
    'wellness',
    'therapy',
    'nurse',
    'hipaa',
  ],
  finance: [
    'finance',
    'financial',
    'bank',
    'banking',
    'payment',
    'payroll',
    'invoice',
    'accounting',
    'ledger',
    'tax',
    'invest',
    'portfolio',
    'fintech',
    'billing',
    'expense',
    'budget',
    'stripe',
    'treasury',
  ],
  'sales-crm': [
    'sales',
    'crm',
    'lead',
    'pipeline',
    'outbound',
    'prospect',
    'deal',
    'hubspot',
    'salesforce',
    'revenue',
    'quota',
    'demo',
    'close',
    'account',
  ],
  marketing: [
    'marketing',
    'campaign',
    'seo',
    'content',
    'social',
    'ads',
    'brand',
    'growth',
    'newsletter',
    'email-marketing',
    'copy',
    'launch',
    'analytics',
    'audience',
  ],
  'hr-recruiting': [
    'recruit',
    'hiring',
    'hr',
    'talent',
    'candidate',
    'interview',
    'onboard',
    'resume',
    'job',
    'people',
    'workforce',
    'payroll-hr',
    'ats',
  ],
  support: [
    'support',
    'ticket',
    'helpdesk',
    'customer-service',
    'chatbot',
    'faq',
    'zendesk',
    'intercom',
    'csat',
    'help-center',
    'service-desk',
  ],
  developer: [
    'dev',
    'developer',
    'code',
    'github',
    'deploy',
    'ci',
    'cd',
    'api',
    'sdk',
    'debug',
    'infra',
    'devops',
    'repository',
    'mcp',
    'server',
    'engineering',
    'tooling',
    'monitor',
    'log',
  ],
  productivity: [
    'productivity',
    'notes',
    'meeting',
    'calendar',
    'task',
    'workflow',
    'document',
    'wiki',
    'notion',
    'schedule',
    'planner',
    'organize',
    'summary',
    'digest',
  ],
  ecommerce: [
    'ecommerce',
    'e-commerce',
    'shop',
    'shopify',
    'store',
    'retail',
    'inventory',
    'order',
    'cart',
    'product',
    'merchant',
    'marketplace',
    'fulfillment',
  ],
  other: [],
};

function normalizeForMatch(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, ' ');
}

export function classifyIdea(idea: string, domain = ''): IdeaCategoryId {
  const haystack = normalizeForMatch(`${idea} ${domain.replace(/-/g, ' ')}`);
  let best: IdeaCategoryId = 'other';
  let bestScore = 0;

  for (const category of IDEA_CATEGORIES) {
    if (category.id === 'other') continue;
    const keywords = CATEGORY_KEYWORDS[category.id];
    let score = 0;
    for (const keyword of keywords) {
      const token = keyword.replace(/-/g, ' ');
      if (haystack.includes(token)) score += token.length > 4 ? 2 : 1;
    }
    if (score > bestScore) {
      bestScore = score;
      best = category.id;
    }
  }

  return bestScore > 0 ? best : 'other';
}

export function categoryLabelFor(id: IdeaCategoryId): string {
  return IDEA_CATEGORIES.find((c) => c.id === id)?.label ?? 'Other';
}

export function ideaShortText(text: string, max = 72): string {
  const trimmed = text.trim();
  if (trimmed.length <= max) return trimmed;
  const slice = trimmed.slice(0, max);
  const lastSpace = slice.lastIndexOf(' ');
  return `${(lastSpace > 40 ? slice.slice(0, lastSpace) : slice).trim()}…`;
}

export function categoriesPresentInIdeas(
  ideas: Array<{ category: IdeaCategoryId }>,
): IdeaCategory[] {
  const ids = new Set(ideas.map((i) => i.category));
  return IDEA_CATEGORIES.filter((c) => ids.has(c.id));
}
