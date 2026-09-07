import type { Metadata } from 'next';
import PageShell from '@/components/PageShell';
import FreePocsContent from './FreePocsContent';

export const metadata: Metadata = {
  title: 'Get a Free MCP POC — NitroStack',
  description:
    'Tell us about your product and get a free MCP proof of concept from NitroStack. We help you expose your product to ChatGPT, Claude, and other MCP-compatible agents.',
  keywords: [
    'free MCP POC',
    'MCP proof of concept',
    'NitroStack',
    'MCP server',
    'ChatGPT integration',
    'Claude integration',
    'Model Context Protocol',
  ],
  alternates: {
    canonical: 'https://nitrostack.ai/free-pocs',
  },
  openGraph: {
    title: 'Get a Free MCP POC — NitroStack',
    description:
      'Apply for a free MCP proof of concept. We build a small integration that lets AI agents drive your product.',
    url: 'https://nitrostack.ai/free-pocs',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'NitroStack Free MCP POC',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Get a Free MCP POC — NitroStack',
    description: 'Apply for a free MCP proof of concept from NitroStack.',
    site: '@nitrostack',
  },
};

export default function FreePocsPage() {
  return (
    <PageShell>
      <FreePocsContent />
    </PageShell>
  );
}
