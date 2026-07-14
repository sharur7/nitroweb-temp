import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ChevronRight, Users } from 'lucide-react';
import CreatorPageShell from '@/components/creator/CreatorPageShell';
import CreatorAvatar from '@/components/creator/CreatorAvatar';
import CreatorBuildCard from '@/components/creator/CreatorBuildCard';
import CopyReferralButton from '@/components/creator/CopyReferralButton';
import JsonLd from '@/components/seo/JsonLd';
import {
  absoluteUrl,
  CORE_KEYWORDS,
  organizationNode,
  SITE_NAME,
  SITE_URL,
  TWITTER_HANDLE,
} from '@/lib/seo';
import { isMongoObjectId } from '@/lib/mongo-id';
import { getCreatorProfile } from '@/sanity/lib/creator-queries';

export const revalidate = 60;

type Props = {
  params: Promise<{ creatorId: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { creatorId } = await params;
  if (!isMongoObjectId(creatorId)) {
    return { title: 'Creator not found | NitroStack' };
  }

  const creator = await getCreatorProfile(creatorId);
  if (!creator) {
    return { title: 'Creator not found | NitroStack' };
  }

  const displayName = creator.name ?? 'Creator';
  const buildCount = creator.builds?.length ?? 0;
  const description = `${displayName} is a NitroStack creator building MCP apps and servers${buildCount ? ` — ${buildCount} build${buildCount === 1 ? '' : 's'}` : ''}. Explore their agentic AI projects on the Model Context Protocol, shipped on NitroStack.`;

  return {
    title: `${displayName} — MCP Apps & Builds | NitroStack Creator`,
    description,
    keywords: [...CORE_KEYWORDS, displayName, `${displayName} MCP`, 'MCP developer'],
    alternates: {
      canonical: `https://nitrostack.ai/creator/${creatorId}`,
    },
    openGraph: {
      type: 'profile',
      title: `${displayName} — NitroStack Creator`,
      description,
      url: `https://nitrostack.ai/creator/${creatorId}`,
      siteName: SITE_NAME,
      images: creator.pictureUrl ? [{ url: creator.pictureUrl }] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title: `${displayName} — NitroStack Creator`,
      description,
      site: TWITTER_HANDLE,
    },
  };
}

export default async function CreatorProfilePage({ params }: Props) {
  const { creatorId } = await params;
  if (!isMongoObjectId(creatorId)) notFound();

  const creator = await getCreatorProfile(creatorId);
  if (!creator) notFound();

  const displayName = creator.name ?? 'Creator';
  const builds = creator.builds ?? [];
  const profileUrl = `${SITE_URL}/creator/${creatorId}`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      organizationNode(),
      {
        '@type': 'ProfilePage',
        '@id': `${profileUrl}#profile`,
        url: profileUrl,
        name: `${displayName} — NitroStack Creator`,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        mainEntity: {
          '@type': 'Person',
          '@id': `${profileUrl}#person`,
          name: displayName,
          url: profileUrl,
          image: creator.pictureUrl ?? undefined,
          description: `NitroStack creator building MCP apps and servers on the Model Context Protocol.`,
          memberOf: { '@id': `${SITE_URL}/#organization` },
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Creators',
            item: `${SITE_URL}/creators`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: displayName,
            item: profileUrl,
          },
        ],
      },
      {
        '@type': 'ItemList',
        name: `Builds by ${displayName}`,
        numberOfItems: builds.length,
        itemListElement: builds.map((build, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          url: absoluteUrl(`/creator/${creatorId}/builds/${build.mongoId}`),
          name: build.ideaText ?? 'MCP build',
        })),
      },
    ],
  };

  return (
    <CreatorPageShell>
      <JsonLd data={jsonLd} />
      <section className="relative border-b border-border pt-28 pb-12">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-signal-blue/10 to-transparent" />
        <div className="relative mx-auto w-full max-w-5xl px-4 sm:px-6">
          <nav className="mb-8 flex flex-wrap items-center gap-2 text-sm text-foreground/40">
            <Link href="/" className="transition-colors hover:text-foreground">
              Home
            </Link>
            <ChevronRight className="h-4 w-4 shrink-0" />
            <Link href="/pass" className="transition-colors hover:text-foreground">
              Creator Program
            </Link>
            <ChevronRight className="h-4 w-4 shrink-0" />
            <span className="truncate text-foreground/60">{displayName}</span>
          </nav>

          <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
            <CreatorAvatar src={creator.pictureUrl} name={displayName} size={96} />
            <div className="min-w-0 flex-1">
              <p className="mb-1 text-sm font-medium uppercase tracking-[0.16em] text-signal-blue">
                NitroStack Creator
              </p>
              <h1 className="font-poppins text-3xl font-bold tracking-tight text-foreground md:text-4xl">
                {displayName}
              </h1>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                {creator.referralId && (
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm text-foreground/45">Referral code</span>
                    <CopyReferralButton code={creator.referralId} />
                  </div>
                )}
                {typeof creator.referralCount === 'number' && (
                  <span className="inline-flex items-center gap-1.5 text-sm text-foreground/50">
                    <Users className="h-4 w-4 text-signal-blue" aria-hidden />
                    {creator.referralCount} referral{creator.referralCount === 1 ? '' : 's'}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-5xl px-4 py-12 sm:px-6">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <h2 className="font-poppins text-2xl font-semibold text-foreground">Builds</h2>
            <p className="mt-1 text-sm text-foreground/45">
              MCP apps and servers shipped through the Creator Program.
            </p>
          </div>
          <span className="shrink-0 rounded-full border border-border bg-muted/40 px-3 py-1 text-xs font-medium text-foreground/50">
            {builds.length} total
          </span>
        </div>

        {builds.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2">
            {builds.map((build) => (
              <CreatorBuildCard key={build.mongoId} creatorId={creator.mongoId} build={build} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-border bg-muted/20 px-6 py-16 text-center">
            <p className="font-poppins text-lg font-medium text-foreground/70">No builds yet</p>
            <p className="mx-auto mt-2 max-w-md text-sm text-foreground/45">
              This creator hasn&apos;t published any builds to Sanity yet. Check back after they ship
              their first MCP project.
            </p>
            <Link
              href="/pass"
              className="mt-6 inline-flex text-sm font-medium text-signal-blue hover:underline"
            >
              Join the Creator Program
            </Link>
          </div>
        )}
      </section>
    </CreatorPageShell>
  );
}
