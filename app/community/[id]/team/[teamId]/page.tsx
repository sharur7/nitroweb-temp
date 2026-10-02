import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PageShell from '@/components/PageShell';
import { isMongoObjectId } from '@/lib/mongo-id';
import TeamOnboardingClient from '../../../../university/[id]/team/[teamId]/TeamOnboardingClient';

export const revalidate = 0;

interface Props {
  params: Promise<{ id: string; teamId: string }>;
}

function getApiBase(): string {
  return process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, '') ?? 'http://localhost:3001/api/v1';
}

async function getEventDetails(id: string) {
  try {
    const res = await fetch(`${getApiBase()}/hackathon/university/${id}`, {
      cache: 'no-store',
    });
    if (!res.ok) return null;
    const body = await res.json();
    if (body?.success && body.data) {
      return body.data as {
        id: string;
        name: string;
        logo?: string;
        date: string;
        participationMode?: 'team' | 'individual';
      };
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
      title: 'Onboarding | NitroStack Community Hackathon',
      description: 'Complete your NitroStack community hackathon onboarding.',
    };
  }
  return {
    title: `Onboarding | ${event.name}`,
    description: `Complete your onboarding for ${event.name}.`,
  };
}

export default async function CommunityTeamOnboardingPage({ params }: Props) {
  const { id, teamId } = await params;
  if (!isMongoObjectId(id) || !isMongoObjectId(teamId)) {
    notFound();
  }
  const event = await getEventDetails(id);
  if (!event) {
    notFound();
  }
  return (
    <PageShell>
      <TeamOnboardingClient
        universityId={id}
        teamId={teamId}
        universityName={event.name}
        universityDate={event.date}
        universityLogo={event.logo}
        individual={event.participationMode === 'individual'}
      />
    </PageShell>
  );
}
