import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ChevronRight,
  ExternalLink,
  Github,
  Linkedin,
  Instagram,
  MessageSquare,
  Users,
} from 'lucide-react';
import PageShell from '@/components/PageShell';
import JsonLd from '@/components/seo/JsonLd';
import { isMongoObjectId } from '@/lib/mongo-id';
import {
  absoluteUrl,
  CORE_KEYWORDS,
  organizationNode,
  SITE_URL,
  SITE_NAME,
  TWITTER_HANDLE,
  toMetaDescription,
} from '@/lib/seo';
import {
  getUniversitySubmission,
  type SubmissionDetail,
} from '@/lib/hackathon-submissions-api';

export const revalidate = 3600;

interface Props {
  params: Promise<{ id: string; submissionId: string }>;
}

function pageUrl(id: string, submissionId: string): string {
  return `${SITE_URL}/university/${id}/submissions/${submissionId}`;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id, submissionId } = await params;
  if (!isMongoObjectId(id) || !isMongoObjectId(submissionId)) {
    return { title: 'Project | NitroStack', robots: { index: false } };
  }
  const { university, submission } = await getUniversitySubmission(
    id,
    submissionId,
  );
  if (!university || !submission) {
    return { title: 'Project not found | NitroStack', robots: { index: false } };
  }

  const title = `${submission.ideaTitle || 'MCP Project'} — MCP App by ${submission.teamName}`;
  const description = toMetaDescription(
    submission.ideaDescription,
    `${submission.ideaTitle || 'An MCP app'} — an agentic AI project on the Model Context Protocol built by ${submission.teamName} at the ${university.name} NitroStack hackathon and deployed on NitroStack.`,
  );

  return {
    title,
    description,
    keywords: [
      ...CORE_KEYWORDS,
      submission.ideaTitle || '',
      submission.trackName || '',
      university.name,
    ].filter(Boolean),
    alternates: { canonical: pageUrl(id, submissionId) },
    openGraph: {
      type: 'article',
      title,
      description,
      url: pageUrl(id, submissionId),
      siteName: SITE_NAME,
      images: university.logo ? [{ url: university.logo }] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      site: TWITTER_HANDLE,
    },
  };
}

function LinkButton({
  href,
  label,
  icon,
}: {
  href: string;
  label: string;
  icon: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 rounded-xl border border-border bg-muted/40 px-4 py-2.5 text-sm font-medium text-foreground/80 transition-colors hover:border-signal-blue hover:text-signal-blue"
    >
      {icon}
      {label}
      <ExternalLink className="h-3.5 w-3.5 opacity-50" aria-hidden />
    </a>
  );
}

function MemberSocials({ member }: { member: SubmissionDetail['members'][number] }) {
  const socials: { href: string; icon: ReactNode; label: string }[] = [];
  if (member.githubUrl)
    socials.push({ href: member.githubUrl, icon: <Github className="h-4 w-4" />, label: 'GitHub' });
  if (member.linkedinUrl)
    socials.push({ href: member.linkedinUrl, icon: <Linkedin className="h-4 w-4" />, label: 'LinkedIn' });
  if (member.instagramUrl)
    socials.push({ href: member.instagramUrl, icon: <Instagram className="h-4 w-4" />, label: 'Instagram' });
  if (member.xUrl)
    socials.push({ href: member.xUrl, icon: <span className="text-xs font-bold">X</span>, label: 'X' });

  if (socials.length === 0) return null;
  return (
    <div className="mt-1 flex items-center gap-2 text-foreground/40">
      {socials.map((s) => (
        <a
          key={s.label}
          href={s.href}
          target="_blank"
          rel="noopener noreferrer nofollow"
          aria-label={`${member.name} on ${s.label}`}
          className="transition-colors hover:text-signal-blue"
        >
          {s.icon}
        </a>
      ))}
    </div>
  );
}

