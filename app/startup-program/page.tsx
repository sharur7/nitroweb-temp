import type { Metadata } from 'next';
import PageShell from '@/components/PageShell';
import StartupProgramContent from './StartupProgramContent';

export const metadata: Metadata = {
  title:
    'NitroStack Startup Partner Program — Make Your SaaS AI-Agent Ready',
  description:
    'Join NitroStack as a Startup Partner and get a production-ready MCP integration for one of your product workflows. We build a small POC that exposes your product to ChatGPT, Claude and other MCP-compatible agents.',
  keywords: [
    'NitroStack',
    'Startup Partner Program',
    'MCP integration',
    'AI agent ready',
    'MCP POC',
    'ChatGPT integration',
    'Claude integration',
    'SaaS AI',
    'Model Context Protocol',
    'MCP server',
    'agentic SaaS',
  ],
  alternates: {
    canonical: 'https://nitrostack.ai/startup-program',
  },
  openGraph: {
    title: 'NitroStack Startup Partner Program — Make Your SaaS AI-Agent Ready',
    description:
      'Get a production-grade MCP integration built for one of your product workflows. Limited partner slots available.',
    url: 'https://nitrostack.ai/startup-program',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'NitroStack Startup Partner Program',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NitroStack Startup Partner Program',
    description:
      'Make your SaaS AI-agent ready. Apply for a free MCP POC from NitroStack.',
    site: '@nitrostack',
  },
};

export default function StartupProgramPage() {
  return (
    <PageShell>
      <StartupProgramContent />
    </PageShell>
  );
}
