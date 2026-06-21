import type { Metadata } from 'next';
import PageShell from '@/components/PageShell';
import UniversityProgramContent from './UniversityProgramContent';

export const metadata: Metadata = {
  title: 'NitroStack University Program — Workshop & Buildathon on Your Campus',
  description:
    'NitroStack and the MCP To The Moon community bring a workshop and buildathon to your university — students ship real MCP applications and get free frontier model access, internship interviews, and lifetime community access.',
  keywords: [
    'NitroStack University Program',
    'MCP workshop',
    'MCP buildathon',
    'campus AI workshop',
    'MCP To The Moon',
    'university AI program',
  ],
  alternates: {
    canonical: 'https://nitrostack.ai/university',
  },
  openGraph: {
    title: 'NitroStack University Program — Workshop & Buildathon on Your Campus',
    description:
      'Bring NitroStack + MCP To The Moon to your campus. Workshop + Buildathon, free frontier model access, internship fast-track.',
    url: 'https://nitrostack.ai/university',
    images: [
      {
        url: 'https://res.cloudinary.com/dbtfmldin/image/upload/v1781850552/mcp-to-the-moon_d8y1uj.png',
        width: 1024,
        height: 1024,
        alt: 'NitroStack University Program',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NitroStack University Program',
    description:
      'Workshop + Buildathon on your campus. Powered by NitroStack & MCP To The Moon.',
    site: '@nitrostack',
  },
};

export default function UniversityPage() {
  return (
    <PageShell>
      <UniversityProgramContent />
    </PageShell>
  );
}
