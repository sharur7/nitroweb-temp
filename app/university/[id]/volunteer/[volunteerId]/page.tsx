import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PageShell from '@/components/PageShell';
import { isMongoObjectId } from '@/lib/mongo-id';
import VolunteerPortalClient from './VolunteerPortalClient';

export const revalidate = 0;

export const metadata: Metadata = {
  title: 'Volunteer Portal | NitroStack Hackathon',
  description: 'Verify teams and manage onboarding as a NitroStack hackathon volunteer.',
};

interface Props {
  params: Promise<{ id: string; volunteerId: string }>;
  searchParams: Promise<{ token?: string }>;
}

export default async function VolunteerPortalPage({ params, searchParams }: Props) {
  const { id, volunteerId } = await params;
  const { token } = await searchParams;
  if (!isMongoObjectId(id) || !isMongoObjectId(volunteerId)) {
    notFound();
  }
  return (
    <PageShell>
      <VolunteerPortalClient volunteerId={volunteerId} initialToken={token ?? null} />
    </PageShell>
  );
}
