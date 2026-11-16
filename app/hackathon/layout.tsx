import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'NitroStack MCP Hackathon — 48hr Build Sprint | $5,000 Grand Prize',
  description:
    'Register for NitroStack\'s 48-hour MCP hackathon. Build and deploy a production-ready MCP server using the NitroStack SDK and NitroCloud. $5,000 grand prize, $3,000 in category awards. Real integrations, live deployments, production judging.',
  keywords: [
    'MCP hackathon',
    'AI hackathon',
    'MCP server competition',
    'build MCP server',
    'Model Context Protocol hackathon',
    'AI developer challenge',
    'NitroStack hackathon',
    'agentic AI competition',
    'MCP app contest',
    'developer hackathon 2026',
  ],
  alternates: {
    canonical: 'https://nitrostack.ai/hackathon',
  },
  openGraph: {
    title: 'NitroStack MCP Hackathon — 48hr Build Sprint | $5,000 Grand Prize',
    description:
      'Build and deploy a production-ready MCP server in 48 hours. $5,000 grand prize, $3,000 in category awards. Real integrations. Live deployments. Production judging.',
    url: 'https://nitrostack.ai/hackathon',
    type: 'website',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'NitroStack MCP Hackathon' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NitroStack MCP Hackathon — $5,000 Grand Prize',
    description: '48-hour sprint. Build production MCP servers. $5,000 grand prize + $3,000 in category awards.',
    site: '@nitrostack',
  },
};

export default function HackathonLayout({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
    </>
  );
}
