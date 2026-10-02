import Image from 'next/image';
import Link from 'next/link';
import { format } from 'date-fns';
import { PortableText } from '@portabletext/react';
import { Tag, Clock, ArrowRight, ArrowLeft, ChevronRight } from 'lucide-react';
import { urlFor } from '@/sanity/lib/client';
import { YouTubeEmbed } from '@/components/YouTubeEmbed';
import { storyPortableTextComponents } from '@/components/story-portable-text';
import { storyHref, type StoryArticle as StoryArticleData, type StoryCollection, type StoryPreview } from '@/lib/sanity-stories';

function RelatedStoryCard({
  collection,
  item,
}: {
  collection: StoryCollection;
  item: StoryPreview;
}) {
  return (
    <Link
      href={storyHref(collection, item.slug?.current)}
      className="group flex gap-3 rounded-xl p-3 transition-colors hover:bg-muted/70"
    >
      {item.mainImage?.asset ? (
        <div className="relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-lg">
          <Image
            src={urlFor(item.mainImage).width(128).height(128).url()}
            alt={item.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      ) : null}
      <div className="min-w-0 flex-1">
        <h3 className="mb-1 line-clamp-2 text-sm font-medium text-foreground transition-colors group-hover:text-signal-blue">
          {item.title}
        </h3>
        {item.publishedAt ? (
          <time className="text-xs text-foreground/40">
            {format(new Date(item.publishedAt), 'MMM d, yyyy')}
          </time>
        ) : null}
      </div>
    </Link>
  );
}

export function StoryArticle({
  collection,
  story,
  related,
}: {
  collection: StoryCollection;
  story: StoryArticleData;
  related: StoryPreview[];
}) {
  const slug = story.slug?.current || '';
  const metaDescription = story.seo?.metaDescription || story.excerpt;
  const ogImage = story.seo?.ogImage || story.mainImage;
  const ogImageUrl =
    ogImage && typeof ogImage === 'object'
      ? urlFor(ogImage).width(1200).height(630).url()
      : undefined;

  return (
    <>
      <section className="relative min-w-0 border-b border-border pb-12 pt-28">
        <div className="mx-auto w-full min-w-0 max-w-4xl px-4 sm:px-6">
          <nav className="mb-8 flex flex-wrap items-center gap-2 text-sm text-foreground/40">
            <Link href="/" className="transition-colors hover:text-foreground">
              Home
            </Link>
            <ChevronRight className="h-4 w-4 shrink-0" />
            <Link href={collection.basePath} className="transition-colors hover:text-foreground">
              {collection.plural}
            </Link>
            <ChevronRight className="h-4 w-4 shrink-0" />
            <span className="max-w-[min(100%,220px)] truncate text-foreground/60">{story.title}</span>
          </nav>

          <header className="text-center">
            {story.categories && story.categories.length > 0 ? (
              <div className="mb-4 flex flex-wrap items-center justify-center gap-2">
                {story.categories.map((category) => (
                  <span
                    key={category.slug.current}
                    className="rounded-full bg-signal-blue/20 px-3 py-1 text-xs font-semibold text-signal-blue"
                  >
                    {category.title}
                  </span>
                ))}
              </div>
            ) : null}

            <h1 className="mb-6 break-words font-poppins text-3xl font-bold leading-tight tracking-[-0.04em] text-foreground md:text-4xl lg:text-5xl">
              {story.title}
            </h1>

            {story.excerpt ? (
              <p className="mx-auto mb-8 max-w-2xl text-lg leading-relaxed text-foreground/50">
                {story.excerpt}
              </p>
            ) : null}

            {story.author ? (
              <div className="flex flex-wrap items-center justify-center gap-3 text-sm text-foreground/40">
                {story.author.image ? (
                  <Image
                    src={urlFor(story.author.image).width(48).height(48).url()}
                    alt={story.author.name}
                    width={40}
                    height={40}
                    className="rounded-full ring-2 ring-border"
                  />
                ) : null}
                <div className="text-left">
                  <span className="font-medium text-foreground/70">{story.author.name}</span>
                  {story.publishedAt ? (
                    <div className="flex items-center gap-1.5 text-xs text-foreground/40">
                      <Clock className="h-3 w-3" />
                      <time dateTime={story.publishedAt}>
                        {format(new Date(story.publishedAt), 'MMMM d, yyyy')}
                      </time>
                    </div>
                  ) : null}
                </div>
              </div>
            ) : story.publishedAt ? (
              <div className="flex items-center justify-center gap-1.5 text-sm text-foreground/40">
                <Clock className="h-3.5 w-3.5" />
                <time dateTime={story.publishedAt}>
                  {format(new Date(story.publishedAt), 'MMMM d, yyyy')}
                </time>
              </div>
            ) : null}
          </header>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: story.title,
            image: ogImageUrl,
            datePublished: story.publishedAt,
            dateModified: story._updatedAt || story.publishedAt,
            author: story.author?.name
              ? { '@type': 'Person', name: story.author.name }
              : undefined,
            publisher: {
              '@type': 'Organization',
              name: 'NitroStack',
              logo: { '@type': 'ImageObject', url: 'https://nitrostack.ai/logo.png' },
            },
            description: metaDescription,
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://nitrostack.ai' },
              {
                '@type': 'ListItem',
                position: 2,
                name: collection.plural,
                item: `https://nitrostack.ai${collection.basePath}`,
              },
              {
                '@type': 'ListItem',
                position: 3,
                name: story.title,
                item: `https://nitrostack.ai${storyHref(collection, slug)}`,
              },
            ],
          }),
        }}
      />

      <article className="mx-auto w-full min-w-0 max-w-4xl px-4 py-12 sm:px-6">
        {story.mainImage?.asset ? (
          <div className="relative mb-10 aspect-[1200/630] w-full overflow-hidden rounded-xl border border-border">
            <Image
              src={urlFor(story.mainImage).width(1200).auto('format').url()}
              alt={story.mainImage.alt || story.title}
              fill
              className="object-cover"
              priority
            />
          </div>
        ) : null}

        {story.mainVideoLink ? (
          <YouTubeEmbed url={story.mainVideoLink} caption={story.title} />
        ) : null}

        {story.body ? (
          <div className="min-w-0 max-w-none break-words text-left [&_ol]:break-words [&_ul]:break-words">
            <PortableText
              value={story.body as never}
              components={storyPortableTextComponents}
            />
          </div>
        ) : null}

        {story.tags && story.tags.length > 0 ? (
          <div className="mt-12 border-t border-border pt-8">
            <div className="mb-4 flex items-center justify-center gap-2 sm:justify-start">
              <Tag className="h-4 w-4 text-signal-blue" />
              <h3 className="font-poppins font-semibold text-foreground">Tags</h3>
            </div>
            <div className="flex flex-wrap justify-center gap-2 sm:justify-start">
              {story.tags.map((tag) => (
                <span
                  key={tag._id || tag.title}
                  className="rounded-lg border border-border bg-muted/70 px-3 py-1.5 text-sm text-foreground/60"
                >
                  #{tag.title}
                </span>
              ))}
            </div>
          </div>
        ) : null}

        {related.length > 0 ? (
          <div className="mt-12 border-t border-border pt-8">
            <h2 className="mb-4 flex items-center justify-center gap-2 font-poppins text-lg font-semibold text-foreground sm:justify-start">
              <ArrowRight className="h-4 w-4 text-signal-blue" />
              Related {collection.plural.toLowerCase()}
            </h2>
            <div className="space-y-1 rounded-2xl border border-border bg-muted/30 p-2 dark:bg-muted/15">
              {related.map((item) => (
                <RelatedStoryCard key={item._id} collection={collection} item={item} />
              ))}
            </div>
          </div>
        ) : null}

        <div className="mt-12 border-t border-border pt-8 text-center sm:text-left">
          <Link
            href={collection.basePath}
            className="inline-flex items-center gap-2 text-sm font-medium text-signal-blue transition-all hover:gap-3"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to all {collection.plural.toLowerCase()}
          </Link>
        </div>
      </article>
    </>
  );
}
