import { Metadata } from 'next';
import { client } from '@/sanity/lib/client';
import { postsQuery, allTagsQuery } from '@/sanity/queries';
import { BlogListing } from './components/BlogListing';
import BlogPageShell from './components/BlogPageShell';

const blogStructuredData = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'NitroStack Blog',
    description: 'Tutorials, product updates, and deep dives into the future of AI-native development with Model Context Protocol.',
    url: 'https://nitrostack.ai/blog',
    publisher: {
        '@type': 'Organization',
        name: 'NitroStack',
        url: 'https://nitrostack.ai',
        logo: { '@type': 'ImageObject', url: 'https://nitrostack.ai/logo.png' },
    },
};

export const metadata: Metadata = {
    title: 'NitroStack Blog — MCP Tutorials, AI Development Updates & Insights',
    description:
        'Tutorials, product updates, and deep dives into the future of AI-native development with Model Context Protocol. Learn to build, test, and deploy MCP servers and agentic AI applications.',
    keywords: [
        'MCP tutorials',
        'Model Context Protocol blog',
        'MCP server guide',
        'agentic AI blog',
        'NitroStack blog',
        'AI development articles',
        'MCP SDK tutorial',
        'build MCP server tutorial',
        'MCP app development',
        'AI engineering blog',
    ],
    alternates: {
        canonical: 'https://nitrostack.ai/blog',
    },
    openGraph: {
        title: 'NitroStack Blog — MCP Tutorials & AI Development Insights',
        description:
            'Tutorials, product updates, and deep dives into AI-native development with Model Context Protocol.',
        type: 'website',
        url: 'https://nitrostack.ai/blog',
        images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'NitroStack Blog' }],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'NitroStack Blog — MCP Tutorials & AI Insights',
        description: 'Learn to build, test, and deploy MCP servers. Tutorials, updates, and deep dives from the NitroStack team.',
        site: '@nitrostack',
    },
};

export const revalidate = 60;

export default async function BlogPage() {
    const [posts, allTags] = await Promise.all([
        client.fetch(postsQuery),
        client.fetch(allTagsQuery),
    ]);

    return (
        <BlogPageShell>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(blogStructuredData) }}
            />
            <main className="pt-32 pb-20">
                {/* Hero Header */}
                <div className="container mx-auto px-4 text-center mb-16">
                    <span className="inline-block bg-muted/70 text-foreground/70 border border-border px-4 py-1.5 rounded-full text-sm font-medium font-poppins mb-6">
                        NitroStack Blog
                    </span>
                    <h1 className="text-5xl md:text-7xl font-bold max-w-4xl mx-auto leading-[1.1] mb-6 font-poppins tracking-[-0.04em] text-hero-gradient">
                        Insights & Updates
                    </h1>
                    <p className="text-lg text-foreground/50 max-w-2xl mx-auto">
                        Tutorials, product updates, and deep dives into the future of AI-native development
                        with Model Context Protocol.
                    </p>
                </div>

                {/* Search + Filters + Results */}
                <div className="container mx-auto px-4 max-w-7xl">
                    <BlogListing posts={posts ?? []} allTags={allTags ?? []} />
                </div>
            </main>
        </BlogPageShell>
    );
}
