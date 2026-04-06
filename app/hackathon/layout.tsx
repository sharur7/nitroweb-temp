import type { Metadata } from 'next';
import type { ReactNode } from 'react';

const hackathonEventSchema = {
  '@context': 'https://schema.org',
  '@type': 'Event',
  name: 'NitroStack MCP Hackathon — 48-Hour Build Sprint',
  description:
    'A 48-hour hackathon for developers to build, deploy, and ship production-ready MCP servers using the NitroStack SDK, CLI, and NitroCloud. $5,000 grand prize plus category awards.',
  startDate: '2026-04-17',
  endDate: '2026-04-19',
  eventStatus: 'https://schema.org/EventScheduled',
  eventAttendanceMode: 'https://schema.org/OnlineEventAttendanceMode',
  location: {
    '@type': 'VirtualLocation',
    url: 'https://nitrostack.ai/hackathon',
  },
  organizer: {
    '@type': 'Organization',
    name: 'NitroStack',
    url: 'https://nitrostack.ai',
  },
  offers: [
    {
      '@type': 'Offer',
      name: 'Grand Prize',
      price: '5000',
      priceCurrency: 'USD',
    },
    {
      '@type': 'Offer',
      name: 'Category Prize',
      price: '1000',
      priceCurrency: 'USD',
    },
  ],
  url: 'https://nitrostack.ai/hackathon',
  image: 'https://nitrostack.ai/og-image.png',
};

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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(hackathonEventSchema) }}
      />
    </>
  );
}
