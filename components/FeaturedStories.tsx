'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight, Play } from 'lucide-react';
import { urlFor } from '@/sanity/lib/client';
import { getYouTubeVideoId } from '@/lib/youtube';
import {
  CASE_STUDIES_COLLECTION,
  USE_CASES_COLLECTION,
  storyHref,
  type StoryCollection,
  type StoryPreview,
} from '@/lib/sanity-stories';

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

function storyImageUrl(item: StoryPreview, width: number, height: number): string | null {
  if (item.mainImage?.asset) {
    return urlFor(item.mainImage).width(width).height(height).url();
  }
  const videoId = item.mainVideoLink ? getYouTubeVideoId(item.mainVideoLink) : null;
  if (videoId) {
    return `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
  }
  return null;
}

function StoryMedia({
  item,
  width,
  height,
  className,
  priority = false,
  overlay = true,
}: {
  item: StoryPreview;
  width: number;
  height: number;
  className?: string;
  priority?: boolean;
  overlay?: boolean;
}) {
  const src = storyImageUrl(item, width, height);
  const alt = item.mainImage?.alt || item.title;
  const hasVideo = Boolean(item.mainVideoLink);

  return (
    <div className={`relative overflow-hidden bg-muted/70 ${className ?? ''}`}>
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          priority={priority}
        />
      ) : (
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(24,124,244,0.35),transparent_55%),radial-gradient(circle_at_80%_80%,rgba(5,163,253,0.2),transparent_50%)]" />
      )}
      {overlay ? (
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
      ) : null}
      {hasVideo ? (
        <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full border border-white/20 bg-black/50 px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-md">
          <Play className="h-3 w-3" aria-hidden />
          Video
        </span>
      ) : null}
    </div>
  );
}

function SectionHeader({ collection }: { collection: StoryCollection }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.5, ease: EASE }}
        className="mx-auto flex w-fit items-center gap-2 rounded-full border border-border bg-muted/70 px-4 py-1.5"
      >
        <span className="font-poppins text-[11px] font-semibold uppercase tracking-[0.18em] text-[#187CF4] dark:text-[#9BD0FF]">
          {collection.eyebrow}
        </span>
      </motion.div>
      <motion.h2
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.55, delay: 0.05, ease: EASE }}
        className="mt-6 text-balance font-poppins text-3xl font-bold leading-[1.15] tracking-[-0.03em] text-foreground sm:text-4xl md:text-[2.75rem]"
      >
        {collection.headline}
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.5, delay: 0.12, ease: EASE }}
        className="mx-auto mt-5 max-w-2xl font-poppins text-sm leading-relaxed text-muted-foreground sm:text-base"
      >
        {collection.description}
      </motion.p>
    </div>
  );
}

function ViewMoreLink({ collection }: { collection: StoryCollection }) {
  return (
    <div className="mt-10 flex justify-center">
      <Link
        href={collection.basePath}
        className="group inline-flex items-center gap-2 rounded-full border border-foreground/15 bg-foreground text-background px-5 py-2.5 font-poppins text-sm font-semibold transition-all hover:gap-3 hover:opacity-90 dark:bg-white dark:text-black"
      >
        {collection.viewMoreLabel}
        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </Link>
    </div>
  );
}

function FeaturedStories({
  collection,
  items,
  featured = false,
}: {
  collection: StoryCollection;
  items: StoryPreview[];
  featured?: boolean;
}) {
  if (!items.length) return null;

  const [first, ...rest] = items;

  return (
    <section
      id={collection.sectionId}
      className="relative w-full overflow-hidden bg-background py-16 sm:py-24"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background: featured
            ? 'radial-gradient(70% 50% at 50% 0%, rgba(24,124,244,0.12) 0%, transparent 70%)'
            : 'radial-gradient(60% 45% at 80% 10%, rgba(5,163,253,0.1) 0%, transparent 65%)',
        }}
      />

      <div className="relative mx-auto w-full max-w-[1200px] px-4 sm:px-6">
        <SectionHeader collection={collection} />

        {collection.kind === 'clientCaseStudy' ? (
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {items.map((item, index) => (
              <motion.div
                key={item._id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: index * 0.08, ease: EASE }}
              >
                <Link
                  href={storyHref(collection, item.slug.current)}
                  className="group flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-border bg-card shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
                >
                  <StoryMedia
                    item={item}
                    width={800}
                    height={500}
                    className="aspect-[16/10]"
                    overlay={false}
                    priority={index === 0}
                  />
                  <div className="flex flex-1 flex-col p-5">
                    {item.categories?.[0] ? (
                      <span className="mb-2 inline-block text-[10px] font-bold uppercase tracking-wider text-[#187CF4]">
                        {item.categories[0].title}
                      </span>
                    ) : null}
                    <h3 className="font-poppins text-xl font-bold leading-snug text-foreground transition-colors group-hover:text-[#187CF4]">
                      {item.title}
                    </h3>
                    {item.excerpt ? (
                      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-foreground/55">
                        {item.excerpt}
                      </p>
                    ) : null}
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-foreground">
                      Read the story
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        ) : featured && first ? (
          <div className="mt-12 grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, ease: EASE }}
              className={rest.length > 0 ? 'lg:col-span-7' : 'lg:col-span-12'}
            >
              <Link
                href={storyHref(collection, first.slug.current)}
                className="group relative flex h-full min-h-[320px] flex-col overflow-hidden rounded-[1.75rem] border border-border bg-card shadow-sm sm:min-h-[420px]"
              >
                <StoryMedia
                  item={first}
                  width={1200}
                  height={800}
                  className="absolute inset-0"
                  priority
                />
                <div className="relative mt-auto p-6 sm:p-8">
                  {first.categories?.[0] ? (
                    <span className="mb-3 inline-block rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white/90 backdrop-blur-md">
                      {first.categories[0].title}
                    </span>
                  ) : null}
                  <h3 className="font-poppins text-2xl font-bold leading-tight text-white sm:text-3xl">
                    {first.title}
                  </h3>
                  {first.excerpt ? (
                    <p className="mt-3 line-clamp-2 max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">
                      {first.excerpt}
                    </p>
                  ) : null}
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-white">
                    Read the story
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            </motion.div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
              {rest.map((item, index) => (
                <motion.div
                  key={item._id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, delay: 0.08 + index * 0.08, ease: EASE }}
                >
                  <Link
                    href={storyHref(collection, item.slug.current)}
                    className="group flex h-full overflow-hidden rounded-[1.5rem] border border-border bg-card shadow-sm transition-shadow hover:shadow-md"
                  >
                    <StoryMedia
                      item={item}
                      width={480}
                      height={360}
                      className="relative w-[42%] min-h-[140px] min-w-[128px] self-stretch"
                    />
                    <div className="flex flex-1 flex-col justify-center p-5">
                      {item.categories?.[0] ? (
                        <span className="mb-2 text-[10px] font-bold uppercase tracking-wider text-[#187CF4]">
                          {item.categories[0].title}
                        </span>
                      ) : null}
                      <h3 className="font-poppins text-lg font-bold leading-snug text-foreground transition-colors group-hover:text-[#187CF4]">
                        {item.title}
                      </h3>
                      {item.excerpt ? (
                        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-foreground/55">
                          {item.excerpt}
                        </p>
                      ) : null}
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {items.map((item, index) => (
              <motion.div
                key={item._id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: index * 0.08, ease: EASE }}
              >
                <Link
                  href={storyHref(collection, item.slug.current)}
                  className="group flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-border bg-card shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
                >
                  <StoryMedia item={item} width={800} height={500} className="aspect-[16/10]" />
                  <div className="relative -mt-10 flex flex-1 flex-col p-5 pt-0">
                    <div className="rounded-2xl border border-border bg-card/95 p-5 shadow-sm backdrop-blur-md">
                      {item.categories?.[0] ? (
                        <span className="mb-2 inline-block text-[10px] font-bold uppercase tracking-wider text-[#187CF4]">
                          {item.categories[0].title}
                        </span>
                      ) : null}
                      <h3 className="font-poppins text-xl font-bold leading-snug text-foreground transition-colors group-hover:text-[#187CF4]">
                        {item.title}
                      </h3>
                      {item.excerpt ? (
                        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-foreground/55">
                          {item.excerpt}
                        </p>
                      ) : null}
                      <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-foreground">
                        Read the project
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}

        <ViewMoreLink collection={collection} />
      </div>
    </section>
  );
}

export function FeaturedCaseStudies({ items }: { items: StoryPreview[] }) {
  return <FeaturedStories collection={CASE_STUDIES_COLLECTION} items={items} featured />;
}

export function FeaturedUseCases({ items }: { items: StoryPreview[] }) {
  return <FeaturedStories collection={USE_CASES_COLLECTION} items={items} />;
}
