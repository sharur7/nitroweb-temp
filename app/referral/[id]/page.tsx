import type { Metadata } from 'next';
import ReferralRedirect from './ReferralRedirect';

export const metadata: Metadata = {
  title: 'Redirecting',
  robots: { index: false, follow: false },
};

interface Props {
  params: Promise<{ id: string }>;
}

export default async function ReferralPage({ params }: Props): Promise<JSX.Element> {
  const { id } = await params;
  return <ReferralRedirect slug={id} />;
}
