import type { Metadata } from 'next';
import Link from 'next/link';
import { BadgeCheck, CalendarDays, GraduationCap, ShieldAlert, UserCheck } from 'lucide-react';
import PageShell from '@/components/PageShell';
import { isMongoObjectId } from '@/lib/mongo-id';
import { CertificateCard } from '../../[certId]/CertificateCard';

export const revalidate = 0;

interface Props {
  params: Promise<{ id: string; judgeId: string }>;
}

interface JudgeCertificateValidation {
  valid: boolean;
  memberName?: string;
  role?: 'Participant' | 'Volunteer' | 'Judge';
  universityName?: string;
  hackathonDates?: string;
  hackathonClosed?: boolean;
}

function getApiBase(): string {
  return (
    process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, '') ??
    'http://localhost:3001/api/v1'
  );
}

async function getCertificate(
  universityId: string,
  judgeId: string,
): Promise<JudgeCertificateValidation | null> {
  try {
    const base = getApiBase();
    const res = await fetch(
      `${base}/hackathon/judge/${judgeId}/certificate/${universityId}`,
      { cache: 'no-store' },
    );
    if (!res.ok) return null;
    const body = await res.json();
    if (body?.success && body.data) {
      return body.data as JudgeCertificateValidation;
    }
  } catch (error) {
    console.error('Error validating judge certificate:', error);
  }
  return null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id, judgeId } = await params;
  if (!isMongoObjectId(id) || !isMongoObjectId(judgeId)) {
    return { title: 'Certificate | NitroStack' };
  }
  const cert = await getCertificate(id, judgeId);
  if (!cert?.valid) {
    return {
      title: 'Certificate not found | NitroStack',
      description: 'This NitroStack judge certificate could not be verified.',
    };
  }
  const title = `${cert.memberName} — Verified Judge Certificate | NitroStack`;
  const description = `${cert.memberName} served as a judge at the ${cert.universityName} hackathon. Verified by NitroStack.`;
  return { title, description, openGraph: { title, description } };
}

export default async function JudgeCertificateValidationPage({
  params,
}: Props) {
  const { id, judgeId } = await params;
  const invalidId = !isMongoObjectId(id) || !isMongoObjectId(judgeId);
  const cert = invalidId ? null : await getCertificate(id, judgeId);
  const valid = !!cert?.valid;

  const publicUrl = `https://nitrostack.ai/university/${id}/certificate/judge/${judgeId}`;

  return (
    <PageShell>
      <main className="relative mx-auto flex min-h-[70vh] w-full max-w-3xl flex-col items-center px-5 py-16 sm:py-24">
        {!valid ? (
          <div className="w-full rounded-3xl border border-border/60 bg-card/40 p-8 text-center backdrop-blur sm:p-12">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-red-500/10 ring-1 ring-red-500/30">
              <ShieldAlert className="h-8 w-8 text-red-400" />
            </div>
            <h1 className="text-2xl font-bold sm:text-3xl">
              Certificate not verified
            </h1>
            <p className="mx-auto mt-3 max-w-md text-sm text-muted-foreground">
              We couldn&apos;t find a valid judge certificate for this link.
              Please double-check the QR code or link, or contact the hackathon
              organizers.
            </p>
            <Link
              href="/"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-signal-blue px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:brightness-110"
            >
              Go to NitroStack
            </Link>
          </div>
        ) : (
          <div className="w-full space-y-6">
            <div className="mx-auto mb-6 inline-flex w-full items-center justify-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-sm font-semibold text-emerald-400">
              <BadgeCheck className="h-4 w-4" />
              Verified judge certificate
            </div>

            <CertificateCard
              memberName={cert!.memberName!}
              universityName={cert!.universityName!}
              hackathonDates={cert!.hackathonDates}
              certificateUrl={publicUrl}
              role="Judge"
            />

            <div className="overflow-hidden rounded-3xl border border-border/60 bg-card/40 backdrop-blur">
              <div className="grid gap-px bg-border/60 sm:grid-cols-2">
                <DetailCell
                  icon={<UserCheck className="h-4 w-4" />}
                  label="Role"
                  value="Judge"
                />
                <DetailCell
                  icon={<GraduationCap className="h-4 w-4" />}
                  label="University"
                  value={cert!.universityName || 'Hackathon'}
                />
                {cert!.hackathonDates && (
                  <DetailCell
                    icon={<CalendarDays className="h-4 w-4" />}
                    label="Hackathon dates"
                    value={cert!.hackathonDates}
                  />
                )}
              </div>

              <div className="flex flex-col items-center justify-between gap-3 border-t border-border/60 px-6 py-5 text-xs text-muted-foreground sm:flex-row sm:px-10">
                <span className="inline-flex items-center gap-1.5">
                  <BadgeCheck className="h-3.5 w-3.5 text-emerald-400" />
                  Authenticity verified by NitroStack
                </span>
                <Link
                  href="/"
                  className="font-semibold text-signal-blue hover:underline"
                >
                  nitrostack.ai
                </Link>
              </div>
            </div>
          </div>
        )}
      </main>
    </PageShell>
  );
}

function DetailCell({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="bg-card/40 px-6 py-5 sm:px-8">
      <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
        <span className="text-signal-blue">{icon}</span>
        {label}
      </p>
      <p className="mt-1 font-semibold text-foreground">{value}</p>
    </div>
  );
}
