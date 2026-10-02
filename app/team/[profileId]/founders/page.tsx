import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { fetchTeamProfile } from '@/lib/team-profiles-api';
import { FoundersPageClient } from './FoundersPageClient';

interface PageProps {
  params: Promise<{ profileId: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { profileId } = await params;
  const profile = await fetchTeamProfile(profileId);
  if (!profile) return { title: 'Not Found' };
  return {
    title: `For Founders — ${profile.name} | NitroStack`,
    description: `Ship your AI product faster with NitroStack. Talk to ${profile.name}.`,
  };
}

export default async function FoundersPage({ params }: PageProps) {
  const { profileId } = await params;
  const profile = await fetchTeamProfile(profileId);
  if (!profile) notFound();
  return <FoundersPageClient profile={profile} />;
}
