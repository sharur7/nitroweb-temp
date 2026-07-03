import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PageShell from '@/components/PageShell';
import { isMongoObjectId } from '@/lib/mongo-id';
import UniversityHackathonContent from './UniversityHackathonContent';

export const revalidate = 0; // dynamic page

interface Props {
  params: Promise<{ id: string }>;
}

function getApiBase(): string {
  return process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, '') ?? 'http://localhost:3001/api/v1';
}

async function getUniversityDetails(id: string) {
  if (!isMongoObjectId(id)) return null;

  try {
    const base = getApiBase();
    const res = await fetch(`${base}/hackathon/university/${id}`, {
      next: { revalidate: 10 }, // cache for 10 seconds
    });
    if (!res.ok) return null;
    const body = await res.json();
    if (body && body.success && body.data) {
      return body.data;
    }
  } catch (error) {
    console.error('Error fetching university details:', error);
  }
  return null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const university = await getUniversityDetails(id);

  if (!university) {
    return {
      title: 'University Hackathon | NitroStack',
      description: 'Join the NitroStack campus hackathon. Ship real MCP applications.',
    };
  }

  const name = university.name;
  return {
    title: `NitroStack Hackathon at ${name} — Register Your Team`,
    description: `Announcing the NitroStack × MCP To The Moon Buildathon at ${name} on ${university.date}. Register your team and build the future of agentic AI.`,
    alternates: {
      canonical: `https://nitrostack.ai/university/${id}`,
    },
    openGraph: {
      title: `NitroStack Hackathon at ${name}`,
      description: `Join the 48-hour build sprint at ${name} on ${university.date}. Ship real MCP servers, win prizes, and fast-track to internships.`,
      url: `https://nitrostack.ai/university/${id}`,
      images: university.logo ? [{ url: university.logo }] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title: `NitroStack Hackathon at ${name}`,
      description: `Buildathon on campus. Powered by NitroStack & MCP To The Moon.`,
      site: '@nitrostack',
    },
  };
}

export default async function UniversityHackathonPage({ params }: Props) {
  const { id } = await params;
  if (!isMongoObjectId(id)) {
    notFound();
  }

  const university = await getUniversityDetails(id);
  if (!university) {
    notFound();
  }

  return (
    <PageShell>
      <UniversityHackathonContent university={university} apiBase={getApiBase()} />
    </PageShell>
  );
}
