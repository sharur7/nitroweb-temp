import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import LeadContent from './LeadContent';
import { fetchGitHubRepoStars } from '@/lib/github-repo';
import { fetchNitrostackNpmDownloads } from '@/lib/npm-downloads';

export const dynamic = 'force-dynamic';

interface Props {
  params: Promise<{ publicId: string }>;
}

export interface PublicLead {
  publicId: string;
  companyName: string;
  contactFirstName: string | null;
  mcpSpecImageUrl: string | null;
  architectureUrl: string | null;
  mcpVideoUrl: string | null;
  stage: string;
}

function getApiBase(): string {
  return (
    process.env.BACKEND_API_URL ??
    process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, '') ??
    'http://localhost:3001/api/v1'
  );
}

async function getLead(publicId: string): Promise<PublicLead | null> {
  try {
    const res = await fetch(`${getApiBase()}/public/leads/${publicId}`, {
      cache: 'no-store',
    });
    if (!res.ok) return null;
    const body = await res.json();
    if (body?.success && body.data) return body.data as PublicLead;
  } catch (error) {
    console.error('Error fetching lead:', error);
  }
  return null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { publicId } = await params;
  const lead = await getLead(publicId);
  const company = lead?.companyName ?? 'Your product';
  const title = `${company} × NitroStack — Make it AI-agent ready`;
  const description = `A production-ready MCP integration built for ${company}, so AI agents like ChatGPT and Claude can drive your product.`;
  return {
    title,
    description,
    robots: { index: false, follow: false },
    openGraph: {
      title,
      description,
      images: lead?.mcpSpecImageUrl
        ? [{ url: `https://nitrostack.ai/mcpspec/${publicId}?asset=spec` }]
        : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  };
}

export default async function NitroMcpLeadPage({ params }: Props) {
  const { publicId } = await params;
  const [lead, githubStars, npm] = await Promise.all([
    getLead(publicId),
    fetchGitHubRepoStars().catch(() => null),
    fetchNitrostackNpmDownloads().catch(() => null),
  ]);
  if (!lead) notFound();

  return (
    <LeadContent
      lead={lead}
      apiBase={getApiBase()}
      githubStars={githubStars}
      npmDownloads={npm?.total ?? null}
    />
  );
}
