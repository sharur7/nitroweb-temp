'use client';

import React, { useMemo, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Check, Minus } from 'lucide-react';
import { BlogBackdrop, GradientTitle, TopGlow, glassControl, surface, surfaceHover } from '@/components/landing/surfaces';
import { cn } from '@/lib/utils';
import { track, trackWebCtaClicked } from '@/lib/posthog';
import { isCloudConsoleDestination } from '@/lib/web-cta';
import type { ModelPricingRow } from '@/lib/model-pricing';

type TabKey = 'compute' | 'requests' | 'platform' | 'security';

type Plan = {
  name: string;
  description: string;
  price: string;
  period?: string;
  priceNote: string;
  cta: string;
  ctaHref: string;
  highlighted?: boolean;
  sections: Array<{
    title: string;
    features: Array<{ text: string; included?: boolean; emphasize?: boolean }>;
  }>;
};

type ComparisonCell = {
  text: string;
  kind?: 'check' | 'dash' | 'default' | 'accent';
};

type ComparisonRow = {
  label: string;
  hobby: ComparisonCell;
  pro: ComparisonCell;
  enterprise: ComparisonCell;
};

type ComparisonCategory = {
  title: string;
  rows: ComparisonRow[];
};

const PRICING = {
  plans: {
    hobby: {
      monthlyPrice: 0,
      requestsPerMonth: '30k',
      requestsPerDay: '~1,000',
    },
    pro: {
      monthlyPrice: 30,
      requestsPerMonth: '300k',
      requestsPerDay: '~10,000',
    },
    enterprise: {}, // no set price — purely request-based
  },
  overagePerThousand: 0.1,
} as const;

const usd = (v: number) => `$${v.toFixed(2)}`;

function formatPerM(v?: number): string {
  return v && v > 0 ? `$${v.toFixed(2)}` : '–';
}

