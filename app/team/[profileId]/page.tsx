import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { fetchTeamProfile } from '@/lib/team-profiles-api';
import { TeamProfileCard } from './TeamProfileCard';

interface PageProps {
  params: Promise<{ profileId: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { profileId } = await params;
  const profile = await fetchTeamProfile(profileId);
  if (!profile) {
    return { title: 'Profile Not Found' };
  }
  const title = `${profile.name}${profile.role ? ` — ${profile.role}` : ''} | NitroStack`;
  const description = profile.bio || `${profile.name} at NitroStack`;
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: 'profile',
      ...(profile.avatarUrl ? { images: [{ url: profile.avatarUrl, width: 400, height: 400 }] } : {}),
    },
    twitter: {
      card: 'summary',
      title,
      description,
    },
  };
}

export default async function TeamProfilePage({ params }: PageProps) {
  const { profileId } = await params;
  const profile = await fetchTeamProfile(profileId);
  if (!profile) {
    notFound();
  }
  return <TeamProfileCard profile={profile} />;
}
