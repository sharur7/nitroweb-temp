import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { fetchTeamProfile } from '@/lib/team-profiles-api';
import { PartnersPageClient } from './PartnersPageClient';

interface PageProps {
  params: Promise<{ profileId: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { profileId } = await params;
  const profile = await fetchTeamProfile(profileId);
  if (!profile) return { title: 'Not Found' };
  return {
    title: `For Partners — ${profile.name} | NitroStack`,
    description: `Partner with NitroStack — integrations, reselling, co-marketing. Talk to ${profile.name}.`,
  };
}

export default async function PartnersPage({ params }: PageProps) {
  const { profileId } = await params;
  const profile = await fetchTeamProfile(profileId);
  if (!profile) notFound();
  return <PartnersPageClient profile={profile} />;
}
