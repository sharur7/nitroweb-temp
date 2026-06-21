import type { Metadata } from 'next';
import PageShell from '@/components/PageShell';
import McpToTheMoonPartnership from './McpToTheMoonPartnership';

export const metadata: Metadata = {
  title: 'NitroStack × MCP To The Moon — Exclusive Partnership',
  description:
    'NitroStack and the MCP To The Moon community have joined forces. Inside: the MoonPack creator program, summit speakers backing it, and how to get involved.',
  keywords: [
    'NitroStack',
    'MCP To The Moon',
    'MoonPack',
    'MCP partnership',
    'MCP community',
    'MCP creator program',
  ],
  alternates: {
    canonical: 'https://nitrostack.ai/mcptothemoon',
  },
  openGraph: {
    title: 'NitroStack × MCP To The Moon — Exclusive Partnership',
    description:
      'The MCP To The Moon community partnered with NitroStack. MoonPack is here. Push MCP to the moon.',
    url: 'https://nitrostack.ai/mcptothemoon',
    images: [
      {
        url: 'https://res.cloudinary.com/dbtfmldin/image/upload/v1781850552/mcp-to-the-moon_d8y1uj.png',
        width: 1024,
        height: 1024,
        alt: 'NitroStack × MCP To The Moon',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NitroStack × MCP To The Moon',
    description:
      'Exclusive partnership. MoonPack is here — the NitroStack creator program for the MCP To The Moon community.',
    site: '@nitrostack',
  },
};

export default function McpToTheMoonPage() {
  return (
    <PageShell>
      <McpToTheMoonPartnership />
    </PageShell>
  );
}
