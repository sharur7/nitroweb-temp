'use client';

import React, { useState, useMemo, useEffect, useRef } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ContactModal from '@/components/ContactModal';
import { Blog8 } from '@/components/ui/blog8';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Search, X } from 'lucide-react';
import { track } from '@/lib/posthog';

/* ─── ALL BLOG POSTS DATA ─── */
const allPosts = [
    {
        id: "post-introducing-nitrostack",
        title: "Introducing NitroStack: The Complete Platform for Production-Ready MCP Servers",
        summary:
            "Today we're publicly launching NitroStack — an end-to-end platform purpose-built for the Model Context Protocol. Build, test, deploy, and ship MCP servers with a unified developer experience.",
        label: "Announcement",
        author: "NitroStack Team",
        published: "7 Mar 2026",
        url: "/blog/introducing-nitrostack",
        image: "https://images.unsplash.com/photo-1639322537228-f710d846310a?q=80&w=2232&auto=format&fit=crop",
        tags: ["Announcement", "Product"],
    },
    {
        id: "post-1",
        title: "Getting Started with NitroStack SDK: Your First MCP Server",
        summary:
            "A step-by-step guide to scaffolding, building, and deploying your first MCP server using the NitroStack CLI and TypeScript decorators.",
        label: "Tutorial",
        author: "Sarah Chen",
        published: "15 Feb 2024",
        url: "https://docs.nitrostack.ai",
        image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?q=80&w=2069&auto=format&fit=crop",
        tags: ["Tutorial", "SDK"],
    },
    {
        id: "post-2",
        title: "Scaling MCP Infrastructure with NitroCloud Edge Runtime",
        summary:
            "Discover how NitroCloud's global edge deployment enables sub-10ms latency for AI agent tool calls and handles thousands of concurrent requests.",
        label: "Cloud",
        author: "Alex Rivera",
        published: "22 Feb 2024",
        url: "https://docs.nitrostack.ai",
        image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop",
        tags: ["Cloud", "Infrastructure"],
    },
    {
        id: "post-3",
        title: "The Future of AI-Native Development with MCP",
        summary:
            "Why Model Context Protocol is becoming the standard for AI agent communication and how NitroStack is building the foundational layers.",
        label: "Vision",
        author: "David Chen",
        published: "1 Mar 2024",
        url: "https://docs.nitrostack.ai",
        image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=2070&auto=format&fit=crop",
        tags: ["Vision", "AI"],
    },
    {
        id: "post-4",
        title: "NitroStudio: A New Era for Visual MCP Debugging",
        summary:
            "How our visual IDE helps developers debug MCP servers without writing a single line of test code. Explore the Operations Canvas and real-time logs.",
        label: "Product",
        author: "Maya Patel",
        published: "10 Mar 2024",
        url: "https://docs.nitrostack.ai",
        image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop",
        tags: ["Product", "Studio"],
    },
    {
        id: "post-5",
        title: "Enterprise Authentication for MCP: OAuth 2.1 and Beyond",
        summary:
            "Implementing production-grade authentication for your MCP servers with NitroStack's built-in JWT, OAuth 2.1 with PKCE, and API Key modules.",
        label: "Security",
        author: "Emma Thompson",
        published: "18 Mar 2024",
        url: "https://docs.nitrostack.ai",
        image: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?q=80&w=2128&auto=format&fit=crop",
        tags: ["Security", "SDK"],
    },
    {
        id: "post-6",
        title: "Building White-Label Chat Interfaces with NitroChat",
        summary:
            "A deep dive into customizing NitroChat for your brand: themes, multi-provider LLM support, and embedding the widget into your existing product.",
        label: "Product",
        author: "Sarah Chen",
        published: "25 Mar 2024",
        url: "https://docs.nitrostack.ai",
        image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=2070&auto=format&fit=crop",
        tags: ["Product", "Chat"],
    },
];

/* ─── EXTRACT ALL UNIQUE TAGS ─── */
const allTags = Array.from(new Set(allPosts.flatMap(p => p.tags || [])));

