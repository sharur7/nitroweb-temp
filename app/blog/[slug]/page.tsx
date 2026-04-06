import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { client } from '@/sanity/lib/client';
import { urlFor } from '@/sanity/lib/client';
import { postQuery, postSlugsQuery, relatedPostsQuery, allTagsQuery } from '@/sanity/queries';
import { format } from 'date-fns';
import { PortableText } from '@portabletext/react';
import { Tag, Clock, ArrowRight, ArrowLeft, ChevronRight } from 'lucide-react';
import BlogPageShell from '../components/BlogPageShell';

export const revalidate = 60;

type Props = {
  params: Promise<{ slug: string }>;
};

async function getPost(slug: string) {
  return await client.fetch(postQuery, { slug });
}

async function getRelatedPosts(post: any) {
  if (!post) return [];
  const tagIds = post.tags?.map((tag: any) => tag._id) || [];
  const categoryIds = post.categories?.map((cat: any) => cat._id) || [];

  if (tagIds.length === 0 && categoryIds.length === 0) {
    return [];
  }

  return await client.fetch(relatedPostsQuery, {
    slug: post.slug.current,
    tagIds,
    categoryIds,
  });
}

export async function generateStaticParams() {
  const slugs = await client.fetch(postSlugsQuery);
  return slugs.map((post: any) => ({
    slug: post.slug.current,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) {
    return { title: 'Post Not Found - NitroStack Blog' };
  }

  const metaTitle = post.seo?.metaTitle || post.title;
  const metaDescription = post.seo?.metaDescription || post.excerpt;
  const ogImage = post.seo?.ogImage || post.mainImage;

  return {
    title: `${metaTitle} - NitroStack Blog`,
    description: metaDescription,
    keywords: post.seo?.keywords || post.tags?.map((t: any) => t.title) || [],
    alternates: {
      canonical: `https://nitrostack.ai/blog/${slug}`,
    },
    openGraph: {
      title: metaTitle,
      description: metaDescription,
      type: 'article',
      publishedTime: post.publishedAt,
      authors: post.author?.name ? [post.author.name] : [],
      images: ogImage
        ? [
            {
              url: urlFor(ogImage).width(1200).height(630).url(),
              width: 1200,
              height: 630,
              alt: post.title,
            },
          ]
        : [],
    },
    twitter: {
      card: 'summary_large_image',
      title: metaTitle,
      description: metaDescription,
      images: ogImage ? [urlFor(ogImage).width(1200).height(630).url()] : [],
    },
  };
}

const portableTextComponents = {
  types: {
    image: ({ value }: any) => {
      if (!value?.asset) return null;
      return (
        <figure className="my-8">
          <Image
            src={urlFor(value).width(800).url()}
            alt={value.alt || 'Blog image'}
            width={800}
            height={600}
            className="rounded-xl border border-white/10"
          />
          {value.caption && (
            <figcaption className="text-center text-sm text-white/40 mt-3">
              {value.caption}
            </figcaption>
          )}
        </figure>
      );
    },
    code: ({ value }: any) => (
      <pre className="bg-white/5 p-5 rounded-xl overflow-x-auto my-6 border border-white/10">
        <code className="text-sm text-white/80 font-mono">{value.code}</code>
      </pre>
    ),
  },
  block: {
    h1: ({ children }: any) => (
      <h1 className="text-3xl font-bold mt-12 mb-4 text-white font-poppins">{children}</h1>
    ),
    h2: ({ children }: any) => (
      <h2 className="text-2xl font-semibold mt-10 mb-4 text-white font-poppins">{children}</h2>
    ),
    h3: ({ children }: any) => (
      <h3 className="text-xl font-semibold mt-8 mb-3 text-white/90 font-poppins">{children}</h3>
    ),
    h4: ({ children }: any) => (
      <h4 className="text-lg font-medium mt-6 mb-2 text-white/80">{children}</h4>
    ),
    normal: ({ children }: any) => (
      <p className="mb-5 text-white/60 leading-relaxed">{children}</p>
    ),
    blockquote: ({ children }: any) => (
      <blockquote className="border-l-4 border-signal-blue pl-5 my-6 italic text-white/50">
        {children}
      </blockquote>
    ),
  },
  marks: {
    link: ({ children, value }: any) => (
      <a
        href={value.href}
        className="text-signal-blue underline underline-offset-2 hover:text-sky-blue transition-colors"
        target={value.href.startsWith('http') ? '_blank' : undefined}
        rel={value.href.startsWith('http') ? 'noopener noreferrer' : undefined}
      >
        {children}
      </a>
    ),
    code: ({ children }: any) => (
      <code className="bg-white/10 px-1.5 py-0.5 rounded text-sm font-mono text-white/80">
        {children}
      </code>
    ),
  },
  list: {
    bullet: ({ children }: any) => (
      <ul className="list-disc list-inside mb-5 space-y-2 text-white/60">{children}</ul>
    ),
    number: ({ children }: any) => (
      <ol className="list-decimal list-inside mb-5 space-y-2 text-white/60">{children}</ol>
    ),
  },
};

function RelatedPostCard({ post }: { post: any }) {
  return (
    <Link
      href={`/blog/${post.slug.current}`}
      className="group flex gap-3 p-3 rounded-xl hover:bg-white/5 transition-colors"
    >
      {post.mainImage && (
        <div className="relative w-16 h-16 flex-shrink-0 rounded-lg overflow-hidden">
          <Image
            src={urlFor(post.mainImage).width(128).height(128).url()}
            alt={post.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      )}
      <div className="flex-1 min-w-0">
        <h3 className="font-medium text-sm mb-1 text-white group-hover:text-signal-blue transition-colors line-clamp-2">
          {post.title}
        </h3>
        {post.publishedAt && (
          <time className="text-xs text-white/40">
            {format(new Date(post.publishedAt), 'MMM d, yyyy')}
          </time>
        )}
      </div>
    </Link>
  );
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = await getRelatedPosts(post);
  const allTags = await client.fetch(allTagsQuery);
  const metaDescription = post.seo?.metaDescription || post.excerpt;
  const ogImage = post.seo?.ogImage || post.mainImage;

  return (
    <BlogPageShell>
      {/* Hero Section */}
      <section className="relative pt-28 pb-12 border-b border-white/[0.06]">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-white/40 mb-8">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-4 h-4" />
            <Link href="/blog" className="hover:text-white transition-colors">
              Blog
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-white/60 truncate max-w-[200px]">{post.title}</span>
          </nav>

          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <header className="mb-8">
                {post.categories?.length > 0 && (
                  <div className="flex items-center gap-2 mb-4 flex-wrap">
                    {post.categories.map((category: any) => (
                      <span
                        key={category.slug.current}
                        className="text-xs font-semibold px-3 py-1 rounded-full bg-signal-blue/20 text-signal-blue"
                      >
                        {category.title}
                      </span>
                    ))}
                  </div>
                )}

                <h1
                  className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-white leading-tight font-poppins"
                  style={{ letterSpacing: '-0.04em' }}
                >
                  {post.title}
                </h1>

                {post.excerpt && (
                  <p className="text-lg text-white/50 mb-8 leading-relaxed">
                    {post.excerpt}
                  </p>
                )}

                <div className="flex items-center gap-6 text-sm text-white/40 flex-wrap">
                  {post.author && (
                    <div className="flex items-center gap-3">
                      {post.author.image && (
                        <Image
                          src={urlFor(post.author.image).width(48).height(48).url()}
                          alt={post.author.name}
                          width={40}
                          height={40}
                          className="rounded-full ring-2 ring-white/10"
                        />
                      )}
                      <div>
                        <span className="font-medium text-white/70">{post.author.name}</span>
                        {post.publishedAt && (
                          <div className="flex items-center gap-1.5 text-xs text-white/40">
                            <Clock className="w-3 h-3" />
                            <time dateTime={post.publishedAt}>
                              {format(new Date(post.publishedAt), 'MMMM d, yyyy')}
                            </time>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </header>
            </div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: post.title,
            image: ogImage ? urlFor(ogImage).width(1200).height(630).url() : undefined,
            datePublished: post.publishedAt,
            dateModified: post._updatedAt || post.publishedAt,
            author: post.author?.name ? { '@type': 'Person', name: post.author.name } : undefined,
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
              { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://nitrostack.ai/blog' },
              { '@type': 'ListItem', position: 3, name: post.title, item: `https://nitrostack.ai/blog/${post.slug.current}` },
            ],
          }),
        }}
      />
      <article className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {post.mainImage && (
              <div className="relative w-full aspect-video mb-10 rounded-xl overflow-hidden border border-white/10">
                <Image
                  src={urlFor(post.mainImage).width(1200).height(675).url()}
                  alt={post.mainImage.alt || post.title}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            )}

            <div className="prose prose-invert max-w-none">
              <PortableText value={post.body} components={portableTextComponents} />
            </div>

            {/* Tags */}
            {post.tags && post.tags.length > 0 && (
              <div className="mt-12 pt-8 border-t border-white/[0.06]">
                <div className="flex items-center gap-2 mb-4">
                  <Tag className="w-4 h-4 text-signal-blue" />
                  <h3 className="font-semibold text-white font-poppins">Tags</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag: any) => (
                    <Link
                      key={tag._id || tag.title}
                      href={`/blog?tag=${tag.slug?.current || tag.title}`}
                      className="px-3 py-1.5 bg-white/5 border border-white/10 text-sm rounded-lg text-white/60 hover:border-signal-blue hover:text-signal-blue transition-all duration-200"
                    >
                      #{tag.title || tag}
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Author Bio */}
            {post.author && (
              <div className="mt-12 pt-8 border-t border-white/[0.06]">
                <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6">
                  <div className="flex items-start gap-4">
                    {post.author.image && (
                      <Image
                        src={urlFor(post.author.image).width(80).height(80).url()}
                        alt={post.author.name}
                        width={64}
                        height={64}
                        className="rounded-full ring-2 ring-white/10"
                      />
                    )}
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold mb-1 text-white font-poppins">
                        {post.author.name}
                      </h3>
                      <p className="text-sm text-white/40 mb-3">Author</p>
                      {post.author.bio && (
                        <div className="text-sm text-white/50 leading-relaxed">
                          <PortableText value={post.author.bio} />
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Back Navigation */}
            <div className="mt-12 pt-8 border-t border-white/[0.06]">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-sm font-medium text-signal-blue hover:gap-3 transition-all"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to all posts
              </Link>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              {/* Related Articles */}
              {relatedPosts && relatedPosts.length > 0 && (
                <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5">
                  <h2 className="text-lg font-semibold mb-4 flex items-center gap-2 text-white font-poppins">
                    <ArrowRight className="w-4 h-4 text-signal-blue" />
                    Related Articles
                  </h2>
                  <div className="space-y-1">
                    {relatedPosts.map((relatedPost: any) => (
                      <RelatedPostCard key={relatedPost._id} post={relatedPost} />
                    ))}
                  </div>
                </div>
              )}

              {/* Popular Tags */}
              {allTags && allTags.length > 0 && (
                <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5">
                  <h2 className="text-lg font-semibold mb-4 flex items-center gap-2 text-white font-poppins">
                    <Tag className="w-4 h-4 text-signal-blue" />
                    Popular Tags
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {allTags.slice(0, 12).map((tag: any) => {
                      const isSelected = post.tags?.some(
                        (postTag: any) => postTag._id === tag._id
                      );
                      return (
                        <Link
                          key={tag._id}
                          href={`/blog?tag=${tag.slug?.current || tag.title}`}
                          className={`px-3 py-1.5 text-xs rounded-lg transition-all duration-200 ${
                            isSelected
                              ? 'bg-signal-blue/15 border border-signal-blue text-signal-blue'
                              : 'bg-white/5 border border-white/10 text-white/50 hover:border-signal-blue hover:text-signal-blue'
                          }`}
                        >
                          #{tag.title}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Categories */}
              {post.categories && post.categories.length > 0 && (
                <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5">
                  <h2 className="text-lg font-semibold mb-4 text-white font-poppins">
                    Categories
                  </h2>
                  <div className="space-y-2">
                    {post.categories.map((category: any) => (
                      <span
                        key={category.slug.current}
                        className="block px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-sm font-medium text-white/60"
                      >
                        {category.title}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </aside>
        </div>
      </article>
    </BlogPageShell>
  );
}
