import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PageShell from '@/components/PageShell';
import { isMongoObjectId } from '@/lib/mongo-id';
import UniversityHackathonContent from '../../university/[id]/UniversityHackathonContent';

export const dynamic = 'force-dynamic';

interface Props {
  params: Promise<{ id: string }>;
}

function getApiBase(): string {
  return process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, '') ?? 'http://localhost:3001/api/v1';
}

async function getEventDetails(id: string) {
  if (!isMongoObjectId(id)) return null;
  try {
    const res = await fetch(`${getApiBase()}/hackathon/university/${id}`, {
      cache: 'no-store',
    });
    if (!res.ok) return null;
    const body = await res.json();
    if (body && body.success && body.data) {
      return body.data;
    }
  } catch (error) {
    console.error('Error fetching community hackathon details:', error);
  }
  return null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const event = await getEventDetails(id);
  if (!event) {
    return {
      title: 'Community Hackathon | NitroStack',
      description: 'Join the NitroStack community hackathon. Ship real MCP applications.',
    };
  }
  return {
    title: `NitroStack Community Hackathon — ${event.name}`,
    description: `Register for the NitroStack community hackathon: ${event.name} on ${event.date}.`,
    alternates: {
      canonical: `https://nitrostack.ai/community/${id}`,
    },
    openGraph: {
      title: `NitroStack Community Hackathon — ${event.name}`,
      description: `Join the build sprint on ${event.date}. Ship real MCP servers and win published prizes.`,
      url: `https://nitrostack.ai/community/${id}`,
      images: event.logo ? [{ url: event.logo }] : undefined,
    },
  };
}

export default async function CommunityHackathonPage({ params }: Props) {
  const { id } = await params;
  if (!isMongoObjectId(id)) {
    notFound();
  }
  const event = await getEventDetails(id);
  if (!event) {
    notFound();
  }
  return (
    <PageShell>
      <UniversityHackathonContent
        university={event}
        apiBase={getApiBase()}
        variant="community"
      />
    </PageShell>
  );
}
