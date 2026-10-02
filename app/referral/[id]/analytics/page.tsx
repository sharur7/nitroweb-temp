import type { Metadata } from 'next';
import ReferralAnalyticsView from './ReferralAnalyticsView';

export const metadata: Metadata = {
  title: 'Referral analytics',
  robots: { index: false, follow: false },
};

interface Props {
  params: Promise<{ id: string }>;
}

export default async function ReferralAnalyticsPage({ params }: Props): Promise<JSX.Element> {
  const { id } = await params;
  return <ReferralAnalyticsView slug={id} />;
}
