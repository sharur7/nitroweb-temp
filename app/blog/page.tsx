import { Metadata } from 'next';
import { client } from '@/sanity/lib/client';
import { postsQuery, allTagsQuery } from '@/sanity/queries';
import { BlogListing } from './components/BlogListing';
import BlogPageShell from './components/BlogPageShell';

export const metadata: Metadata = {
    title: 'Blog - NitroStack | Latest Articles, Tutorials & Updates',
    description:
        'Latest articles, tutorials, and updates from the NitroStack team. Insights & updates on MCP and AI-native development.',
    openGraph: {
        title: 'NitroStack Blog',
        description:
            'Latest articles, tutorials, and updates from the NitroStack team.',
        type: 'website',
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
            <main className="pt-32 pb-20">
                {/* Hero Header */}
                <div className="container mx-auto px-4 text-center mb-16">
                    <span className="inline-block bg-white/5 text-white/70 border border-white/10 px-4 py-1.5 rounded-full text-sm font-medium font-poppins mb-6">
                        NitroStack Blog
                    </span>
                    <h1
                        className="text-5xl md:text-7xl font-bold max-w-4xl mx-auto leading-[1.1] mb-6 font-poppins"
                        style={{
                            background: 'linear-gradient(to bottom, #ffffff, #ffffff, rgba(255, 255, 255, 0.6))',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text',
                            letterSpacing: '-0.04em',
                        }}
                    >
                        Insights & Updates
                    </h1>
                    <p className="text-lg text-white/50 max-w-2xl mx-auto">
                        Tutorials, product updates, and deep dives into the future of AI-native development
                        with Model Context Protocol.
                    </p>
                </div>

                {/* Search + Filters + Results */}
                <div className="container mx-auto px-4 max-w-4xl">
                    <BlogListing posts={posts ?? []} allTags={allTags ?? []} />
                </div>
            </main>
        </BlogPageShell>
    );
}
