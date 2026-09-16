import {
  FALLBACK_PLATFORM_STATS,
  formatStatForCopy,
  type PlatformStats,
} from '@/lib/platform-stats';

function buildFaqs(stats: PlatformStats, includeRequests: boolean) {
  const deployments = formatStatForCopy(stats.deployments);
  const toolCalls = formatStatForCopy(stats.toolCalls);
  const whoUses = includeRequests
    ? `Teams building custom MCP servers use NitroStack in production. Public figures include ${deployments} NitroCloud deployments, ${formatStatForCopy(stats.requests)} requests, ${toolCalls} authenticated tool calls, live npm installs of the SDK, and a 2,500-member Discord. Named customer stories and published use cases live on this site for teams that chose to go on the record.`
    : `Teams building custom MCP servers use NitroStack in production. Public figures include more than ${deployments} NitroCloud deployments, ${toolCalls} authenticated tool calls, live npm installs of the SDK, and a 2,500-member Discord. Named customer stories and published use cases live on this site for teams that chose to go on the record.`;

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
      question: 'Who uses NitroStack?',
      answer: whoUses,
    },
  ];
}

interface LandingFaqProps {
  platformStats?: PlatformStats | null;
}

export function LandingFaq({ platformStats }: LandingFaqProps) {
  const includeRequests = Boolean(platformStats && platformStats.requests > 0);
  const stats = platformStats ?? FALLBACK_PLATFORM_STATS;
  const faqs = buildFaqs(
    {
      deployments: stats.deployments > 0 ? stats.deployments : FALLBACK_PLATFORM_STATS.deployments,
      requests: stats.requests,
      toolCalls: stats.toolCalls > 0 ? stats.toolCalls : FALLBACK_PLATFORM_STATS.toolCalls,
    },
    includeRequests,
  );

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
    <section id="faq" className="relative w-full overflow-hidden bg-background py-16 sm:py-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div className="relative mx-auto w-full max-w-3xl px-4 sm:px-6">
        <div className="mx-auto flex w-fit items-center gap-2 rounded-full border border-border bg-muted/70 px-4 py-1.5">
          <span className="font-poppins text-[11px] font-semibold uppercase tracking-[0.18em] text-[#187CF4] dark:text-[#9BD0FF]">
            FAQ
          </span>
        </div>
        <h2 className="mt-6 text-balance text-center font-poppins text-3xl font-bold leading-[1.15] tracking-[-0.03em] text-foreground sm:text-4xl md:text-[2.75rem]">
          What should I know before building with NitroStack?
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-center font-poppins text-sm leading-relaxed text-muted-foreground sm:text-base">
          NitroStack is a production MCP platform: open-source SDK, NitroStudio for testing,
          and NitroCloud for hosting. The answers below cover what the product is, how it
          differs from connector catalogs, licensing, and how to deploy. Case studies and use
          cases on this site show named teams and real servers.
        </p>

        <div className="mt-12 divide-y divide-border border-y border-border">
          {faqs.map((item) => (
            <div key={item.question} className="py-6">
              <h3 className="font-poppins text-lg font-semibold leading-snug tracking-tight text-foreground">
                {item.question}
              </h3>
              <p className="mt-3 font-poppins text-sm leading-relaxed text-foreground/65 sm:text-[15px]">
                {item.answer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
