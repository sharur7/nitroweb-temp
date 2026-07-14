import type { Metadata } from 'next';
import Link from 'next/link';
import {
  BadgeCheck,
  CalendarDays,
  Github,
  GraduationCap,
  ShieldAlert,
  Sparkles,
  Users,
} from 'lucide-react';
import PageShell from '@/components/PageShell';
import { isMongoObjectId } from '@/lib/mongo-id';

export const revalidate = 0;

interface Props {
  params: Promise<{ id: string; certId: string }>;
}

interface CertificateValidation {
  valid: boolean;
  memberName?: string;
  teamName?: string;
  universityName?: string;
  hackathonDates?: string;
  hackathonClosed?: boolean;
  project?: {
    title?: string | null;
    description?: string | null;
    trackName?: string | null;
    githubUrl?: string | null;
    submittedAt?: string | null;
  } | null;
}

function getApiBase(): string {
  return (
    process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, '') ??
    'http://localhost:3001/api/v1'
  );
}

async function getCertificate(
  universityId: string,
  certId: string,
): Promise<CertificateValidation | null> {
  try {
    const base = getApiBase();
    const res = await fetch(
      `${base}/hackathon/submission/certificate/${universityId}/${certId}`,
      { cache: 'no-store' },
    );
    if (!res.ok) return null;
    const body = await res.json();
    if (body?.success && body.data) {
      return body.data as CertificateValidation;
    }
  } catch (error) {
    console.error('Error validating certificate:', error);
  }
  return null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id, certId } = await params;
  if (!isMongoObjectId(id) || !isMongoObjectId(certId)) {
    return { title: 'Certificate | NitroStack' };
  }
  const cert = await getCertificate(id, certId);
  if (!cert?.valid) {
    return {
      title: 'Certificate not found | NitroStack',
      description: 'This NitroStack participation certificate could not be verified.',
    };
  }
  const title = `${cert.memberName} — Verified Participation Certificate | NitroStack`;
  const description = `${cert.memberName} participated with team "${cert.teamName}" in the ${cert.universityName} hackathon${
    cert.project?.title ? `, building ${cert.project.title}` : ''
  }. Verified by NitroStack.`;
  return {
    title,
    description,
    openGraph: { title, description },
  };
}

export default async function CertificateValidationPage({ params }: Props) {
  const { id, certId } = await params;
  const invalidId = !isMongoObjectId(id) || !isMongoObjectId(certId);
  const cert = invalidId ? null : await getCertificate(id, certId);
  const valid = !!cert?.valid;

  const submittedAt = cert?.project?.submittedAt
    ? new Date(cert.project.submittedAt).toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : null;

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
              We couldn&apos;t find a valid participation certificate for this
              link. Please double-check the QR code or link, or contact the
              hackathon organizers.
            </p>
            <Link
              href="/"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-signal-blue px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:brightness-110"
            >
              Go to NitroStack
            </Link>
          </div>
        ) : (
          <div className="w-full">
            {/* Verified banner */}
            <div className="mx-auto mb-6 inline-flex w-full items-center justify-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-sm font-semibold text-emerald-400">
              <BadgeCheck className="h-4 w-4" />
              Verified participation certificate
            </div>

            <div className="overflow-hidden rounded-3xl border border-border/60 bg-card/40 backdrop-blur">
              {/* Header */}
              <div className="border-b border-border/60 bg-gradient-to-b from-signal-blue/10 to-transparent px-6 py-10 text-center sm:px-10">
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-signal-blue">
                  NitroStack
                </p>
                <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                  MCP to the Moon Hackathon
                </p>
                <p className="mt-8 text-sm text-muted-foreground">
                  This certifies that
                </p>
                <h1 className="mt-2 text-3xl font-extrabold text-foreground sm:text-4xl">
                  {cert!.memberName}
                </h1>
                <p className="mx-auto mt-4 max-w-lg text-sm text-muted-foreground sm:text-base">
                  participated as a member of team{' '}
                  <span className="font-semibold text-foreground">
                    &ldquo;{cert!.teamName}&rdquo;
                  </span>{' '}
                  in the{' '}
                  <span className="font-semibold text-foreground">
                    {cert!.universityName} Hackathon
                  </span>
                  .
                </p>
              </div>

              {/* Details */}
              <div className="grid gap-px bg-border/60 sm:grid-cols-2">
                <DetailCell
                  icon={<Users className="h-4 w-4" />}
                  label="Team"
                  value={cert!.teamName || 'Team'}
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
                {cert!.project?.trackName && (
                  <DetailCell
                    icon={<Sparkles className="h-4 w-4" />}
                    label="Track"
                    value={cert!.project.trackName}
                  />
                )}
              </div>

              {/* Project */}
              {cert!.project?.title && (
                <div className="border-t border-border/60 px-6 py-7 sm:px-10">
                  <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    <Sparkles className="h-3.5 w-3.5 text-signal-blue" /> What
                    they built
                  </p>
                  <h2 className="mt-2 text-xl font-bold text-foreground">
                    {cert!.project.title}
                  </h2>
                  {cert!.project.description && (
                    <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-muted-foreground">
                      {cert!.project.description}
                    </p>
                  )}
                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    {cert!.project.githubUrl && (
                      <a
                        href={cert!.project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-border/60 bg-card/60 px-3 py-1.5 text-xs font-medium text-foreground transition hover:border-signal-blue/50"
                      >
                        <Github className="h-3.5 w-3.5" /> View code
                      </a>
                    )}
                    {submittedAt && (
                      <span className="text-xs text-muted-foreground">
                        Submitted {submittedAt}
                      </span>
                    )}
                  </div>
                </div>
              )}

              {/* Footer */}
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
