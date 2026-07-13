import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ChevronRight,
  ExternalLink,
  Github,
  Share2,
  ThumbsUp,
} from 'lucide-react';
import CreatorPageShell from '@/components/creator/CreatorPageShell';
import CreatorAvatar from '@/components/creator/CreatorAvatar';
import CreatorBuildGallery from '@/components/creator/CreatorBuildGallery';
import MarkdownContent from '@/components/creator/MarkdownContent';
import {
  DeploymentStatusBadge,
  DomainChip,
  IdeaTypeBadge,
} from '@/components/creator/CreatorBadges';
import JsonLd from '@/components/seo/JsonLd';
import {
  CORE_KEYWORDS,
  organizationNode,
  SITE_NAME,
  SITE_URL,
  TWITTER_HANDLE,
  toMetaDescription,
} from '@/lib/seo';
import { isMongoObjectId } from '@/lib/mongo-id';
import { getCreatorBuildDetail } from '@/sanity/lib/creator-queries';

export const revalidate = 60;

type Props = {
  params: Promise<{ creatorId: string; buildId: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { creatorId, buildId } = await params;
  if (!isMongoObjectId(creatorId) || !isMongoObjectId(buildId)) {
    return { title: 'Build not found | NitroStack' };
  }

  const build = await getCreatorBuildDetail(creatorId, buildId);
  if (!build) {
    return { title: 'Build not found | NitroStack' };
  }

  const title = build.ideaText ?? 'Creator build';
  const creatorName = build.creator?.name ?? build.creatorName ?? 'a NitroStack creator';
  const description = toMetaDescription(
    build.descriptionMd ?? build.idea?.descriptionMd,
    `${title} — an MCP ${build.ideaType === 'server' ? 'server' : 'app'} on the Model Context Protocol built by ${creatorName} and deployed on NitroStack.`,
  );

  return {
    title: `${title} — MCP App by ${creatorName} | NitroStack`,
    description,
    keywords: [...CORE_KEYWORDS, title, build.domain ?? '', 'MCP app example'].filter(Boolean),
    alternates: {
      canonical: `https://nitrostack.ai/creator/${creatorId}/builds/${buildId}`,
    },
    openGraph: {
      type: 'article',
      title: `${title} — MCP App by ${creatorName}`,
      description,
      url: `https://nitrostack.ai/creator/${creatorId}/builds/${buildId}`,
      siteName: SITE_NAME,
      images: build.images?.[0] ? [{ url: build.images[0] }] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} — MCP App by ${creatorName}`,
      description,
      site: TWITTER_HANDLE,
    },
  };
}

function ExternalLinkButton({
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

export default async function CreatorBuildPage({ params }: Props) {
  const { creatorId, buildId } = await params;
  if (!isMongoObjectId(creatorId) || !isMongoObjectId(buildId)) notFound();

  const build = await getCreatorBuildDetail(creatorId, buildId);
  if (!build) notFound();

  const creatorName = build.creator?.name ?? build.creatorName ?? 'Creator';
  const creatorPicture = build.creator?.pictureUrl ?? build.creatorPictureUrl;
  const markdown = build.descriptionMd ?? build.idea?.descriptionMd ?? null;
  const title = build.ideaText ?? 'Untitled build';
  const buildUrl = `${SITE_URL}/creator/${creatorId}/builds/${buildId}`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      organizationNode(),
      {
        '@type': 'SoftwareApplication',
        '@id': `${buildUrl}#app`,
        name: title,
        url: buildUrl,
        description: toMetaDescription(
          markdown,
          `${title} — an MCP ${build.ideaType === 'server' ? 'server' : 'app'} built on NitroStack.`,
        ),
        applicationCategory: 'DeveloperApplication',
        applicationSubCategory: build.ideaType === 'server' ? 'MCP server' : 'MCP app',
        operatingSystem: 'Web, MCP',
        keywords: ['MCP app', 'MCP server', 'agentic AI', 'Model Context Protocol'],
        image: build.images?.length ? build.images : undefined,
        ...(build.repositoryLink ? { codeRepository: build.repositoryLink } : {}),
        ...(build.deployedLink ? { installUrl: build.deployedLink } : {}),
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        author: {
          '@type': 'Person',
          name: creatorName,
          url: `${SITE_URL}/creator/${creatorId}`,
        },
        isPartOf: { '@id': `${SITE_URL}/#organization` },
        ...(typeof build.upvoteCount === 'number' && build.upvoteCount > 0
          ? {
              interactionStatistic: {
                '@type': 'InteractionCounter',
                interactionType: 'https://schema.org/LikeAction',
                userInteractionCount: build.upvoteCount,
              },
            }
          : {}),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Creator Builds',
            item: `${SITE_URL}/creator-builds`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: creatorName,
            item: `${SITE_URL}/creator/${creatorId}`,
          },
          { '@type': 'ListItem', position: 4, name: title, item: buildUrl },
        ],
      },
    ],
  };

  return (
    <CreatorPageShell>
      <JsonLd data={jsonLd} />
      <section className="relative border-b border-border pt-28 pb-10">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-gradient-to-b from-signal-blue/10 to-transparent" />
        <div className="relative mx-auto w-full max-w-4xl px-4 sm:px-6">
          <nav className="mb-8 flex flex-wrap items-center gap-2 text-sm text-foreground/40">
            <Link href="/" className="transition-colors hover:text-foreground">
              Home
            </Link>
            <ChevronRight className="h-4 w-4 shrink-0" />
            <Link href="/pass" className="transition-colors hover:text-foreground">
              Creator Program
            </Link>
            <ChevronRight className="h-4 w-4 shrink-0" />
            <Link
              href={`/creator/${creatorId}`}
              className="max-w-[140px] truncate transition-colors hover:text-foreground sm:max-w-none"
            >
              {creatorName}
            </Link>
            <ChevronRight className="h-4 w-4 shrink-0" />
            <span className="max-w-[180px] truncate text-foreground/60 sm:max-w-none">{title}</span>
          </nav>

          <Link
            href={`/creator/${creatorId}`}
            className="mb-6 inline-flex items-center gap-3 rounded-xl border border-border bg-muted/30 px-3 py-2 transition-colors hover:border-signal-blue/40"
          >
            <CreatorAvatar src={creatorPicture} name={creatorName} size={40} />
            <div className="min-w-0 text-left">
              <p className="text-xs text-foreground/40">Built by</p>
              <p className="truncate font-medium text-foreground">{creatorName}</p>
            </div>
          </Link>

          <header>
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <DomainChip domain={build.domain ?? build.idea?.domain} />
              <IdeaTypeBadge type={build.ideaType ?? build.idea?.type} />
              <DeploymentStatusBadge status={build.deploymentStatus} />
              {typeof build.upvoteCount === 'number' && (
                <span className="inline-flex items-center gap-1 rounded-full border border-border bg-muted/40 px-2.5 py-0.5 text-xs text-foreground/55">
                  <ThumbsUp className="h-3.5 w-3.5" aria-hidden />
                  {build.upvoteCount} upvote{build.upvoteCount === 1 ? '' : 's'}
                </span>
              )}
            </div>
            <h1 className="font-poppins text-3xl font-bold leading-tight tracking-tight text-foreground md:text-4xl">
              {title}
            </h1>
          </header>
        </div>
      </section>

      <article className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6">
        {build.images?.length ? (
          <div className="mb-10">
            <CreatorBuildGallery images={build.images} title={title} />
          </div>
        ) : null}

        {markdown ? (
          <div className="mb-10">
            <MarkdownContent content={markdown} />
          </div>
        ) : (
          <p className="mb-10 text-foreground/45">No description provided yet.</p>
        )}

        {(build.deployedLink || build.repositoryLink || build.socialLink) && (
          <footer className="flex flex-wrap gap-3 border-t border-border pt-8">
            {build.deployedLink && (
              <ExternalLinkButton
                href={build.deployedLink}
                label="Live demo"
                icon={<ExternalLink className="h-4 w-4 text-signal-blue" />}
              />
            )}
            {build.repositoryLink && (
              <ExternalLinkButton
                href={build.repositoryLink}
                label="Source code"
                icon={<Github className="h-4 w-4 text-signal-blue" />}
              />
            )}
            {build.socialLink && (
              <ExternalLinkButton
                href={build.socialLink}
                label="Social"
                icon={<Share2 className="h-4 w-4 text-signal-blue" />}
              />
            )}
          </footer>
        )}

        <div className="mt-10 border-t border-border pt-8">
          <Link
            href={`/creator/${creatorId}`}
            className="text-sm font-medium text-signal-blue transition-colors hover:underline"
          >
            ← Back to {creatorName}&apos;s profile
          </Link>
        </div>
      </article>
    </CreatorPageShell>
  );
}
