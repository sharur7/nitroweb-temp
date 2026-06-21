import { notFound } from 'next/navigation';
import PassPageLoader from '../../pass/PassPageLoader';

export { revalidate } from '../../pass/PassPageLoader';

const REFERRAL_ID_RE = /^[A-Za-z0-9_-]{4,32}$/;

interface MoonpackReferralPageProps {
  params: Promise<{ referralId: string }>;
}

export default async function MoonpackReferralPage({ params }: MoonpackReferralPageProps) {
  const { referralId } = await params;
  const code = referralId.trim();

  if (!REFERRAL_ID_RE.test(code)) {
    notFound();
  }

  return <PassPageLoader referralId={code} brand="moonpack" />;
}
