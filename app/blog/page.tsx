import { Metadata } from 'next';
import { groq } from 'next-sanity';
import { client } from '@/sanity/lib/client';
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

/*
 * Read-only queries used by the blog listing page only.
 * - Posts fall back to the document's creation date when "Published at" is empty,
 *   so every card has a date and the newest post is always first.
 * - Categories come straight from the Sanity "category" documents, so a category
 *   created in the Studio shows up as a tab on the next revalidation (60s).
 */
const blogListingPostsQuery = groq`*[_type == "post" && defined(slug.current)] | order(coalesce(publishedAt, _createdAt) desc) {
  _id,
  _createdAt,
  title,
  slug,
  publishedAt,
  excerpt,
  mainImage,
  tags[]->{
    _id,
    title,
    slug
  },
  author->{
    name,
    image,
    slug
  },
  categories[]->{
    _id,
    title,
    slug
  }
}`;

const blogListingCategoriesQuery = groq`*[_type == "category" && defined(title)] | order(title asc) {
  _id,
  title,
  slug,
  description
}`;

export default async function BlogPage() {
    const [posts, categories] = await Promise.all([
        client.fetch(blogListingPostsQuery),
        client.fetch(blogListingCategoriesQuery),
    ]);

    return (
        <BlogPageShell>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(blogStructuredData) }}
            />
            <main className="relative isolate overflow-hidden pt-36 pb-28 md:pt-44 md:pb-36">
                {/* Decorative backdrop (blog page only): brand glow, faint dot grid, side light */}
                <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
                    <div className="absolute left-1/2 top-[-300px] h-[640px] w-[1200px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(24,124,244,0.14),rgba(92,92,255,0.05)_55%,transparent)] blur-2xl dark:bg-[radial-gradient(closest-side,rgba(24,124,244,0.22),rgba(92,92,255,0.07)_55%,transparent)]" />
                    <div className="absolute inset-x-0 top-0 h-[560px] opacity-60 [background-image:radial-gradient(rgba(127,127,140,0.28)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_60%_55%_at_50%_0%,black,transparent)] dark:opacity-40" />
                    <div className="absolute -left-48 top-[820px] size-[560px] rounded-full bg-signal-blue/[0.07] blur-[130px] dark:bg-signal-blue/[0.12]" />
                    <div className="absolute -right-48 top-[1600px] size-[560px] rounded-full bg-sky-blue/[0.06] blur-[130px] dark:bg-sky-blue/[0.10]" />
                </div>
                <div className="mx-auto w-full max-w-[1160px] px-5 sm:px-8">
                    <BlogListing posts={posts ?? []} categories={categories ?? []} />
                </div>
            </main>
        </BlogPageShell>
    );
}
