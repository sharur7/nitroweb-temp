import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PageShell from '@/components/PageShell';
import { isMongoObjectId } from '@/lib/mongo-id';
import UniversityAdminPortalClient from './UniversityAdminPortalClient';

export const revalidate = 0;

export const metadata: Metadata = {
  title: 'University Admin Portal | NitroStack Hackathon',
  description:
    'Track every team registered for your university in the NitroStack hackathon.',
};

interface Props {
  params: Promise<{ id: string; adminId: string }>;
  searchParams: Promise<{ token?: string }>;
}

export default async function UniversityAdminPortalPage({
  params,
  searchParams,
}: Props) {
  const { id, adminId } = await params;
  const { token } = await searchParams;
  if (!isMongoObjectId(id) || !isMongoObjectId(adminId)) {
    notFound();
  }
  return (
    <PageShell>
      <UniversityAdminPortalClient
        adminId={adminId}
        initialToken={token ?? null}
      />
    </PageShell>
  );
}