const Pricing = ({ models = [] }: { models?: ModelPricingRow[] }) => {
  const pathname = usePathname() ?? '/cloud/pricing';
  const [activeTab, setActiveTab] = useState<TabKey>('compute');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const plans: Plan[] = [
    {
      name: 'Hobby',
      description: 'For developers evaluating and building personal projects.',
      price: `$${PRICING.plans.hobby.monthlyPrice}`,
      period: '/mo',
      priceNote: 'Free, forever',
      cta: 'Get Started Free',
      ctaHref: 'https://cloud.nitrostack.ai/auth/login',
      sections: [
        {
          title: 'Compute',
          features: [
            { text: 'Scale-to-zero (cold starts)' },
            { text: 'Always-on instance', included: false },
          ],
        },
        {
          title: 'Requests',
          features: [
            { text: `${PRICING.plans.hobby.requestsPerMonth} requests/mo`, emphasize: true },
            { text: '30 req/min rate limit' },
            { text: 'Burst: 10 req/s for 30s' },
            { text: 'Overage (hard cut at limit)', included: false },
          ],
        },
        {
          title: 'Platform',
          features: [
            { text: 'GitHub deploy' },
            { text: 'NitroStudio included' },
            { text: 'Usage dashboard' },
            { text: 'Community support' },
          ],
        },
      ],
    },
    {
      name: 'Pro',
      description: 'For production teams running real MCP workloads.',
      price: `$${PRICING.plans.pro.monthlyPrice}`,
      period: '/org/mo',
      priceNote: `Billed monthly · ${usd(PRICING.overagePerThousand)} per 1k extra requests · beyond 10M, talk to us`,
      cta: 'Start with Pro',
      ctaHref: 'https://cloud.nitrostack.ai/auth/login',
      highlighted: true,
      sections: [
        {
          title: 'Compute',
          features: [
            { text: 'AutoScaling on Spikes', emphasize: true },
            { text: 'No cold starts', emphasize: true },
            { text: 'Premium compute nodes' },
          ],
        },
        {
          title: 'Requests',
          features: [
            { text: `${PRICING.plans.pro.requestsPerMonth} requests/mo included`, emphasize: true },
            { text: '300 req/min rate limit' },
            { text: 'Burst: 50 req/s for 60s' },
            { text: `Overage requests (up to 10M extra, ${usd(PRICING.overagePerThousand)} / 1k; beyond that, talk to us)*` },
          ],
        },
        {
          title: 'Platform',
          features: [
            { text: 'GitHub deploy' },
            { text: 'Custom domains' },
            { text: '7-day log retention' },
            { text: 'Usage analytics' },
            { text: 'Email support' },
          ],
        },
      ],
    },
    {
      name: 'Enterprise',
      description: 'Dedicated infrastructure, custom SLAs, and advanced controls.',
      price: 'Custom',
      priceNote: 'Starts at $250/mo · volume discounts',
      cta: 'Talk to Sales',
      ctaHref: 'https://cloud.nitrostack.ai/contact',
      sections: [
        {
          title: 'Compute',
          features: [
            { text: 'Dedicated node(s)', emphasize: true },
            { text: 'Always-on, custom min instances' },
            { text: '10+ max instances' },
          ],
        },
        {
          title: 'Requests & SLA',
          features: [
            { text: 'Custom request quota' },
            { text: 'Custom rate limits' },
            { text: '99.9% uptime SLA', emphasize: true },
            { text: 'Volume overage discounts' },
          ],
        },
        {
          title: 'Platform',
          features: [
            { text: 'RBAC & team management' },
            { text: 'Audit logs' },
            { text: 'Custom log retention' },
            { text: 'Dedicated Slack + SLA' },
            { text: 'Dedicated onboarding' },
          ],
        },
      ],
    },
  ];

  const comparisonData: Record<TabKey, ComparisonCategory[]> = {
    compute: [
      {
        title: 'Instance Configuration',
        rows: [
          {
            label: 'Always-on instance (min instances)',
            hobby: { text: '—', kind: 'dash' },
            pro: { text: '✓ min instances=1', kind: 'check' },
            enterprise: { text: 'Custom' },
          },
          {
            label: 'Cold starts',
            hobby: { text: 'Yes (~3-6s)' },
            pro: { text: 'None', kind: 'accent' },
            enterprise: { text: 'None' },
          },
        ],
      },
      {
        title: 'Scaling',
        rows: [
          {
            label: 'AutoScaling on Spikes',
            hobby: { text: '—', kind: 'dash' },
            pro: { text: 'Up to 3 instances (on demand)', kind: 'accent' },
            enterprise: { text: 'Custom (10+)' },
          },
          {
            label: 'Scale-to-zero',
            hobby: { text: '✓', kind: 'check' },
            pro: { text: 'Free tier instances only' },
            enterprise: { text: '—', kind: 'dash' },
          },
        ],
      },
    ],
    requests: [
      {
        title: 'Included Quota',
        rows: [
          {
            label: 'Requests / month',
            hobby: { text: `${PRICING.plans.hobby.requestsPerMonth}`, kind: 'accent' },
            pro: { text: `${PRICING.plans.pro.requestsPerMonth}`, kind: 'accent' },
            enterprise: { text: 'Custom' },
          },
          {
            label: 'Requests / day (avg)',
            hobby: { text: PRICING.plans.hobby.requestsPerDay },
            pro: { text: PRICING.plans.pro.requestsPerDay },
            enterprise: { text: 'Custom' },
          },
          {
            label: 'At limit behavior',
            hobby: { text: 'Hard cut - HTTP 429' },
            pro: { text: 'Continues, overage billed' },
            enterprise: { text: 'Negotiated' },
          },
        ],
      },
      {
        title: 'Rate Limits',
        rows: [
          {
            label: 'Sustained rate limit',
            hobby: { text: '30 req/min', kind: 'accent' },
            pro: { text: '300 req/min', kind: 'accent' },
            enterprise: { text: 'Custom' },
          },
          {
            label: 'Burst allowance',
            hobby: { text: '10 req/s for 30s' },
            pro: { text: '50 req/s for 60s' },
            enterprise: { text: 'Custom' },
          },
        ],
      },
      {
        title: 'Overage Pricing',
        rows: [
          {
            label: 'Overage rate',
            hobby: { text: '—', kind: 'dash' },
            pro: { text: `${usd(PRICING.overagePerThousand)} / 1k`, kind: 'accent' },
            enterprise: { text: 'Custom' },
          },
          {
            label: 'Usage alerts',
            hobby: { text: '✓ At 80%', kind: 'check' },
            pro: { text: '✓ At 80% + 100%', kind: 'check' },
            enterprise: { text: 'Custom thresholds' },
          },
        ],
      },
    ],
    platform: [
      {
        title: 'Deployments',
        rows: [
          {
            label: 'GitHub deploy',
            hobby: { text: 'Personal only' },
            pro: { text: '✓ Org repos', kind: 'check' },
            enterprise: { text: '✓', kind: 'check' },
          },
          {
            label: 'Custom domains',
            hobby: { text: '—', kind: 'dash' },
            pro: { text: '✓', kind: 'check' },
            enterprise: { text: '✓', kind: 'check' },
          },
          {
            label: 'Environment variables',
            hobby: { text: '✓', kind: 'check' },
            pro: { text: '✓', kind: 'check' },
            enterprise: { text: '✓', kind: 'check' },
          },
        ],
      },
      {
        title: 'Observability',
        rows: [
          {
            label: 'Usage dashboard',
            hobby: { text: '✓', kind: 'check' },
            pro: { text: '✓', kind: 'check' },
            enterprise: { text: '✓', kind: 'check' },
          },
          {
            label: 'Request analytics',
            hobby: { text: '—', kind: 'dash' },
            pro: { text: '✓', kind: 'check' },
            enterprise: { text: '✓', kind: 'check' },
          },
          {
            label: 'Log retention',
            hobby: { text: '1 day', kind: 'accent' },
            pro: { text: '7 days', kind: 'accent' },
            enterprise: { text: 'Custom' },
          },
        ],
      },
      {
        title: 'Tooling',
        rows: [
          {
            label: 'NitroStudio included',
            hobby: { text: '✓', kind: 'check' },
            pro: { text: '✓', kind: 'check' },
            enterprise: { text: '✓', kind: 'check' },
          },
          {
            label: 'SDK integration',
            hobby: { text: '✓', kind: 'check' },
            pro: { text: '✓', kind: 'check' },
            enterprise: { text: '✓', kind: 'check' },
          },
          {
            label: 'Team members',
            hobby: { text: '1', kind: 'accent' },
            pro: { text: 'Unlimited' },
            enterprise: { text: 'Unlimited + RBAC' },
          },
        ],
      },
      {
        title: 'Support',
        rows: [
          {
            label: 'Support channel',
            hobby: { text: 'Community Discord' },
            pro: { text: 'Email (48h SLA)' },
            enterprise: { text: 'Dedicated Slack' },
          },
          {
            label: 'Onboarding',
            hobby: { text: 'Self-serve + docs' },
            pro: { text: 'Self-serve + docs + Email' },
            enterprise: { text: 'Dedicated engineer' },
          },
          {
            label: 'Uptime SLA',
            hobby: { text: '—', kind: 'dash' },
            pro: { text: '—', kind: 'dash' },
            enterprise: { text: '99.9%' },
          },
        ],
      },
    ],
    security: [
      {
        title: 'Authentication',
        rows: [
          {
            label: 'API key auth',
            hobby: { text: '✓', kind: 'check' },
            pro: { text: '✓', kind: 'check' },
            enterprise: { text: '✓', kind: 'check' },
          },
          {
            label: 'RBAC & permissions',
            hobby: { text: '—', kind: 'dash' },
            pro: { text: '—', kind: 'dash' },
            enterprise: { text: '✓', kind: 'check' },
          },
        ],
      },
      {
        title: 'Isolation & Compliance',
        rows: [
          {
            label: 'Tenant isolation',
            hobby: { text: 'Environment-level' },
            pro: { text: 'Dedicated pool level' },
            enterprise: { text: 'Dedicated nodes' },
          },
          {
            label: 'Audit logs',
            hobby: { text: '—', kind: 'dash' },
            pro: { text: '—', kind: 'dash' },
            enterprise: { text: '✓', kind: 'check' },
          },
          {
            label: 'SOC 2 Type II',
            hobby: { text: 'Soon' },
            pro: { text: 'Soon' },
            enterprise: { text: '✓', kind: 'check' },
          },
          {
            label: 'Data residency options',
            hobby: { text: '—', kind: 'dash' },
            pro: { text: '—', kind: 'dash' },
            enterprise: { text: '✓', kind: 'check' },
          },
          {
            label: 'Custom IP allowlisting',
            hobby: { text: '—', kind: 'dash' },
            pro: { text: '—', kind: 'dash' },
            enterprise: { text: '✓', kind: 'check' },
          },
          {
            label: 'Network policies',
            hobby: { text: 'Default' },
            pro: { text: 'Default' },
            enterprise: { text: 'Custom firewall rules' },
          },
          {
            label: 'Migration assistance',
            hobby: { text: '—', kind: 'dash' },
            pro: { text: '—', kind: 'dash' },
            enterprise: { text: '✓', kind: 'check' },
          },
        ],
      },
    ],
  };

  const overageCards = [
    {
      label: 'Requests',
      price: usd(PRICING.overagePerThousand),
      unit: 'per 1,000 requests',
      note: 'Applies to Pro plans when usage-based billing is enabled.',
      tiers: [
        { range: 'Pro (beyond 300k/mo, up to 10M extra)', value: `${usd(PRICING.overagePerThousand)} / 1k` },
        { range: 'Beyond 10M extra', value: 'Custom — talk to us' },
        { range: 'Hobby', value: 'Hard cap — no overage' },
        { range: 'Enterprise', value: 'Custom' },
      ],
    },
    {
      label: 'Burst Capacity',
      price: 'Included',
      unit: 'on Pro plans',
      note: 'Burst scaling up to 50 req/s for 60s is included in Pro.',
      tiers: [
        { range: 'Hobby', value: '10 req/s, 30s' },
        { range: 'Pro', value: '50 req/s, 60s' },
        { range: 'Enterprise', value: 'Custom' },
      ],
    },
    {
      label: 'Enterprise Volume',
      price: 'Custom',
      unit: 'contract pricing',
      note: 'High-volume teams receive custom overage and committed use discounts.',
      tiers: [
        { range: 'Committed use', value: 'Available' },
        { range: 'Long-term contracts', value: 'Discounted' },
        { range: 'Dedicated infra', value: 'Included' },
      ],
    },
  ];

  const faqs = [
    {
      question: 'What counts as a request?',
      answer:
        'A request is any single HTTP call to your MCP server, including tool invocations and completion calls. Requests are counted at ingress, so retries count as separate requests. Requests returning HTTP 429 are not counted against quota.',
    },
    {
      question: 'What happens when I hit my request limit?',
      answer:
        `Hobby plans are hard-blocked after ${PRICING.plans.hobby.requestsPerMonth} requests until the next cycle. Pro plans continue serving traffic and bill overage at ${usd(PRICING.overagePerThousand)} per 1,000 requests beyond ${PRICING.plans.pro.requestsPerMonth}. You'll receive usage alerts at key thresholds so there are no surprises.`,
    },
    {
      question: 'What happens when my traffic spikes?',
      answer:
        'Pro includes auto-burst scaling up to 3 instances. Additional instances spin up automatically on spikes and spin down when traffic returns to normal.',
    },
    {
      question: "What are cold starts, and why don't Pro users get them?",
      answer:
        'Cold starts occur when scale-to-zero instances restart after inactivity. Hobby can see 3-6s startup delays. Pro keeps min instances warm, so requests are served without cold starts.',
    },
    {
      question: 'Can I run multiple MCP servers on a single Pro plan?',
      answer:
        'Pro includes one NitroApp and one NitroChat, each with separate domain and configuration. If you need more services or custom limits, Enterprise plans are available.',
    },
    {
      question: 'How is model usage billed?',
      answer:
        'NitroStudio, NitroChat, and NitroCloud deduct credits at the per-million-token rates in the table above. Input is the prompt, Output is the completion, and Cache Write / Cache Read apply when the provider supports prompt caching. Rates follow the live catalog and may change.',
    },
  ];

  const activeCategories = useMemo(() => comparisonData[activeTab], [activeTab]);

  const renderCell = (cell: ComparisonCell) => {
    if (cell.kind === 'check') {
      return <span className="text-signal-blue font-medium">{cell.text}</span>;
    }
    if (cell.kind === 'dash') {
      return <span className="text-muted-foreground/70">{cell.text}</span>;
    }
    if (cell.kind === 'accent') {
      return (
        <span className="inline-block rounded bg-signal-blue/10 px-2 py-0.5 text-xs font-medium text-signal-blue">
          {cell.text}
        </span>
      );
    }
    return <span>{cell.text}</span>;
  };

  return (
    <div className="relative isolate text-foreground mt-14 min-h-screen">
      <BlogBackdrop />
      <div className="mx-auto max-w-[1140px] space-y-24 px-5 py-16 sm:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.14em] text-[#187CF4] dark:text-[#7FB8FF]">Pricing</p>
          <GradientTitle className="mb-5">Plans and pricing</GradientTitle>
          <p className="mx-auto mb-6 max-w-lg font-poppins text-[15px] leading-relaxed text-muted-foreground sm:text-base">
            Simple, transparent pricing for every team size. Start free and scale with confidence.
          </p>
        </div>

        <div className="!mt-14 grid grid-cols-1 gap-4 md:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={cn(
                'relative flex flex-col overflow-hidden rounded-[22px] p-7',
                surface,
                surfaceHover,
                plan.highlighted && 'border-[#187CF4]/40! dark:border-[#187CF4]/40!'
              )}
            >
              {plan.highlighted && <TopGlow />}
              {plan.highlighted && (
                <div className="absolute right-5 top-5">
                  <div className="relative">
                    <div className="relative rounded-full bg-[#187CF4] px-3 py-1 shadow-[0_8px_24px_-10px_rgba(24,124,244,0.8)]">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-medium text-white">
                          Most Popular
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div className="mb-6">
                <h3 className="mb-3 font-poppins text-[1.15rem]! font-medium! leading-snug! text-foreground">
                  {plan.name}
                </h3>
                <div className="flex items-baseline gap-2 flex-wrap">
                  <span className="font-poppins text-[2.5rem] font-normal leading-none tracking-[-0.03em] text-foreground">
                    {plan.price}
                  </span>
                  {plan.period && plan.price !== '$0' && plan.price !== 'Custom' && (
                    <span className="font-body text-sm text-muted-foreground">
                      {plan.period}
                    </span>
                  )}
                  {plan.price === '$0' && (
                    <span className="font-body text-sm text-muted-foreground">{plan.period}</span>
                  )}
                </div>
                <p className="font-body text-sm text-muted-foreground mt-4">
                  {plan.description}
                </p>
                <p className="font-body text-xs text-muted-foreground mt-2">
                  {plan.priceNote}
                </p>
              </div>

              <div className="mb-8 flex-1 space-y-5 border-t border-foreground/10 pt-6">
                {plan.sections.map((section) => (
                  <div key={section.title}>
                    <p className="mb-2 text-[11px] uppercase tracking-wider text-muted-foreground/80 font-medium">
                      {section.title}
                    </p>
                    <div className="space-y-2.5">
                      {section.features.map((feature) => (
                        <div key={feature.text} className="flex items-start gap-2.5">
                          {feature.included === false ? (
                            <Minus className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground/60" />
                          ) : (
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#187CF4]" />
                          )}
                          <span
                            className={cn(
                              'font-body text-sm',
                              feature.included === false ? 'text-muted-foreground/70' : 'text-muted-foreground',
                              feature.emphasize && 'text-foreground font-medium'
                            )}
                          >
                            {feature.text}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <a
                href={plan.ctaHref}
                className={cn(
                  'flex h-11 w-full items-center justify-center rounded-full px-6 font-poppins text-sm font-medium transition-colors',
                  plan.highlighted
                    ? 'bg-[#187CF4] text-white shadow-[0_8px_24px_-10px_rgba(24,124,244,0.8)] hover:bg-[#1565D8]'
                    : cn(glassControl, 'text-foreground hover:text-[#187CF4] dark:hover:text-[#7FB8FF]')
                )}
                onClick={() => {
                  track('biz_pricing_cta_clicked', {
                    plan: plan.name.toLowerCase(),
                    cta_label: plan.cta,
                    destination: plan.ctaHref.includes('/contact') ? 'internal_contact' : 'external_signup',
                    billing_period: 'monthly',
                  });
                  if (isCloudConsoleDestination(plan.ctaHref)) {
                    try {
                      const url = new URL(plan.ctaHref);
                      trackWebCtaClicked({
                        cta_id: `pricing_plan_${plan.name.toLowerCase().replace(/\s+/g, '_')}`,
                        destination: `${url.origin}${url.pathname}`,
                        source_page: pathname,
                        source_section: 'pricing_card',
                        cta_label: plan.cta,
                      });
                    } catch {
                      /* ignore */
                    }
                  }
                }}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>

        <div className="!mt-6 text-center">
          <p className="font-mono text-xs text-muted-foreground">
            * Overage allowed when usage based billing is enabled.
          </p>
        </div>

        <section className="space-y-6">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="mb-3 font-poppins text-[2rem]! font-normal! leading-[1.12]! tracking-[-0.03em]! sm:text-[2.75rem]!">Compare all features</h2>
            <p className="text-muted-foreground">Every detail, side by side.</p>
          </div>
          <div className="mx-auto w-full max-w-full overflow-x-auto [-webkit-overflow-scrolling:touch] sm:w-fit">
            <div className={cn("mx-auto grid min-w-[min(100%,36rem)] grid-cols-2 gap-1 rounded-2xl p-1 sm:inline-flex sm:min-w-0 sm:grid-cols-none sm:rounded-full", glassControl)}>
            {(
              [
                ['compute', 'Compute'],
                ['requests', 'Requests'],
                ['platform', 'Platform'],
                ['security', 'Security & Compliance'],
              ] as Array<[TabKey, string]>
            ).map(([key, label]) => (
              <button
                key={key}
                className={cn(
                  'cursor-pointer rounded-full px-3 py-2 text-xs transition-colors sm:px-4 sm:text-sm',
                  activeTab === key ? 'bg-[#187CF4] text-white' : 'text-muted-foreground hover:bg-[#187CF4]/10 hover:text-[#187CF4]'
                )}
                onClick={() => setActiveTab(key)}
              >
                {label}
              </button>
            ))}
            </div>
          </div>
          <div className={cn("overflow-x-auto rounded-[22px]", surface)}>
            <table className="min-w-full border-separate border-spacing-0">
              <thead>
                <tr>
                  <th className="bg-background/90 px-5 py-4 text-left text-sm font-medium border-b border-border border-r border-border">
                    Feature
                  </th>
                  <th className="bg-background/90 px-5 py-4 text-left text-sm font-medium border-b border-border border-r border-border">
                    Hobby
                  </th>
                  <th className="bg-signal-blue/10 px-5 py-4 text-left text-sm font-medium border-b border-border border-r border-border">
                    Pro
                  </th>
                  <th className="bg-background/90 px-5 py-4 text-left text-sm font-medium border-b border-border">
                    Enterprise
                  </th>
                </tr>
              </thead>
              <tbody>
                {activeCategories.map((category) => (
                  <React.Fragment key={category.title}>
                    <tr>
                      <td
                        colSpan={4}
                        className="bg-white/[0.03] px-5 py-2 text-[11px] uppercase tracking-wider text-muted-foreground border-b border-border"
                      >
                        {category.title}
                      </td>
                    </tr>
                    {category.rows.map((row) => (
                      <tr key={row.label}>
                        <td className="px-5 py-3.5 text-sm text-muted-foreground border-b border-border border-r border-border">
                          {row.label}
                        </td>
                        <td className="px-5 py-3.5 text-sm border-b border-border border-r border-border">
                          {renderCell(row.hobby)}
                        </td>
                        <td className="px-5 py-3.5 text-sm bg-signal-blue/5 border-b border-border border-r border-border">
                          {renderCell(row.pro)}
                        </td>
                        <td className="px-5 py-3.5 text-sm border-b border-border">{renderCell(row.enterprise)}</td>
                      </tr>
                    ))}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="space-y-6">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="mb-3 font-poppins text-[2rem]! font-normal! leading-[1.12]! tracking-[-0.03em]! sm:text-[2.75rem]!">Overage pricing details</h2>
            <p className="text-muted-foreground">Clear rules for traffic beyond included quotas.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {overageCards.map((card) => (
              <div key={card.label} className={cn("rounded-[22px] p-6", surface)}>
                <p className="text-[11px] uppercase tracking-wider text-muted-foreground mb-2">{card.label}</p>
                <p className="font-poppins text-3xl font-normal tracking-[-0.03em]">{card.price}</p>
                <p className="text-sm text-muted-foreground mb-3">{card.unit}</p>
                <p className="text-sm text-muted-foreground mb-3">{card.note}</p>
                <div className="space-y-1.5">
                  {card.tiers.map((tier) => (
                    <div
                      key={tier.range}
                      className="flex items-center justify-between rounded-md bg-background/20 border border-border/50 px-2.5 py-1.5 text-xs"
                    >
                      <span className="text-muted-foreground">{tier.range}</span>
                      <span className="text-signal-blue font-medium">{tier.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-6">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="mb-3 font-poppins text-[2rem]! font-normal! leading-[1.12]! tracking-[-0.03em]! sm:text-[2.75rem]!">Model pricing</h2>
            <p className="text-muted-foreground">
              Per-million-token USD rates for NitroStudio, NitroChat, and NitroCloud.
            </p>
          </div>
          <div className={cn("overflow-x-auto rounded-[22px]", surface)}>
            <table className="min-w-full border-separate border-spacing-0">
              <thead>
                <tr>
                  <th className="bg-background/90 px-5 py-4 text-left text-sm font-medium border-b border-border border-r border-border">
                    Model
                  </th>
                  <th className="bg-background/90 px-5 py-4 text-left text-sm font-medium border-b border-border border-r border-border">
                    Input
                  </th>
                  <th className="bg-background/90 px-5 py-4 text-left text-sm font-medium border-b border-border border-r border-border">
                    Cache Write
                  </th>
                  <th className="bg-background/90 px-5 py-4 text-left text-sm font-medium border-b border-border border-r border-border">
                    Cache Read
                  </th>
                  <th className="bg-background/90 px-5 py-4 text-left text-sm font-medium border-b border-border">
                    Output
                  </th>
                </tr>
              </thead>
              <tbody>
                {models.length === 0 ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-5 py-10 text-center text-sm text-muted-foreground"
                    >
                      Model pricing is temporarily unavailable.
                    </td>
                  </tr>
                ) : (
                  models.map((model) => (
                    <tr key={model.id}>
                      <td className="px-5 py-3.5 border-b border-border border-r border-border">
                        <div className="text-sm text-foreground">{model.name}</div>
                        {model.provider ? (
                          <div className="text-xs text-muted-foreground mt-0.5">{model.provider}</div>
                        ) : null}
                      </td>
                      <td className="px-5 py-3.5 text-sm font-mono border-b border-border border-r border-border">
                        {formatPerM(model.pricing.inputPerM)}
                      </td>
                      <td className="px-5 py-3.5 text-sm font-mono border-b border-border border-r border-border">
                        {formatPerM(model.pricing.cacheWritePerM)}
                      </td>
                      <td className="px-5 py-3.5 text-sm font-mono border-b border-border border-r border-border">
                        {formatPerM(model.pricing.cacheReadPerM)}
                      </td>
                      <td className="px-5 py-3.5 text-sm font-mono border-b border-border">
                        {formatPerM(model.pricing.outputPerM)}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>

        <section className="grid grid-cols-1 gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#187CF4] dark:text-[#7FB8FF]">FAQ</p>
            <h2 className="mt-3 mb-3 font-poppins text-[2rem]! font-normal! leading-[1.12]! tracking-[-0.03em]! sm:text-[2.75rem]!">Frequently asked questions</h2>
            <p className="max-w-sm text-[15px] leading-relaxed text-muted-foreground">Everything you need to know before you deploy.</p>
          </div>
          <div className="divide-y divide-foreground/10 border-y border-foreground/10">
            {faqs.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div key={faq.question}>
                  <button
                    className="group flex w-full cursor-pointer items-center justify-between gap-6 py-5 text-left"
                    onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                  >
                    <span className="text-[15px] transition-colors group-hover:text-[#187CF4] md:text-base">{faq.question}</span>
                    <span
                      className={cn(
                        'shrink-0 transition-transform duration-300',
                        isOpen ? 'rotate-180 text-[#187CF4]' : 'text-foreground/40'
                      )}
                    >
                      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    </span>
                  </button>
                  {isOpen && <p className="-mt-1 pb-6 pr-12 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">{faq.answer}</p>}
                </div>
              );
            })}
          </div>
        </section>

        <section className={cn("relative flex flex-col gap-6 overflow-hidden rounded-[22px] p-8 sm:p-10 md:flex-row md:items-center md:justify-between", surface)}>
          <TopGlow />
          <div>
            <h3 className="relative mb-2 font-poppins text-[1.6rem]! font-medium! leading-snug! tracking-[-0.02em]!">Deploy your first MCP server in minutes.</h3>
            <p className="text-muted-foreground">
              No credit card required for Hobby. Upgrade when you are ready or talk to us about Enterprise.
            </p>
          </div>
          <div className="flex gap-3">
            <a
              href="https://cloud.nitrostack.ai/contact"
              className={cn("relative inline-flex h-11 items-center whitespace-nowrap rounded-full px-6 text-sm font-medium transition-colors hover:text-[#187CF4]", glassControl)}
              onClick={() =>
                trackWebCtaClicked({
                  cta_id: 'pricing_footer_talk_to_sales',
                  destination: 'https://cloud.nitrostack.ai/contact',
                  source_page: pathname,
                  source_section: 'pricing_footer',
                  cta_label: 'Talk to Sales',
                })
              }
            >
              Talk to Sales
            </a>
            <a
              href="https://cloud.nitrostack.ai/auth/login"
              className="inline-flex h-11 items-center whitespace-nowrap rounded-full bg-[#187CF4] px-6 text-sm font-medium text-white transition-colors hover:bg-[#1565D8]"
              onClick={() =>
                trackWebCtaClicked({
                  cta_id: 'pricing_footer_start_free',
                  destination: 'https://cloud.nitrostack.ai/auth/login',
                  source_page: pathname,
                  source_section: 'pricing_footer',
                  cta_label: 'Start for Free',
                })
              }
            >
              Start for Free
            </a>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Pricing;
