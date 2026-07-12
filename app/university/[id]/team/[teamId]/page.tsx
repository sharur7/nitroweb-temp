import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PageShell from '@/components/PageShell';
import { isMongoObjectId } from '@/lib/mongo-id';
import TeamOnboardingClient from './TeamOnboardingClient';

export const revalidate = 0;

interface Props {
  params: Promise<{ id: string; teamId: string }>;
}

function getApiBase(): string {
  return process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, '') ?? 'http://localhost:3001/api/v1';
}

async function getUniversityDetails(id: string) {
  try {
    const base = getApiBase();
    const res = await fetch(`${base}/hackathon/university/${id}`, {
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
      };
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
      title: 'Team Onboarding | NitroStack Hackathon',
      description: 'Complete your NitroStack hackathon team onboarding.',
    };
  }
  return {
    title: `Team Onboarding | NitroStack × ${university.name} Hackathon`,
    description: `Complete your onboarding for the NitroStack hackathon at ${university.name} on ${university.date}.`,
  };
}

export default async function TeamOnboardingPage({ params }: Props) {
  const { id, teamId } = await params;
  if (!isMongoObjectId(id) || !isMongoObjectId(teamId)) {
    notFound();
  }

  const university = await getUniversityDetails(id);
  if (!university) {
    notFound();
  }

  return (
    <PageShell>
      <TeamOnboardingClient
        universityId={id}
        teamId={teamId}
        universityName={university.name}
        universityDate={university.date}
        universityLogo={university.logo}
      />
    </PageShell>
  );
}
