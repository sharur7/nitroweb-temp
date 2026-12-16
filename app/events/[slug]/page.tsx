import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { client, urlFor } from '@/sanity/lib/client';
import { eventQuery, eventSlugsQuery } from '@/sanity/queries';
import PageShell from '@/components/PageShell';
import { EventArticle } from '@/components/EventArticle';
import type { SanityEvent } from '@/lib/events';

export const revalidate = 60;

type Props = {
  params: Promise<{ slug: string }>;
};

async function getEvent(slug: string): Promise<SanityEvent | null> {
  return (await client.fetch(eventQuery, { slug }).catch(() => null)) as SanityEvent | null;
}

export async function generateStaticParams() {
  const slugs = await client.fetch(eventSlugsQuery).catch(() => []);
  return (slugs ?? [])
    .filter((item: { slug?: { current?: string } }) => item?.slug?.current)
    .map((item: { slug: { current: string } }) => ({
      slug: item.slug.current,
    }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const event = await getEvent(slug);
  if (!event) {
    return { title: 'Event not found — NitroStack' };
  }
  const metaTitle = event.seo?.metaTitle || event.title;
  const metaDescription = event.seo?.metaDescription || event.excerpt;
  const ogImage = event.seo?.ogImage || event.mainImage;
  return {
    title: `${metaTitle} — NitroStack Event`,
    description: metaDescription,
    keywords: event.seo?.keywords || event.tags?.map((t) => t.title) || [],
    alternates: {
      canonical: `https://nitrostack.ai/events/${slug}`,
    },
    openGraph: {
      title: metaTitle,
      description: metaDescription,
      type: 'article',
      images: ogImage
        ? [
            {
              url: urlFor(ogImage).width(1200).height(630).url(),
              width: 1200,
              height: 630,
              alt: event.title,
            },
          ]
        : [],
    },
  };
}

export default async function EventPage({ params }: Props) {
  const { slug } = await params;
  const event = await getEvent(slug);
  if (!event) notFound();

  return (
    <PageShell navVariant="enterprise" footerVariant="landing">
      <EventArticle event={event} />
    </PageShell>
  );
}
