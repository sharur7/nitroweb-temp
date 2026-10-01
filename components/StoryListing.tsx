'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Search, X, ArrowRight } from 'lucide-react';
import { urlFor } from '@/sanity/lib/client';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { getYouTubeVideoId } from '@/lib/youtube';
import { storyHref, type StoryCollection, type StoryPreview } from '@/lib/sanity-stories';

function coverUrl(item: StoryPreview, square: boolean): string | null {
  if (item.mainImage?.asset) {
    return square
      ? urlFor(item.mainImage).width(800).height(800).url()
      : urlFor(item.mainImage).width(800).auto('format').url();
  }
  const videoId = item.mainVideoLink ? getYouTubeVideoId(item.mainVideoLink) : null;
  return videoId ? `https://img.youtube.com/vi/${videoId}/hqdefault.jpg` : null;
}

export function StoryListing({
  collection,
  items,
}: {
  collection: StoryCollection;
  items: StoryPreview[];
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<string | null>(null);

  const tagLabels = useMemo(() => {
    const fromCategories = items.flatMap((item) => item.categories?.map((c) => c.title) ?? []);
    const fromTags = items.flatMap((item) => item.tags?.map((t) => t.title) ?? []);
    return Array.from(new Set([...fromCategories, ...fromTags])).filter(Boolean);
  }, [items]);

  const filtered = useMemo(() => {
    let list = items;
    if (activeFilter) {
      list = list.filter(
        (item) =>
          item.categories?.some((c) => c.title === activeFilter) ||
          item.tags?.some((t) => t.title === activeFilter),
      );
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.excerpt?.toLowerCase().includes(q) ||
          item.author?.name.toLowerCase().includes(q) ||
          item.tags?.some((t) => t.title.toLowerCase().includes(q)) ||
          item.categories?.some((c) => c.title.toLowerCase().includes(q)),
      );
    }
    return list;
  }, [items, searchQuery, activeFilter]);

  if (items.length === 0) {
    return (
      <div className="py-20 text-center">
        <p className="text-xl font-medium text-foreground/30">
          More {collection.plural.toLowerCase()} are on the way.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="relative mb-8">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-foreground/30" size={20} />
        <Input
          type="text"
          placeholder={`Search ${collection.plural.toLowerCase()}...`}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="h-14 rounded-2xl border-border bg-muted/70 pl-12 pr-12 text-base text-foreground placeholder:text-foreground/30 focus-visible:ring-signal-blue"
        />
        {searchQuery ? (
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-foreground/30 transition-colors hover:text-foreground"
          >
            <X size={20} />
          </button>
        ) : null}
      </div>

      {tagLabels.length > 0 ? (
        <div className="mb-12 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setActiveFilter(null)}
            className={`rounded-full border px-4 py-2 text-sm font-bold transition-all ${
              activeFilter === null
                ? 'border-foreground bg-foreground text-background dark:border-white dark:bg-white dark:text-black'
                : 'border-border bg-muted/70 text-foreground/60 hover:bg-muted/90 hover:text-foreground'
            }`}
          >
            All
          </button>
          {tagLabels.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => setActiveFilter(activeFilter === tag ? null : tag)}
              className={`rounded-full border px-4 py-2 text-sm font-bold transition-all ${
                activeFilter === tag
                  ? 'border-foreground bg-foreground text-background dark:border-white dark:bg-white dark:text-black'
                  : 'border-border bg-muted/70 text-foreground/60 hover:bg-muted/90 hover:text-foreground'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      ) : null}

      {filtered.length > 0 ? (
        <section className="py-8">
          <div className="flex flex-wrap justify-center gap-6 lg:gap-8">
            {filtered.map((item) => {
              const href = storyHref(collection, item.slug?.current);
              const isSquare = collection.imageAspect === 'square';
              const image = coverUrl(item, isSquare);
              return (
                <Card
                  key={item._id}
                  className="flex w-full min-w-0 max-w-sm flex-[1_1_280px] flex-col overflow-hidden border border-border bg-card/80 shadow-sm transition-shadow hover:shadow-md sm:max-w-[calc(50%-12px)] lg:max-w-[calc(33.333%-17px)] lg:flex-[1_1_300px]"
                >
                  <Link href={href} className="block shrink-0">
                    <div
                      className={`overflow-hidden border-b border-border ${
                        isSquare ? 'aspect-square' : 'aspect-[1200/630]'
                      }`}
                    >
                      {image ? (
                        <Image
                          src={image}
                          alt={item.mainImage?.alt || item.title}
                          width={isSquare ? 800 : 800}
                          height={isSquare ? 800 : 420}
                          className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full min-h-[140px] w-full items-center justify-center bg-muted/70 text-sm text-foreground/30">
                          No image
                        </div>
                      )}
                    </div>
                  </Link>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="mb-3 flex flex-wrap gap-2 text-[10px] font-bold uppercase tracking-wider text-foreground/45">
                      {item.categories?.map((c) => (
                        <span key={c.slug.current}>{c.title}</span>
                      ))}
                      {item.tags?.slice(0, 2).map((t) => (
                        <span key={t.title}>{t.title}</span>
                      ))}
                    </div>
                    <h3 className="line-clamp-3 font-poppins text-lg font-bold leading-snug text-foreground">
                      <Link href={href} className="transition-colors hover:text-sky-blue">
                        {item.title}
                      </Link>
                    </h3>
                    {item.excerpt ? (
                      <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-foreground/55">
                        {item.excerpt}
                      </p>
                    ) : null}
                    <Link
                      href={href}
                      className="mt-4 inline-flex items-center text-sm font-bold text-foreground hover:text-sky-blue"
                    >
                      Read more
                      <ArrowRight className="ml-2 size-4" />
                    </Link>
                  </div>
                </Card>
              );
            })}
          </div>
        </section>
      ) : (
        <div className="py-20 text-center">
          <p className="text-xl font-medium text-foreground/30">
            No {collection.plural.toLowerCase()} found matching your search.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setActiveFilter(null);
            }}
            className="mt-4 font-bold text-signal-blue hover:underline"
          >
            Clear filters
          </button>
        </div>
      )}
    </>
  );
}
