import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PageShell from '@/components/PageShell';
import { isMongoObjectId } from '@/lib/mongo-id';
import JudgeVerifyClient from '../../../../university/[id]/judge/[judgeId]/JudgeVerifyClient';

export const revalidate = 0;

export const metadata: Metadata = {
  title: 'Judge Portal | NitroStack Community Hackathon',
  description: 'Verify your judge invitation for the NitroStack community hackathon.',
};

interface Props {
  params: Promise<{ id: string; judgeId: string }>;
  searchParams: Promise<{ token?: string }>;
}

export default async function CommunityJudgeVerifyPage({
  params,
  searchParams,
}: Props) {
  const { id, judgeId } = await params;
  const { token } = await searchParams;
  if (!isMongoObjectId(id) || !isMongoObjectId(judgeId)) {
    notFound();
  }
  return (
    <PageShell>
      <JudgeVerifyClient judgeId={judgeId} initialToken={token ?? null} />
    </PageShell>
  );
}