export default async function SubmissionDetailPage({ params }: Props) {
  const { id, submissionId } = await params;
  if (!isMongoObjectId(id) || !isMongoObjectId(submissionId)) notFound();

  const { university, submission } = await getUniversitySubmission(
    id,
    submissionId,
  );
  if (!university || !submission) notFound();

  const title = submission.ideaTitle || 'MCP project';
  const submittedDate = submission.submittedAt
    ? new Date(submission.submittedAt).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : null;

  const faqs = [
    {
      q: `What does ${title} do?`,
      a:
        submission.ideaDescription ||
        `${title} is an MCP app built on the Model Context Protocol and deployed on NitroStack.`,
    },
    {
      q: `Who built ${title}?`,
      a: `${title} was built by team ${submission.teamName} at the ${university.name} NitroStack × MCP To The Moon hackathon${submission.trackName ? `, in the ${submission.trackName} track` : ''}.`,
    },
    {
      q: 'What is an MCP app and how is it built?',
      a: 'An MCP app is an application built on the Model Context Protocol — an open standard that lets AI agents connect to tools, data, and APIs. This project exposes MCP tools and resources that agentic AI systems can call. It was built and deployed on NitroStack, the full-stack platform for shipping MCP apps and servers.',
    },
  ];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      organizationNode(),
      {
        '@type': 'SoftwareApplication',
        '@id': `${pageUrl(id, submissionId)}#app`,
        name: title,
        url: pageUrl(id, submissionId),
        description: toMetaDescription(
          submission.ideaDescription,
          `${title} — an MCP app on the Model Context Protocol built on NitroStack.`,
        ),
        applicationCategory: 'DeveloperApplication',
        applicationSubCategory: 'MCP app',
        operatingSystem: 'Web, MCP',
        keywords: ['MCP app', 'MCP server', 'agentic AI', 'Model Context Protocol'],
        ...(submission.githubUrl ? { codeRepository: submission.githubUrl } : {}),
        ...(submission.mcpUrl ? { installUrl: submission.mcpUrl } : {}),
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        author: submission.members.length
          ? submission.members.map((m) => ({ '@type': 'Person', name: m.name }))
          : { '@type': 'Organization', name: submission.teamName },
        isPartOf: { '@id': `${SITE_URL}/#organization` },
        ...(submittedDate ? { datePublished: submission.submittedAt } : {}),
      },
      ...(submission.hasVideo && submission.videoUrl
        ? [
            {
              '@type': 'VideoObject',
              name: `${title} — demo`,
              description: `Demo video of ${title}, an MCP app built at the ${university.name} NitroStack hackathon.`,
              contentUrl: submission.videoUrl,
              uploadDate: submission.submittedAt || undefined,
              thumbnailUrl: university.logo || undefined,
            },
          ]
        : []),
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          {
            '@type': 'ListItem',
            position: 2,
            name: university.name,
            item: `${SITE_URL}/university/${id}`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Projects',
            item: `${SITE_URL}/university/${id}/submissions`,
          },
          {
            '@type': 'ListItem',
            position: 4,
            name: title,
            item: pageUrl(id, submissionId),
          },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  };

  return (
    <PageShell>
      <JsonLd data={jsonLd} />

      <section className="relative border-b border-border pt-28 pb-10">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-gradient-to-b from-signal-blue/10 to-transparent" />
        <div className="relative mx-auto w-full max-w-4xl px-4 sm:px-6">
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex flex-wrap items-center gap-2 text-sm text-foreground/40"
          >
            <Link href="/" className="transition-colors hover:text-foreground">
              Home
            </Link>
            <ChevronRight className="h-4 w-4 shrink-0" />
            <Link
              href={`/university/${id}`}
              className="transition-colors hover:text-foreground"
            >
              {university.name}
            </Link>
            <ChevronRight className="h-4 w-4 shrink-0" />
            <Link
              href={`/university/${id}/submissions`}
              className="transition-colors hover:text-foreground"
            >
              Projects
            </Link>
            <ChevronRight className="h-4 w-4 shrink-0" />
            <span className="max-w-[200px] truncate text-foreground/60 sm:max-w-none">
              {title}
            </span>
          </nav>

          <div className="mb-4 flex flex-wrap items-center gap-2">
            {submission.trackName && (
              <span className="inline-flex items-center rounded-full border border-signal-blue/30 bg-signal-blue/10 px-2.5 py-0.5 text-xs font-medium text-signal-blue">
                {submission.trackName}
              </span>
            )}
            <span className="inline-flex items-center gap-1 text-xs text-foreground/45">
              <Users className="h-3.5 w-3.5" aria-hidden /> {submission.teamName}
            </span>
            {submittedDate && (
              <span className="text-xs text-foreground/40">
                Submitted {submittedDate}
              </span>
            )}
          </div>

          <h1 className="font-poppins text-3xl font-bold leading-tight tracking-tight text-foreground md:text-4xl">
            {title}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-foreground/55">
            An <strong>MCP app</strong> on the{' '}
            <strong>Model Context Protocol</strong> built by {submission.teamName}{' '}
            at the {university.name} NitroStack × MCP To The Moon hackathon and
            deployed on{' '}
            <Link href="/" className="text-signal-blue hover:underline">
              NitroStack
            </Link>
            .
          </p>
        </div>
      </section>

      <article className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6">
        {submission.hasVideo && submission.videoUrl && (
          <div className="mb-10 overflow-hidden rounded-2xl border border-border bg-black">
            {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
            <video
              controls
              preload="metadata"
              className="h-auto w-full"
              src={submission.videoUrl}
            />
          </div>
        )}

        {submission.ideaDescription && (
          <div className="mb-10">
            <h2 className="mb-3 font-poppins text-xl font-bold text-foreground">
              About this project
            </h2>
            <p className="whitespace-pre-line text-base leading-relaxed text-foreground/70">
              {submission.ideaDescription}
            </p>
          </div>
        )}

        {submission.trackDescription && (
          <div className="mb-10 rounded-2xl border border-border bg-muted/20 p-5">
            <h2 className="mb-2 font-poppins text-sm font-semibold uppercase tracking-wide text-foreground/60">
              {submission.trackName} track
            </h2>
            <p className="text-sm leading-relaxed text-foreground/60">
              {submission.trackDescription}
            </p>
          </div>
        )}

        {(submission.mcpUrl ||
          submission.githubUrl ||
          submission.redditUrl ||
          submission.otherLinks.length > 0) && (
          <div className="mb-10 flex flex-wrap gap-3 border-t border-border pt-8">
            {submission.mcpUrl && (
              <LinkButton
                href={submission.mcpUrl}
                label="Live MCP app"
                icon={<ExternalLink className="h-4 w-4 text-signal-blue" />}
              />
            )}
            {submission.githubUrl && (
              <LinkButton
                href={submission.githubUrl}
                label="Source code"
                icon={<Github className="h-4 w-4 text-signal-blue" />}
              />
            )}
            {submission.redditUrl && (
              <LinkButton
                href={submission.redditUrl}
                label="r/mcptothemoon post"
                icon={<MessageSquare className="h-4 w-4 text-signal-blue" />}
              />
            )}
            {submission.otherLinks.map((l, i) => (
              <LinkButton
                key={`${l.url}-${i}`}
                href={l.url}
                label={l.label || 'Link'}
                icon={<ExternalLink className="h-4 w-4 text-signal-blue" />}
              />
            ))}
          </div>
        )}

        {submission.members.length > 0 && (
          <div className="mb-10 border-t border-border pt-8">
            <h2 className="mb-4 font-poppins text-xl font-bold text-foreground">
              Team {submission.teamName}
            </h2>
            <ul className="grid gap-3 sm:grid-cols-2">
              {submission.members.map((m) => (
                <li
                  key={m.name}
                  className="flex items-center justify-between gap-3 rounded-xl border border-border bg-muted/20 px-4 py-3"
                >
                  <div className="min-w-0">
                    <p className="truncate font-medium text-foreground">
                      {m.name}
                      {m.isLeader && (
                        <span className="ml-2 rounded-full bg-signal-blue/10 px-2 py-0.5 text-[10px] font-semibold uppercase text-signal-blue">
                          Lead
                        </span>
                      )}
                    </p>
                    <MemberSocials member={m} />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="border-t border-border pt-8">
          <Link
            href={`/university/${id}/submissions`}
            className="text-sm font-medium text-signal-blue transition-colors hover:underline"
          >
            ← All {university.name} projects
          </Link>
        </div>
      </article>

      <section className="border-t border-border bg-muted/10">
        <div className="mx-auto w-full max-w-3xl px-4 py-14 sm:px-6">
          <h2 className="font-poppins text-2xl font-bold tracking-tight text-foreground">
            Frequently asked questions
          </h2>
          <dl className="mt-8 space-y-8">
            {faqs.map((f) => (
              <div key={f.q}>
                <dt className="font-poppins text-lg font-semibold text-foreground">
                  {f.q}
                </dt>
                <dd className="mt-2 text-base leading-relaxed text-foreground/60">
                  {f.a}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </PageShell>
  );
}
