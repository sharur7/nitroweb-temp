import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { fetchTeamProfile } from '@/lib/team-profiles-api';
import { DevelopersPageClient } from './DevelopersPageClient';

interface PageProps {
  params: Promise<{ profileId: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { profileId } = await params;
  const profile = await fetchTeamProfile(profileId);
  if (!profile) return { title: 'Not Found' };
  return {
    title: `For Developers — ${profile.name} | NitroStack`,
    description: `Build MCP servers in minutes with NitroStack SDK, CLI & Studio. Talk to ${profile.name}.`,
  };
}

export default async function DevelopersPage({ params }: PageProps) {
  const { profileId } = await params;
  const profile = await fetchTeamProfile(profileId);
  if (!profile) notFound();
  return <DevelopersPageClient profile={profile} />;
}
