import type { Metadata } from 'next';
import PageShell from '@/components/PageShell';
import StudentsProgramContent from './StudentsProgramContent';

export const metadata: Metadata = {
  title: 'NitroStack Students Program — Nominate Your University & Claim Perks',
  description:
    'Nominate your university for the NitroStack × MCP To The Moon workshop + buildathon. Claim free frontier model access, free MCP deployments, internship fast-track, and lifetime community access.',
  keywords: [
    'NitroStack Students',
    'student MCP program',
    'university nomination',
    'MCP buildathon',
    'free model credits',
    'student community',
  ],
  alternates: {
    canonical: 'https://nitrostack.ai/students-program',
  },
  openGraph: {
    title: 'NitroStack Students Program — Nominate Your University',
    description:
      'Get NitroStack + MCP To The Moon on your campus. Nominate now and claim student perks.',
    url: 'https://nitrostack.ai/students-program',
    images: [
      {
        url: 'https://res.cloudinary.com/dbtfmldin/image/upload/v1781850552/mcp-to-the-moon_d8y1uj.png',
        width: 1024,
        height: 1024,
        alt: 'NitroStack Students Program',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NitroStack Students Program',
    description: 'Nominate your campus. Build MCPs. Get hired.',
    site: '@nitrostack',
  },
};

export default function StudentsProgramPage() {
  return (
    <PageShell>
      <StudentsProgramContent />
    </PageShell>
  );
}
