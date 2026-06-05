import { notFound } from 'next/navigation';
import PassPageLoader from '../PassPageLoader';

export { revalidate } from '../PassPageLoader';

const REFERRAL_ID_RE = /^[A-Za-z0-9_-]{4,32}$/;

interface PassReferralPageProps {
  params: Promise<{ referralId: string }>;
}

export default async function PassReferralPage({ params }: PassReferralPageProps) {
  const { referralId } = await params;
  const code = referralId.trim();

  if (!REFERRAL_ID_RE.test(code)) {
    notFound();
  }

  return <PassPageLoader referralId={code} />;
}
