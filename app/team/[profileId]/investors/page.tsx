import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { fetchTeamProfile } from '@/lib/team-profiles-api';
import { InvestorsPageClient } from './InvestorsPageClient';

interface PageProps {
  params: Promise<{ profileId: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { profileId } = await params;
  const profile = await fetchTeamProfile(profileId);
  if (!profile) return { title: 'Not Found' };
  return {
    title: `For Investors — ${profile.name} | NitroStack`,
    description: `See NitroStack's traction, deck, and book a meeting with ${profile.name}.`,
  };
}

export default async function InvestorsPage({ params }: PageProps) {
  const { profileId } = await params;
  const profile = await fetchTeamProfile(profileId);
  if (!profile) notFound();
  return <InvestorsPageClient profile={profile} />;
}
