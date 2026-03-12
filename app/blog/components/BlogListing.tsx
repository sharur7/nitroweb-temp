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
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={20} />
        <Input
          type="text"
          placeholder="Search articles by title, author, or topic..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="h-14 pl-12 pr-12 bg-white/5 border-white/10 text-white placeholder:text-white/30 rounded-2xl text-base focus-visible:ring-signal-blue"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white transition-colors"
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
              ? 'bg-white text-black border-white'
              : 'bg-white/5 text-white/60 border-white/10 hover:bg-white/10 hover:text-white'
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
                ? 'bg-white text-black border-white'
                : 'bg-white/5 text-white/60 border-white/10 hover:bg-white/10 hover:text-white'
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Results */}
      {filteredPosts.length > 0 ? (
        <section className="py-8">
          <div className="flex flex-col items-center gap-10 sm:gap-12 md:gap-16 lg:gap-20 w-full max-w-6xl mx-auto">
            {filteredPosts.map((post) => (
              <Card
                key={post._id}
                className="border-0 bg-transparent shadow-none w-full lg:w-10/12"
              >
                <div className="grid gap-y-6 sm:grid-cols-10 sm:gap-x-5 sm:gap-y-0 md:items-center md:gap-x-8 lg:gap-x-12">
                  <div className="sm:col-span-5 order-2 sm:order-1">
                    <div className="mb-4 md:mb-6">
                      <div className="flex flex-wrap gap-3 text-xs uppercase tracking-wider text-white/40 md:gap-5 lg:gap-6 font-bold">
                        {post.categories?.map((c) => (
                          <span key={c.slug.current}>{c.title}</span>
                        ))}
                        {post.tags?.slice(0, 2).map((t) => (
                          <span key={t.title}>{t.title}</span>
                        ))}
                      </div>
                    </div>
                    <h3 className="text-xl font-bold md:text-2xl lg:text-3xl text-white font-poppins">
                      <Link
                        href={`/blog/${post.slug.current}`}
                        className="hover:text-sky-blue transition-colors"
                        onClick={() =>
                          track('blog_post_clicked', {
                            post_id: post._id,
                            post_title: post.title,
                            post_tags: post.tags?.map((t) => t.title) || [],
                            post_author: post.author?.name || '',
                            destination_url: `/blog/${post.slug.current}`,
                            click_target: 'title',
                          })
                        }
                      >
                        {post.title}
                      </Link>
                    </h3>
                    {post.excerpt && (
                      <p className="mt-4 text-white/50 md:mt-5 leading-relaxed">
                        {post.excerpt}
                      </p>
                    )}
                    <div className="mt-6 flex items-center space-x-4 text-sm md:mt-8">
                      {post.author && (
                        <span className="text-white/40 font-medium">{post.author.name}</span>
                      )}
                      <span className="text-white/20">&bull;</span>
                      {post.publishedAt && (
                        <span className="text-white/40">
                          {format(new Date(post.publishedAt), 'd MMM yyyy')}
                        </span>
                      )}
                    </div>
                    <div className="mt-6 flex items-center space-x-2 md:mt-8">
                      <Link
                        href={`/blog/${post.slug.current}`}
                        className="inline-flex items-center font-bold text-white hover:text-sky-blue transition-colors md:text-base"
                        onClick={() =>
                          track('blog_post_clicked', {
                            post_id: post._id,
                            post_title: post.title,
                            post_tags: post.tags?.map((t) => t.title) || [],
                            post_author: post.author?.name || '',
                            destination_url: `/blog/${post.slug.current}`,
                            click_target: 'read_more',
                          })
                        }
                      >
                        <span>Read more</span>
                        <ArrowRight className="ml-2 size-4 transition-transform" />
                      </Link>
                    </div>
                  </div>
                  <div className="order-1 sm:order-2 sm:col-span-5">
                    <Link
                      href={`/blog/${post.slug.current}`}
                      className="block group"
                      onClick={() =>
                        track('blog_post_clicked', {
                          post_id: post._id,
                          post_title: post.title,
                          post_tags: post.tags?.map((t) => t.title) || [],
                          post_author: post.author?.name || '',
                          destination_url: `/blog/${post.slug.current}`,
                          click_target: 'image',
                        })
                      }
                    >
                      <div className="aspect-[16/9] overflow-clip rounded-xl border border-white/10">
                        {post.mainImage ? (
                          <Image
                            src={urlFor(post.mainImage).width(800).height(450).url()}
                            alt={post.title}
                            width={800}
                            height={450}
                            className="h-full w-full object-cover transition-all duration-500 group-hover:scale-110 group-hover:opacity-80"
                          />
                        ) : (
                          <div className="h-full w-full bg-white/5 flex items-center justify-center text-white/20 text-sm">
                            No image
                          </div>
                        )}
                      </div>
                    </Link>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>
      ) : (
        <div className="text-center py-20">
          <p className="text-white/30 text-xl font-medium">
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
