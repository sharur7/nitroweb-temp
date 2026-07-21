import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ChevronRight, Trophy } from 'lucide-react';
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
  listUniversitySubmissions,
  type SubmissionListItem,
} from '@/lib/hackathon-submissions-api';
import SubmissionListClient from './SubmissionListClient';

// ISR: keeps the gallery crawlable and fast while refreshing hourly.
export const revalidate = 3600;

interface Props {
  params: Promise<{ id: string }>;
}

function pageUrl(id: string): string {
  return `${SITE_URL}/university/${id}/submissions`;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  if (!isMongoObjectId(id)) {
    return { title: 'Projects | NitroStack', robots: { index: false } };
  }
  const { university, submissions } = await listUniversitySubmissions(id);
  if (!university) {
    return { title: 'Projects | NitroStack', robots: { index: false } };
  }

  const count = submissions.length;
  const name = university.name;
  const title = `${count} MCP Projects Built at the ${name} Hackathon`;
  const description = toMetaDescription(
    `Explore ${count} MCP apps and servers built by students at the ${name} NitroStack × MCP To The Moon hackathon. Real agentic AI projects on the Model Context Protocol, deployed on NitroStack.`,
  );

  return {
    title,
    description,
    keywords: [...CORE_KEYWORDS, name, `${name} hackathon`, 'student MCP projects'],
    alternates: { canonical: pageUrl(id) },
    openGraph: {
      type: 'website',
      title,
      description,
      url: pageUrl(id),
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



export default async function UniversitySubmissionsPage({ params }: Props) {
  const { id } = await params;
  if (!isMongoObjectId(id)) notFound();

  const { university, submissions } = await listUniversitySubmissions(id);
  if (!university) notFound();

  const count = submissions.length;
  const name = university.name;

  const faqs = [
    {
      q: `What is the ${name} NitroStack hackathon?`,
      a: `The ${name} hackathon is a NitroStack × MCP To The Moon buildathon where student teams design, build, and deploy MCP (Model Context Protocol) apps and servers. Every project on this page is a real, submitted MCP application built by a student team and deployed on NitroStack — the full-stack platform for building and shipping agentic AI and MCP apps.`,
    },
    {
      q: 'What are MCP apps and MCP servers?',
      a: 'MCP apps and MCP servers are applications built on the Model Context Protocol (MCP) — an open standard that lets AI agents securely connect to tools, data, and APIs. An MCP server exposes tools, resources, and prompts that any MCP-compatible AI agent can call, turning a large language model into an agentic AI system that can take real actions. NitroStack lets you build, deploy, and scale these MCP apps end to end.',
    },
    {
      q: `How many projects were built at ${name}?`,
      a: `${count} MCP project${count === 1 ? ' was' : 's were'} submitted at the ${name} hackathon. You can browse each one below, watch the demo, read the write-up, and open the source code and live MCP endpoint.`,
    },
    {
      q: 'How can I build my own MCP app?',
      a: 'You can build your own MCP app on NitroStack (nitrostack.ai) — it provides the SDK, cloud deployment, and studio to go from idea to a deployed, agentic AI MCP server. Explore the docs at docs.nitrostack.ai and browse community builds on r/mcptothemoon.',
    },
  ];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      organizationNode(),
      {
        '@type': 'CollectionPage',
        '@id': `${pageUrl(id)}#collection`,
        url: pageUrl(id),
        name: `MCP Projects — ${name} Hackathon`,
        description: `A gallery of ${count} MCP apps and servers built by students at the ${name} NitroStack × MCP To The Moon hackathon.`,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: [
          { '@type': 'Thing', name: 'Model Context Protocol' },
          { '@type': 'Thing', name: 'MCP apps' },
          { '@type': 'Thing', name: 'Agentic AI' },
        ],
        publisher: { '@id': `${SITE_URL}/#organization` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          {
            '@type': 'ListItem',
            position: 2,
            name: name,
            item: `${SITE_URL}/university/${id}`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Projects',
            item: pageUrl(id),
          },
        ],
      },
      {
        '@type': 'ItemList',
        name: `MCP projects built at ${name}`,
        numberOfItems: count,
        itemListElement: submissions.map((s, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          url: absoluteUrl(`/university/${id}/submissions/${s.id}`),
          name: s.ideaTitle || 'MCP project',
        })),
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

      <section className="relative border-b border-border pt-28 pb-12">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-signal-blue/10 to-transparent" />
        <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-6">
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
              {name}
            </Link>
            <ChevronRight className="h-4 w-4 shrink-0" />
            <span className="text-foreground/60">Projects</span>
          </nav>

          <div className="max-w-3xl">
            <p className="mb-2 inline-flex items-center gap-2 text-sm font-medium uppercase tracking-[0.16em] text-signal-blue">
              <Trophy className="h-4 w-4" aria-hidden /> Hackathon showcase
            </p>
            <h1 className="font-poppins text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              MCP projects built at {name}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-foreground/60">
              These are {count} real <strong>MCP apps and servers</strong> built
              and deployed by student teams at the {name} NitroStack × MCP To The
              Moon hackathon. Each project is a working{' '}
              <strong>agentic AI</strong> build on the{' '}
              <strong>Model Context Protocol</strong>, shipped on{' '}
              <Link href="/" className="text-signal-blue hover:underline">
                NitroStack
              </Link>
              . Open any project to watch the demo, read the write-up, and explore
              the source.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6">
        {submissions.length > 0 ? (
          <SubmissionListClient universityId={id} submissions={submissions} universityName={name} />
        ) : (
          <div className="rounded-2xl border border-dashed border-border bg-muted/20 px-6 py-16 text-center">
            <p className="font-poppins text-lg font-medium text-foreground/70">
              No submitted projects yet
            </p>
            <p className="mx-auto mt-2 max-w-md text-sm text-foreground/45">
              Projects from the {name} hackathon will appear here once teams
              submit their MCP builds.
            </p>
          </div>
        )}
      </section>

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
