import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PageShell from '@/components/PageShell';
import { isMongoObjectId } from '@/lib/mongo-id';
import SocialPortalClient from './SocialPortalClient';

export const revalidate = 0;

export const metadata: Metadata = {
  title: 'Social Portal | NitroStack Hackathon',
  description: 'Browse submitted projects and team socials for social media and marketing.',
};

interface Props {
  params: Promise<{ id: string; socialId: string }>;
  searchParams: Promise<{ token?: string }>;
}

export default async function SocialPortalPage({ params, searchParams }: Props) {
  const { id, socialId } = await params;
  const { token } = await searchParams;
  if (!isMongoObjectId(id) || !isMongoObjectId(socialId)) {
    notFound();
  }
  return (
    <PageShell>
      <SocialPortalClient socialId={socialId} initialToken={token ?? null} />
    </PageShell>
  );
}
