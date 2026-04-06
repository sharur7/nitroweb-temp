import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'NitroCloud Early Access — Deploy MCP Agents & MCP Servers at Scale',
  description:
    'Apply for early access to NitroCloud — the managed platform for deploying MCP servers, MCP apps, and agentic AI at scale. Priority support, product influence, and exclusive pricing for early teams.',
  keywords: [
    'NitroCloud early access',
    'deploy MCP server',
    'MCP app',
    'MCP agents',
    'agentic AI',
    'MCP hosting early access',
    'MCP cloud access',
  ],
  alternates: {
    canonical: 'https://nitrostack.ai/cloud/early-access',
  },
  openGraph: {
    title: 'NitroCloud Early Access — Deploy MCP Agents & MCP Servers at Scale',
    description: 'Apply to be among the first teams to deploy MCP servers, MCP apps, and agentic AI agents on NitroCloud.',
    url: 'https://nitrostack.ai/cloud/early-access',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'NitroCloud Early Access' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NitroCloud Early Access — Deploy MCP Servers at Scale',
    description: 'Apply for early access to NitroCloud. Deploy MCP servers, MCP apps, and agentic AI with auto-scaling infrastructure.',
    site: '@nitrostack',
  },
};

export default function EarlyAccessLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
