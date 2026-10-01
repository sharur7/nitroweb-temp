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
import { CodeBlock } from '@/components/CodeBlock';
import { TableBlock } from '@/components/TableBlock';
import { Callout } from '@/components/Callout';
import { YouTubeEmbed } from '@/components/YouTubeEmbed';
import { MarkdownBlock } from '@/components/MarkdownBlock';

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
    slug: post.slug?.current || '',
    tagIds,
    categoryIds,
  });
}

export async function generateStaticParams() {
  const slugs = await client.fetch(postSlugsQuery);
  return (slugs ?? [])
    .filter((post: any) => post?.slug?.current)
    .map((post: any) => ({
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

function extractPlainText(children: any): string {
  if (typeof children === 'string') return children;
  if (typeof children === 'number') return String(children);
  if (Array.isArray(children)) {
    return children.map(extractPlainText).join('');
  }
  if (children?.props?.children) {
    return extractPlainText(children.props.children);
  }
  return '';
}

function hasMarkdownSyntax(text: string): boolean {
  if (!text || text.length < 5) return false;
  return (
    text.startsWith('---') ||
    /(?:^|\n)#{1,6}\s+/.test(text) ||
    /(?:^|\n)\|.+\|/.test(text) ||
    /(?:^|\n)[-*+]\s+/.test(text) ||
    text.includes('```') ||
    /\[.+\]\(https?:\/\/.+\)/.test(text)
  );
}

const portableTextComponents = {
  types: {
    image: ({ value }: any) => {
      if (!value?.asset) return null;
      return (
        <figure className="my-8 max-w-full">
          <Image
            src={urlFor(value).width(800).url()}
            alt={value.alt || 'Blog image'}
            width={800}
            height={600}
            sizes="(max-width: 896px) calc(100vw - 2rem), 896px"
            className="h-auto w-full max-w-full rounded-xl border border-border"
          />
          {value.caption && (
            <figcaption className="text-center text-sm text-foreground/40 mt-3">
              {value.caption}
            </figcaption>
          )}
        </figure>
      );
    },
    code: ({ value }: any) => (
      <CodeBlock
        code={value?.code || ''}
        language={value?.language}
        filename={value?.filename}
      />
    ),
    table: ({ value }: any) => <TableBlock value={value} />,
    markdown: ({ value }: any) => <MarkdownBlock value={value} />,
    markdownBlock: ({ value }: any) => <MarkdownBlock value={value} />,
    callout: ({ value }: any) => (
      <Callout
        type={value?.type}
        title={value?.title}
        content={value?.content}
      />
    ),
    youtube: ({ value }: any) => (
      <YouTubeEmbed
        url={value?.url}
        caption={value?.caption}
      />
    ),
  },
  block: {
    h1: ({ children }: any) => (
      <h1 className="text-3xl font-bold mt-12 mb-4 text-foreground font-poppins">{children}</h1>
    ),
    h2: ({ children }: any) => (
      <h2 className="text-2xl font-semibold mt-10 mb-4 text-foreground font-poppins">{children}</h2>
    ),
    h3: ({ children }: any) => (
      <h3 className="text-xl font-semibold mt-8 mb-3 text-foreground/90 font-poppins">{children}</h3>
    ),
    h4: ({ children }: any) => (
      <h4 className="text-lg font-medium mt-6 mb-2 text-foreground/80">{children}</h4>
    ),
    normal: ({ children }: any) => {
      const plainText = extractPlainText(children);
      if (hasMarkdownSyntax(plainText)) {
        return <MarkdownBlock content={plainText} />;
      }
      return (
        <p className="mb-5 break-words text-foreground/60 leading-relaxed">{children}</p>
      );
    },
    blockquote: ({ children }: any) => (
      <blockquote className="border-l-4 border-signal-blue pl-5 my-6 italic text-foreground/50">
        {children}
      </blockquote>
    ),
  },
  marks: {
    link: ({ children, value }: any) => (
      <a
        href={value.href}
        className="break-words text-signal-blue underline underline-offset-2 transition-colors hover:text-sky-blue"
        target={value.href.startsWith('http') ? '_blank' : undefined}
        rel={value.href.startsWith('http') ? 'noopener noreferrer' : undefined}
      >
        {children}
      </a>
    ),
    code: ({ children }: any) => (
      <code className="break-all rounded bg-muted/90 px-1.5 py-0.5 font-mono text-sm text-foreground/80 sm:break-normal">
        {children}
      </code>
    ),
    underline: ({ children }: any) => (
      <u className="underline underline-offset-2">{children}</u>
    ),
    'strike-through': ({ children }: any) => (
      <s className="text-foreground/40 line-through">{children}</s>
    ),
    strikeThrough: ({ children }: any) => (
      <s className="text-foreground/40 line-through">{children}</s>
    ),
  },
  list: {
    bullet: ({ children }: any) => (
      <ul className="list-disc list-inside mb-5 space-y-2 text-foreground/60">{children}</ul>
    ),
    number: ({ children }: any) => (
      <ol className="list-decimal list-inside mb-5 space-y-2 text-foreground/60">{children}</ol>
    ),
  },
};

function RelatedPostCard({ post }: { post: any }) {
  return (
    <Link
      href={post.slug?.current ? `/blog/${post.slug.current}` : '#'}
      className="group flex gap-3 p-3 rounded-xl hover:bg-muted/70 transition-colors"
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
        <h3 className="font-medium text-sm mb-1 text-foreground group-hover:text-signal-blue transition-colors line-clamp-2">
          {post.title}
        </h3>
        {post.publishedAt && (
          <time className="text-xs text-foreground/40">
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
      <section className="relative min-w-0 border-b border-border pt-28 pb-12">
        <div className="mx-auto w-full min-w-0 max-w-4xl px-4 sm:px-6">
          <nav className="mb-8 flex flex-wrap items-center gap-2 text-sm text-foreground/40">
            <Link href="/" className="hover:text-foreground transition-colors">
              Home
            </Link>
            <ChevronRight className="h-4 w-4 shrink-0" />
            <Link href="/blog" className="hover:text-foreground transition-colors">
              Blog
            </Link>
            <ChevronRight className="h-4 w-4 shrink-0" />
            <span className="max-w-[min(100%,220px)] truncate text-foreground/60">{post.title}</span>
          </nav>

          <header className="text-center">
            {post.categories?.length > 0 && (
              <div className="mb-4 flex flex-wrap items-center justify-center gap-2">
                {post.categories.map((category: any) => (
                  <span
                    key={category.slug.current}
                    className="rounded-full bg-signal-blue/20 px-3 py-1 text-xs font-semibold text-signal-blue"
                  >
                    {category.title}
                  </span>
                ))}
              </div>
            )}

            <h1 className="mb-6 break-words font-poppins text-3xl font-bold leading-tight tracking-[-0.04em] text-foreground md:text-4xl lg:text-5xl">
              {post.title}
            </h1>

            {post.excerpt && (
              <p className="mx-auto mb-8 max-w-2xl text-lg leading-relaxed text-foreground/50">
                {post.excerpt}
              </p>
            )}

            {post.author ? (
              <div className="flex flex-wrap items-center justify-center gap-3 text-sm text-foreground/40">
                {post.author.image && (
                  <Image
                    src={urlFor(post.author.image).width(48).height(48).url()}
                    alt={post.author.name}
                    width={40}
                    height={40}
                    className="rounded-full ring-2 ring-border"
                  />
                )}
                <div className="text-left">
                  <span className="font-medium text-foreground/70">{post.author.name}</span>
                  {post.publishedAt && (
                    <div className="flex items-center gap-1.5 text-xs text-foreground/40">
                      <Clock className="h-3 w-3" />
                      <time dateTime={post.publishedAt}>
                        {format(new Date(post.publishedAt), 'MMMM d, yyyy')}
                      </time>
                    </div>
                  )}
                </div>
              </div>
            ) : post.publishedAt ? (
              <div className="flex items-center justify-center gap-1.5 text-sm text-foreground/40">
                <Clock className="h-3.5 w-3.5" />
                <time dateTime={post.publishedAt}>
                  {format(new Date(post.publishedAt), 'MMMM d, yyyy')}
                </time>
              </div>
            ) : null}
          </header>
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
      <article className="mx-auto w-full min-w-0 max-w-4xl px-4 py-12 sm:px-6">
        {post.mainImage && (
          <div className="relative mb-10 aspect-[1200/630] w-full overflow-hidden rounded-xl border border-border">
            <Image
              src={urlFor(post.mainImage).width(1200).auto('format').url()}
              alt={post.mainImage.alt || post.title}
              fill
              className="object-cover"
              priority
            />
          </div>
        )}

        <div className="max-w-none min-w-0 text-left break-words [&_ul]:break-words [&_ol]:break-words">
          <PortableText value={post.body} components={portableTextComponents} />
        </div>

        {post.tags && post.tags.length > 0 && (
          <div className="mt-12 border-t border-border pt-8">
            <div className="mb-4 flex items-center justify-center gap-2 sm:justify-start">
              <Tag className="h-4 w-4 text-signal-blue" />
              <h3 className="font-poppins font-semibold text-foreground">Tags</h3>
            </div>
            <div className="flex flex-wrap justify-center gap-2 sm:justify-start">
              {post.tags.map((tag: any) => (
                <Link
                  key={tag._id || tag.title}
                  href={`/blog?tag=${tag.slug?.current || tag.title}`}
                  className="rounded-lg border border-border bg-muted/70 px-3 py-1.5 text-sm text-foreground/60 transition-all duration-200 hover:border-signal-blue hover:text-signal-blue"
                >
                  #{tag.title || tag}
                </Link>
              ))}
            </div>
          </div>
        )}

        {post.author && (
          <div className="mt-12 border-t border-border pt-8">
            <div className="rounded-2xl border border-border bg-muted/40 p-6 dark:bg-muted/20">
              <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
                {post.author.image && (
                  <Image
                    src={urlFor(post.author.image).width(80).height(80).url()}
                    alt={post.author.name}
                    width={64}
                    height={64}
                    className="shrink-0 rounded-full ring-2 ring-border"
                  />
                )}
                <div className="min-w-0 flex-1">
                  <h3 className="mb-1 font-poppins text-lg font-semibold text-foreground">{post.author.name}</h3>
                  <p className="mb-3 text-sm text-foreground/40">Author</p>
                  {post.author.bio && (
                    <div className="text-sm leading-relaxed text-foreground/50">
                      <PortableText value={post.author.bio} />
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {relatedPosts && relatedPosts.length > 0 && (
          <div className="mt-12 border-t border-border pt-8">
            <h2 className="mb-4 flex items-center justify-center gap-2 font-poppins text-lg font-semibold text-foreground sm:justify-start">
              <ArrowRight className="h-4 w-4 text-signal-blue" />
              Related articles
            </h2>
            <div className="space-y-1 rounded-2xl border border-border bg-muted/30 p-2 dark:bg-muted/15">
              {relatedPosts.map((relatedPost: any) => (
                <RelatedPostCard key={relatedPost._id} post={relatedPost} />
              ))}
            </div>
          </div>
        )}

        {allTags && allTags.length > 0 && (
          <div className="mt-10 border-t border-border pt-8">
            <h2 className="mb-4 flex items-center justify-center gap-2 font-poppins text-lg font-semibold text-foreground sm:justify-start">
              <Tag className="h-4 w-4 text-signal-blue" />
              Popular tags
            </h2>
            <div className="flex flex-wrap justify-center gap-2 sm:justify-start">
              {allTags.slice(0, 12).map((tag: any) => {
                const isSelected = post.tags?.some((postTag: any) => postTag._id === tag._id);
                return (
                  <Link
                    key={tag._id}
                    href={`/blog?tag=${tag.slug?.current || tag.title}`}
                    className={`rounded-lg px-3 py-1.5 text-xs transition-all duration-200 ${
                      isSelected
                        ? 'border border-signal-blue bg-signal-blue/15 text-signal-blue'
                        : 'border border-border bg-muted/70 text-foreground/50 hover:border-signal-blue hover:text-signal-blue'
                    }`}
                  >
                    #{tag.title}
                  </Link>
                );
              })}
            </div>
          </div>
        )}

        {post.categories && post.categories.length > 0 && (
          <div className="mt-10 border-t border-border pt-8">
            <h2 className="mb-4 text-center font-poppins text-lg font-semibold text-foreground sm:text-left">Categories</h2>
            <div className="flex flex-wrap justify-center gap-2 sm:justify-start">
              {post.categories.map((category: any) => (
                <span
                  key={category.slug.current}
                  className="rounded-lg border border-border bg-muted/70 px-4 py-2.5 text-sm font-medium text-foreground/60"
                >
                  {category.title}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="mt-12 border-t border-border pt-8 text-center sm:text-left">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-medium text-signal-blue transition-all hover:gap-3"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to all posts
          </Link>
        </div>
      </article>
    </BlogPageShell>
  );
}