export default function BlogPage() {
    const [isContactOpen, setIsContactOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [activeFilter, setActiveFilter] = useState<string | null>(null);

    const previousFilterRef = useRef<string | null>(null);
    const emptyStateFiredRef = useRef(false);

    const filteredPosts = useMemo(() => {
        let posts = allPosts;

        if (activeFilter) {
            posts = posts.filter(p => p.tags?.includes(activeFilter));
        }

        if (searchQuery.trim()) {
            const q = searchQuery.toLowerCase();
            posts = posts.filter(p =>
                p.title.toLowerCase().includes(q) ||
                p.summary.toLowerCase().includes(q) ||
                p.author.toLowerCase().includes(q) ||
                p.tags?.some(t => t.toLowerCase().includes(q))
            );
        }

        return posts;
    }, [searchQuery, activeFilter]);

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
                    total_posts_available: allPosts.length,
                });
                emptyStateFiredRef.current = true;
            }
        } else {
            emptyStateFiredRef.current = false;
        }
    }, [filteredPosts.length, searchQuery, activeFilter]);

    const handleTagClick = (clickedTag: string | null) => {
        const previousTag = activeFilter;
        const newFilter = clickedTag === null ? null : (activeFilter === clickedTag ? null : clickedTag);

        let posts = allPosts;
        if (newFilter) {
            posts = posts.filter(p => p.tags?.includes(newFilter));
        }
        if (searchQuery.trim()) {
            const q = searchQuery.toLowerCase();
            posts = posts.filter(p =>
                p.title.toLowerCase().includes(q) ||
                p.summary.toLowerCase().includes(q) ||
                p.author.toLowerCase().includes(q) ||
                p.tags?.some(t => t.toLowerCase().includes(q))
            );
        }

        track('blog_tag_filter_clicked', {
            tag: clickedTag || 'all',
            results_count: posts.length,
            previous_tag: previousTag || null,
        });

        previousFilterRef.current = activeFilter;
        setActiveFilter(newFilter);
    };

    return (
        <div className="bg-black text-white selection:bg-signal-blue selection:text-white min-h-screen">
            <Navbar onContactClick={() => setIsContactOpen(true)} />

            <main className="pt-32 pb-20">
                {/* ─── HERO HEADER ─── */}
                <div className="container mx-auto px-4 text-center mb-16">
                    <Badge variant="outline" className="bg-white/5 text-white/70 border-white/10 px-4 py-1.5 rounded-full text-sm font-medium font-poppins mb-6">
                        NitroStack Blog
                    </Badge>
                    <h1
                        className="text-5xl md:text-7xl font-bold max-w-4xl mx-auto leading-[1.1] mb-6 font-poppins"
                        style={{
                            background: "linear-gradient(to bottom, #ffffff, #ffffff, rgba(255, 255, 255, 0.6))",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                            backgroundClip: "text",
                            letterSpacing: "-0.04em"
                        }}
                    >
                        Insights & Updates
                    </h1>
                    <p className="text-lg text-white/50 max-w-2xl mx-auto">
                        Tutorials, product updates, and deep dives into the future of AI-native development with Model Context Protocol.
                    </p>
                </div>

                {/* ─── SEARCH + FILTERS ─── */}
                <div className="container mx-auto px-4 max-w-4xl mb-16">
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
                                onClick={() => setSearchQuery('')}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white transition-colors"
                            >
                                <X size={20} />
                            </button>
                        )}
                    </div>

                    {/* Filter Tags */}
                    <div className="flex flex-wrap items-center gap-3">
                        <button
                            onClick={() => handleTagClick(null)}
                            className={`px-4 py-2 rounded-full text-sm font-bold transition-all border ${activeFilter === null
                                    ? 'bg-white text-black border-white'
                                    : 'bg-white/5 text-white/60 border-white/10 hover:bg-white/10 hover:text-white'
                                }`}
                        >
                            All Posts
                        </button>
                        {allTags.map((tag) => (
                            <button
                                key={tag}
                                onClick={() => handleTagClick(tag)}
                                className={`px-4 py-2 rounded-full text-sm font-bold transition-all border ${activeFilter === tag
                                        ? 'bg-white text-black border-white'
                                        : 'bg-white/5 text-white/60 border-white/10 hover:bg-white/10 hover:text-white'
                                    }`}
                            >
                                {tag}
                            </button>
                        ))}
                    </div>
                </div>

                {/* ─── RESULTS ─── */}
                {filteredPosts.length > 0 ? (
                    <Blog8
                        heading=""
                        description=""
                        posts={filteredPosts}
                    />
                ) : (
                    <div className="text-center py-20">
                        <p className="text-white/30 text-xl font-medium">No articles found matching your search.</p>
                        <button
                            onClick={() => { setSearchQuery(''); setActiveFilter(null); }}
                            className="mt-4 text-signal-blue hover:underline font-bold"
                        >
                            Clear filters
                        </button>
                    </div>
                )}
            </main>

            <Footer />
            <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
            <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-50 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
        </div>
    );
}
