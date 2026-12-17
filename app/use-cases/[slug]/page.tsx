import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { client, urlFor } from '@/sanity/lib/client';
import { relatedUseCasesQuery, useCaseQuery, useCaseSlugsQuery } from '@/sanity/queries';
import PageShell from '@/components/PageShell';
import { StoryArticle } from '@/components/StoryArticle';
import {
  USE_CASES_COLLECTION,
  cleanStorySlug,
  rawStorySlug,
  storyHref,
  type StoryArticle as StoryArticleData,
  type StoryPreview,
} from '@/lib/sanity-stories';

export const revalidate = 60;

type Props = {
  params: Promise<{ slug: string }>;
};

async function getStory(slug: string): Promise<StoryArticleData | null> {
  const direct = (await client.fetch(useCaseQuery, { slug }).catch(() => null)) as StoryArticleData | null;
  if (direct) return direct;
  // The stored slug may carry a stray prefix (" /use-cases/…"); match it by its clean form.
  const raw = rawStorySlug(await client.fetch(useCaseSlugsQuery).catch(() => []), slug);
  if (!raw || raw === slug) return null;
  return (await client.fetch(useCaseQuery, { slug: raw }).catch(() => null)) as StoryArticleData | null;
}

async function getRelated(story: StoryArticleData | null): Promise<StoryPreview[]> {
  if (!story) return [];
  const tagIds = story.tags?.map((tag) => tag._id).filter(Boolean) || [];
  const categoryIds = story.categories?.map((cat) => cat._id).filter(Boolean) || [];
  if (tagIds.length === 0 && categoryIds.length === 0) return [];
  return ((await client
    .fetch(relatedUseCasesQuery, {
      slug: story.slug?.current || '',
      tagIds,
      categoryIds,
    })
    .catch(() => [])) ?? []) as StoryPreview[];
}

export async function generateStaticParams() {
  const slugs = await client.fetch(useCaseSlugsQuery).catch(() => []);
  return (slugs ?? [])
    .filter((item: { slug?: { current?: string } }) => item?.slug?.current)
    .map((item: { slug: { current: string } }) => ({
      slug: cleanStorySlug(item.slug.current),
    }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const story = await getStory(slug);
  if (!story) {
    return { title: 'Use case not found — NitroStack' };
  }
  const metaTitle = story.seo?.metaTitle || story.title;
  const metaDescription = story.seo?.metaDescription || story.excerpt;
  const ogImage = story.seo?.ogImage || story.mainImage;
  return {
    title: `${metaTitle} — NitroCloud Use Case`,
    description: metaDescription,
    keywords: story.seo?.keywords || story.tags?.map((t) => t.title) || [],
    alternates: {
      canonical: `https://nitrostack.ai${storyHref(USE_CASES_COLLECTION, slug)}`,
    },
    openGraph: {
      title: metaTitle,
      description: metaDescription,
      type: 'article',
      publishedTime: story.publishedAt,
      authors: story.author?.name ? [story.author.name] : [],
      images: ogImage
        ? [
            {
              url: urlFor(ogImage).width(1200).height(630).url(),
              width: 1200,
              height: 630,
              alt: story.title,
            },
          ]
        : [],
    },
  };
}

export default async function UseCasePage({ params }: Props) {
  const { slug } = await params;
  const story = await getStory(slug);
  if (!story) notFound();
  const related = await getRelated(story);

  return (
    <PageShell>
      <StoryArticle collection={USE_CASES_COLLECTION} story={story} related={related} />
    </PageShell>
  );
}
