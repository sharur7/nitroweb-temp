import { ScrollFillText } from '@/components/landing/ScrollTone';
import {
  formatStatForCopy,
  resolvePlatformStats,
  type PlatformStats,
} from '@/lib/platform-stats';

function buildFaqs(stats: PlatformStats, includeRequests: boolean) {
  const deployments = formatStatForCopy(stats.deployments);
  const whoUses = includeRequests
    ? `Teams building custom MCP servers use NitroStack in production. Public figures include ${deployments} NitroCloud deployments, ${formatStatForCopy(stats.requests)} requests, live npm installs of the SDK, and a 2,500-member Discord. Named customer stories and published use cases live on this site for teams that chose to go on the record.`
    : `Teams building custom MCP servers use NitroStack in production. Public figures include more than ${deployments} NitroCloud deployments, live npm installs of the SDK, and a 2,500-member Discord. Named customer stories and published use cases live on this site for teams that chose to go on the record.`;

  return [
    {
      question: 'What is NitroStack?',
      answer:
        'NitroStack is the full-stack platform for production MCP. You build servers with the open-source TypeScript SDK and CLI, inspect tools in NitroStudio, and deploy on NitroCloud. NitroChat is an optional white-label chat UI. The product is for teams that ship custom MCP tools from their own APIs, not a catalog of prebuilt connectors.',
    },
    {
      question: 'What is the Model Context Protocol (MCP)?',
      answer:
        'Model Context Protocol is an open standard that lets AI agents call tools, read resources, and use prompts through a shared interface. An MCP server exposes those capabilities to clients such as ChatGPT, Claude, and custom agents. NitroStack is the development platform for writing, testing, and hosting those servers in production.',
    },
    {
      question: 'How is NitroStack different from connector marketplaces?',
      answer:
        "Connector marketplaces sell a list of prebuilt integrations. NitroStack is a development platform: you write MCP servers against your APIs, auth, and business logic. The SDK handles TypeScript types and validation, Studio is the inspector, and Cloud hosts what you ship. You own the tools instead of depending on someone else's connector catalog.",
    },
    {
      question: 'Is NitroStack open source?',
      answer:
        'Yes. The NitroStack SDK, CLI, and widgets are open source on GitHub and install from npm as @nitrostack/cli, @nitrostack/core, and @nitrostack/widgets. NitroStudio and NitroCloud are the commercial products around that core. You can start locally from the documentation without a credit card.',
    },
    {
      question: 'How do I deploy an MCP server with NitroStack?',
      answer:
        'Create a server with the NitroStack SDK, test tool calls in NitroStudio, then deploy to NitroCloud. Cloud provides push-to-deploy hosting, scale-to-zero, custom domains, and TLS. The documentation covers the first project. Teams that want a guided POC can apply from the free-pocs page or book a call.',
    },
    {
      question: 'Is NitroStack ready for enterprise use?',
      answer:
        'Yes. The SDK ships OAuth 2.1 with PKCE, JWT, and API key auth. NitroCloud encrypts secrets with AES-256 and supports custom domains with TLS. The Enterprise plan adds dedicated nodes, tenant isolation, RBAC and team management, audit logs, data residency options, SOC 2 Type II, a 99.9% uptime SLA, and dedicated onboarding with a shared Slack channel. A DPA is available for procurement.',
    },
    {
      question: 'Who uses NitroStack?',
      answer: whoUses,
    },
  ];
}

interface LandingFaqProps {
  platformStats?: PlatformStats | null;
}

export function LandingFaq({ platformStats }: LandingFaqProps) {
  const stats = resolvePlatformStats(platformStats);
  const faqs = buildFaqs(stats, stats.requests > 0);

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <section id="faq" className="relative w-full py-20 sm:py-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div className="relative mx-auto grid w-full max-w-[1320px] grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#1366D6] dark:text-[#7FB8FF]">FAQ</p>
          <h2 className="mt-3 text-balance font-poppins text-[1.9rem]! font-normal! leading-[1.12]! tracking-[-0.03em]! text-foreground sm:text-[2.4rem]!">
            <ScrollFillText text="What should I know before building with NitroStack?" />
          </h2>
          <p className="mt-4 max-w-md font-poppins text-[15px] leading-relaxed text-muted-foreground">
            What the product is, how it differs from connector catalogs, licensing, enterprise readiness, and how to deploy.
          </p>
          <p className="mt-6 text-sm text-muted-foreground">
            Still have a question?{' '}
            <a
              href="https://docs.nitrostack.ai/docs/support"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#1366D6] underline-offset-4 hover:underline dark:text-[#7FB8FF]"
            >
              Get support
            </a>{' '}
            or{' '}
            <a
              href="https://discord.gg/QkYesRzU4r"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#1366D6] underline-offset-4 hover:underline dark:text-[#7FB8FF]"
            >
              ask on Discord
            </a>
            .
          </p>
        </div>

        <div className="divide-y divide-foreground/10 border-y border-border">
          {faqs.map((item, i) => (
            <details key={item.question} className="group" open={i === 0}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left [&::-webkit-details-marker]:hidden">
                <h3 className="font-poppins text-base! font-normal! leading-snug! tracking-[-0.01em]! text-foreground transition-colors group-hover:text-[#1366D6] sm:text-[17px]!">
                  {item.question}
                </h3>
                <span className="shrink-0 text-foreground/40 transition-transform duration-300 group-open:rotate-180 group-open:text-[#1366D6]">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </span>
              </summary>
              <p className="-mt-1 pb-6 pr-10 font-poppins text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
