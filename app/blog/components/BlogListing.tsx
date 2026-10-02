'use client';

import React, { useState, useMemo, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { urlFor } from '@/sanity/lib/client';
import { format } from 'date-fns';
import { Search, X, ArrowRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { track } from '@/lib/posthog';

interface Post {
  _id: string;
  title: string;
  slug: { current: string };
  excerpt?: string;
  publishedAt?: string;
  mainImage?: any;
  author?: { name: string; image?: any };
  categories?: Array<{ title: string; slug: { current: string } }>;
  tags?: Array<{ title: string; slug?: { current: string } }>;
}

interface BlogListingProps {
  posts: Post[];
  allTags: Array<{ _id: string; title: string; slug?: { current: string } }>;
}

export function BlogListing({ posts, allTags }: BlogListingProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<string | null>(null);
  const previousFilterRef = useRef<string | null>(null);
  const emptyStateFiredRef = useRef(false);

  const filteredPosts = useMemo(() => {
    let list = posts;

    if (activeFilter) {
      list = list.filter(
        (p) =>
          p.categories?.some((c) => c.title === activeFilter) ||
          p.tags?.some((t) => t.title === activeFilter)
      );
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          (p.excerpt && p.excerpt.toLowerCase().includes(q)) ||
          (p.author?.name && p.author.name.toLowerCase().includes(q)) ||
          p.tags?.some((t) => t.title.toLowerCase().includes(q)) ||
          p.categories?.some((c) => c.title.toLowerCase().includes(q))
      );
    }

    return list;
  }, [posts, searchQuery, activeFilter]);

  useEffect(() => {
    if (!searchQuery.trim()) return;
    const timer = setTimeout(() => {
      track('blog_search_used', {
        query_length: searchQuery.length,
        results_count: filteredPosts.length,
        has_active_tag_filter: activeFilter !== null,
      });
    }, 1000);
    return () => clearTimeout(timer);
  }, [searchQuery, filteredPosts.length, activeFilter]);

  useEffect(() => {
    if (filteredPosts.length === 0) {
      if (!emptyStateFiredRef.current) {
        track('blog_empty_state_reached', {
          search_query_length: searchQuery.length,
          active_tag: activeFilter || null,
          total_posts_available: posts.length,
        });
        emptyStateFiredRef.current = true;
      }
    } else {
      emptyStateFiredRef.current = false;
    }
  }, [filteredPosts.length, searchQuery, activeFilter, posts.length]);

  const computeFilteredCount = (filter: string | null) => {
    let list = posts;
    if (filter) {
      list = list.filter(
        (p) =>
          p.categories?.some((c) => c.title === filter) ||
          p.tags?.some((t) => t.title === filter)
      );
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          (p.excerpt && p.excerpt.toLowerCase().includes(q)) ||
          (p.author?.name && p.author.name.toLowerCase().includes(q)) ||
          p.tags?.some((t) => t.title.toLowerCase().includes(q)) ||
          p.categories?.some((c) => c.title.toLowerCase().includes(q))
      );
    }
    return list.length;
  };

  const handleTagClick = (clickedTag: string | null) => {
    const previousTag = activeFilter;
    const newFilter = clickedTag === null ? null : (activeFilter === clickedTag ? null : clickedTag);
    const resultsCount = computeFilteredCount(newFilter);

    track('blog_tag_filter_clicked', {
      tag: clickedTag || 'all',
      results_count: resultsCount,
      previous_tag: previousTag || null,
    });

    previousFilterRef.current = activeFilter;
    setActiveFilter(newFilter);
  };

  const tagLabels = useMemo(() => {
    const fromCategories = posts.flatMap((p) => p.categories?.map((c) => c.title) ?? []);
    const fromTags = allTags.map((t) => t.title);
    return Array.from(new Set([...fromCategories, ...fromTags])).filter(Boolean);
  }, [posts, allTags]);

  return (
    <>
      {/* Search Bar */}
      <div className="relative mb-8">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-foreground/30" size={20} />
        <Input
          type="text"
          placeholder="Search articles by title, author, or topic..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="h-14 pl-12 pr-12 bg-muted/70 border-border text-foreground placeholder:text-foreground/30 rounded-2xl text-base focus-visible:ring-signal-blue"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-foreground/30 hover:text-foreground transition-colors"
          >
            <X size={20} />
          </button>
        )}
      </div>

      {/* Filter Tags */}
      <div className="flex flex-wrap items-center gap-3 mb-12">
        <button
          type="button"
          onClick={() => handleTagClick(null)}
          className={`px-4 py-2 rounded-full text-sm font-bold transition-all border ${
            activeFilter === null
              ? 'bg-foreground text-background border-foreground dark:bg-white dark:text-black dark:border-white'
              : 'bg-muted/70 text-foreground/60 border-border hover:bg-muted/90 hover:text-foreground'
          }`}
        >
          All Posts
        </button>
        {tagLabels.map((tag) => (
          <button
            key={tag}
            type="button"
            onClick={() => handleTagClick(tag)}
            className={`px-4 py-2 rounded-full text-sm font-bold transition-all border ${
              activeFilter === tag
                ? 'bg-foreground text-background border-foreground dark:bg-white dark:text-black dark:border-white'
                : 'bg-muted/70 text-foreground/60 border-border hover:bg-muted/90 hover:text-foreground'
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Results */}
      {filteredPosts.length > 0 ? (
        <section className="py-8">
          <div className="flex flex-wrap justify-center gap-6 lg:gap-8">
            {filteredPosts.map((post) => (
              <Card
                key={post._id}
                className="flex w-full min-w-0 max-w-sm flex-[1_1_280px] flex-col overflow-hidden border border-border bg-card/80 shadow-sm transition-shadow hover:shadow-md sm:max-w-[calc(50%-12px)] lg:max-w-[calc(33.333%-17px)] lg:flex-[1_1_300px]"
              >
                <Link
                  href={post.slug?.current ? `/blog/${post.slug.current}` : '#'}
                  className="block shrink-0"
                  onClick={() =>
                    track('blog_post_clicked', {
                      post_id: post._id,
                      post_title: post.title,
                      post_tags: post.tags?.map((t) => t.title) || [],
                      post_author: post.author?.name || '',
                      destination_url: post.slug?.current ? `/blog/${post.slug.current}` : '#',
                      click_target: 'image',
                    })
                  }
                >
                  <div className="relative aspect-[1200/630] overflow-hidden border-b border-border bg-muted/20">
                    {post.mainImage?.asset ? (
                      <Image
                        src={urlFor(post.mainImage).width(800).auto('format').url()}
                        alt={post.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
                        className="object-cover transition-transform duration-500 hover:scale-105"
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
                    {post.categories?.map((c) => (
                      <span key={c.slug.current}>{c.title}</span>
                    ))}
                    {post.tags?.slice(0, 2).map((t) => (
                      <span key={t.title}>{t.title}</span>
                    ))}
                  </div>
                  <h3 className="line-clamp-3 text-lg font-bold leading-snug text-foreground font-poppins">
                    <Link
                      href={post.slug?.current ? `/blog/${post.slug.current}` : '#'}
                      className="hover:text-sky-blue transition-colors"
                      onClick={() =>
                        track('blog_post_clicked', {
                          post_id: post._id,
                          post_title: post.title,
                          post_tags: post.tags?.map((t) => t.title) || [],
                          post_author: post.author?.name || '',
                          destination_url: post.slug?.current ? `/blog/${post.slug.current}` : '#',
                          click_target: 'title',
                        })
                      }
                    >
                      {post.title}
                    </Link>
                  </h3>
                  {post.excerpt && (
                    <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-foreground/55">
                      {post.excerpt}
                    </p>
                  )}
                  <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-foreground/40">
                    {post.author && <span className="font-medium">{post.author.name}</span>}
                    {post.author && post.publishedAt && <span aria-hidden>&bull;</span>}
                    {post.publishedAt && (
                      <time dateTime={post.publishedAt}>
                        {format(new Date(post.publishedAt), 'd MMM yyyy')}
                      </time>
                    )}
                  </div>
                  <Link
                    href={post.slug?.current ? `/blog/${post.slug.current}` : '#'}
                    className="mt-4 inline-flex items-center text-sm font-bold text-foreground hover:text-sky-blue"
                    onClick={() =>
                      track('blog_post_clicked', {
                        post_id: post._id,
                        post_title: post.title,
                        post_tags: post.tags?.map((t) => t.title) || [],
                        post_author: post.author?.name || '',
                        destination_url: post.slug?.current ? `/blog/${post.slug.current}` : '#',
                        click_target: 'read_more',
                      })
                    }
                  >
                    Read more
                    <ArrowRight className="ml-2 size-4" />
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        </section>
      ) : (
        <div className="text-center py-20">
          <p className="text-foreground/30 text-xl font-medium">
            No articles found matching your search.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setActiveFilter(null);
            }}
            className="mt-4 text-signal-blue hover:underline font-bold"
          >
            Clear filters
          </button>
        </div>
      )}
    </>
  );
}
