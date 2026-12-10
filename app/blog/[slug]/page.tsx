import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { client } from '@/sanity/lib/client';
import { postQuery, postSlugsQuery, relatedPostsQuery } from '@/sanity/queries';
import { urlFor } from '@/sanity/lib/client';
import { format } from 'date-fns';
import { ArrowUpRight, Plus } from 'lucide-react';
import { BlogPostTracker } from './BlogPostTracker';
import { TableOfContents } from './TableOfContents';
import { NewsletterSignup } from './NewsletterSignup';
import { PortableTextContent } from '@/components/PortableTextContent';
import { authorHref } from '@/lib/authors';
import { analyzeBody, mergeFaqs, parseFaqText } from '@/lib/aeo';
import { SITE_URL as CANONICAL_URL } from '@/lib/seo';
import BlogPageShell from '../components/BlogPageShell';
import styles from './article.module.css';
import { plexMono, poppins } from './fonts';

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
    return {
      title: 'Post Not Found - NitroStack Blog',
      robots: { index: false, follow: false },
    };
  }

  // Drop a trailing "| NitroStack (Blog)" from the SEO title; it is appended below
  const metaTitle = String(post.seo?.metaTitle || post.title).replace(/\s*[|–-]\s*NitroStack( Blog)?\s*$/i, '').trim();
  const metaDescription = post.seo?.metaDescription || post.excerpt;
  const ogImage = post.seo?.ogImage || post.mainImage;

  return {
    title: `${metaTitle} - NitroStack Blog`,
    description: metaDescription,
    keywords: post.seo?.keywords || post.tags?.map((t: any) => t.title) || [],
    alternates: { canonical: `${CANONICAL_URL}/blog/${slug}` },
    openGraph: {
      title: metaTitle,
      description: metaDescription,
      type: 'article',
      url: `${CANONICAL_URL}/blog/${slug}`,
      publishedTime: post.publishedAt,
      authors: [
        post.author?.name,
        ...(post.coAuthors?.map((a: any) => a?.name) || []),
      ].filter(Boolean),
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
      images: ogImage
        ? [urlFor(ogImage).width(1200).height(630).url()]
        : [],
    },
  };
}

function AuthorAvatar({ author, size }: { author: { name: string; image?: any }; size: number }) {
  return author.image ? (
    <Image
      src={urlFor(author.image).width(size * 2).height(size * 2).url()}
      alt={author.name}
      width={size}
      height={size}
      className="flex-shrink-0 rounded-full object-cover ring-1 ring-[var(--line-strong)]"
      style={{ width: size, height: size }}
    />
  ) : (
    <span
      className="flex flex-shrink-0 items-center justify-center rounded-full bg-[color-mix(in_srgb,var(--foreground)_10%,transparent)] text-xs font-medium text-[var(--foreground)]"
      style={{ width: size, height: size }}
    >
      {author.name.charAt(0)}
    </span>
  );
}

function RelatedPostCard({ post }: { post: any }) {
  const category = post.categories?.[0];
  return (
    <Link
      href={post.slug?.current ? `/blog/${post.slug.current}` : '/blog'}
      className={`${styles.glass} group flex flex-col rounded-[20px] p-2 transition-colors duration-200 hover:border-[var(--line-hover)]`}
    >
      <div className="relative aspect-[1200/630] w-full overflow-hidden rounded-[14px] bg-[var(--media-bg)] ring-1 ring-[var(--line)]">
        {post.mainImage && (
          <Image
            src={urlFor(post.mainImage).width(720).height(378).auto('format').url()}
            alt={post.mainImage.alt || post.title}
            fill
            sizes="(min-width: 1024px) 380px, 100vw"
            className="object-cover"
          />
        )}
      </div>
      <div className="flex flex-1 flex-col px-3 pb-3 pt-5">
        {category && (
          <span className="mb-2.5 text-[12px] font-medium text-[var(--sky-blue)]">{category.title}</span>
        )}
        <h3 className="mb-5 line-clamp-2 text-[16px] font-medium leading-[1.4] tracking-[-0.01em] text-[var(--foreground)]">
          {post.title}
        </h3>
        <div className="mt-auto flex items-center justify-between border-t border-[var(--line)] pt-4 text-[12.5px] text-[var(--muted)]">
          {post.publishedAt ? <time>{format(new Date(post.publishedAt), 'MMM d, yyyy')}</time> : <span />}
          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[var(--line-strong)] bg-[var(--pill-bg)] transition-colors group-hover:border-[var(--signal-blue)]/50 group-hover:text-[var(--foreground)]">
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </div>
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

  const relatedPosts: any[] = (await getRelatedPosts(post)) || [];

  const authors: Array<{
    name: string;
    image?: any;
    slug?: { current: string };
    bio?: any;
    role: string;
  }> = [];

  if (post.author?.name) {
    authors.push({ ...post.author, role: 'Author' });
  }

  if (Array.isArray(post.coAuthors)) {
    post.coAuthors.forEach((ca: any) => {
      if (ca?.name && !authors.some((a) => a.name === ca.name)) {
        authors.push({ ...ca, role: 'Co-Author' });
      }
    });
  }

  const categories: any[] = (post.categories || []).filter((c: any) => c?.slug?.current);
  const tags: any[] = (post.tags || []).filter((t: any) => t?.title);
  // FAQs shown at the bottom: the FAQ items plus the bulk "FAQs (paste)" field
  const faqs: Array<{ _key?: string; question: string; answer: string }> = mergeFaqs(
    (post.faqs || []).filter((f: any) => f?.question && f?.answer),
    parseFaqText(post.faqText)
  );
  // Question headings and step-by-step sections found in the article body (for JSON-LD)
  const aeo = analyzeBody(post.body || []);
  const schemaFaqs = mergeFaqs(faqs, aeo.questions);
  // TL;DR comes from Sanity; older posts fall back to the excerpt.
  const tldr: string | undefined = post.tldr || post.excerpt || undefined;
  const showSubtitle = Boolean(post.excerpt && post.tldr);

  const pageUrl = `${CANONICAL_URL}/blog/${slug}`;
  const jsonLd: any[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      '@id': `${pageUrl}#article`,
      headline: post.title,
      description: post.seo?.metaDescription || post.excerpt || post.tldr,
      abstract: post.tldr || undefined,
      datePublished: post.publishedAt,
      dateModified: post._updatedAt || post.publishedAt,
      image: post.mainImage ? urlFor(post.mainImage).width(1200).height(630).url() : undefined,
      author: authors.map((a) => {
        const href = authorHref(a);
        return { '@type': 'Person', name: a.name, url: href ? `${CANONICAL_URL}${href}` : undefined };
      }),
      publisher: {
        '@type': 'Organization',
        name: 'NitroStack',
        url: CANONICAL_URL,
        logo: { '@type': 'ImageObject', url: `${CANONICAL_URL}/logo.png` },
      },
      mainEntityOfPage: { '@type': 'WebPage', '@id': pageUrl },
      keywords: tags.map((t) => t.title).join(', ') || undefined,
      articleSection: categories[0]?.title,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: CANONICAL_URL },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: `${CANONICAL_URL}/blog` },
        { '@type': 'ListItem', position: 3, name: post.title, item: pageUrl },
      ],
    },
  ];
  // One FAQPage per page: FAQ items + pasted FAQs + question headings detected in the article
  if (schemaFaqs.length > 0) {
    jsonLd.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      '@id': `${pageUrl}#faq`,
      mainEntity: schemaFaqs.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer },
      })),
    });
  }
  // Step-by-step sections ("### 1. …" headings, or an ordered list under a "How to …" heading)
  aeo.howTos.forEach((h, i) => {
    jsonLd.push({
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      '@id': `${pageUrl}#howto-${i + 1}`,
      name: h.name,
      step: h.steps.map((st, k) => ({ '@type': 'HowToStep', position: k + 1, name: st.name, text: st.text })),
    });
  });

  const labelChips: Array<{ key: string; title: string; href: string }> =
    categories.length > 0
      ? categories.map((c: any) => ({ key: c?.slug?.current ?? c.title, title: c.title, href: '/blog' }))
      : tags.slice(0, 2).map((t: any) => ({
          key: t._id || t.title,
          title: t.title,
          href: `/blog?tag=${t.slug?.current || t.title}`,
        }));

  // Bottom-of-article tags: Sanity tags only (categories are shown at the top). Hidden when there are none.
  const articleTags: Array<{ key: string; title: string; href: string }> = tags.map((t: any) => ({
    key: `t-${t._id || t.title}`,
    title: t.title,
    href: `/blog?tag=${t.slug?.current || t.title}`,
  }));

  return (
    <BlogPageShell>
    <div
      className={`${styles.page} ${plexMono.variable} ${poppins.variable} min-h-screen w-full max-w-full overflow-x-clip bg-[var(--background)]`}
    >
      <BlogPostTracker
        postSlug={slug}
        postTitle={post.title}
        postAuthor={authors.map((a) => a.name).join(', ') || undefined}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />

      {/* ---------- Header: text left, image right ---------- */}
      <header className="mx-auto w-full max-w-[1760px] px-5 sm:px-8 lg:px-12 pt-28 sm:pt-32 lg:pt-32">
        {/* Left: tag, title, subtitle, authors/date. Right: image from the top of the tag to the bottom of the authors/date row */}
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-start lg:gap-14 xl:gap-20">
          <div className="min-w-0">
            {labelChips.length > 0 && (
              <div className="mb-6 flex flex-wrap gap-2">
                {labelChips.map((chip) => (
                  <Link key={chip.key} href={chip.href} className={`${styles.glass} ${styles.chip}`}>
                    {chip.title}
                  </Link>
                ))}
              </div>
            )}

            <h1
              className="text-[clamp(28px,5vw,46px)] font-medium leading-[1.15] tracking-[-0.03em] text-[var(--foreground)] [text-wrap:balance] lg:text-[32px] lg:leading-[1.2] xl:text-[36px]"
              style={{ fontFamily: 'var(--font-space-grotesk)' }}
            >
              {post.title}
            </h1>

            {showSubtitle && (
              <p className="mt-4 max-w-[34rem] text-[16px] leading-[1.7] text-[var(--muted)]">
                {post.excerpt}
              </p>
            )}

            {/* Authors / Published — aligned to the sidebar / article columns below */}
            <div className="mt-14 flex flex-wrap items-start gap-x-20 gap-y-6">
              {authors.length > 0 && (
                <div className="min-w-0">
                  <p className={styles.metaHeading}>{authors.length > 1 ? 'Authors' : 'Author'}</p>
                  <ul className="mt-3 flex min-h-7 flex-wrap items-center gap-x-10 gap-y-3">
                    {authors.map((a, i) => {
                      const href = authorHref(a);
                      const inner = (
                        <>
                          <AuthorAvatar author={a} size={28} />
                          <span
                            className="text-[13.5px] font-medium text-[var(--text-soft)] transition-colors group-hover:text-[var(--foreground)]"
                          >
                            {a.name}
                          </span>
                        </>
                      );
                      return (
                        <li key={i} className="whitespace-nowrap">
                          {href ? (
                            <Link href={href} className="group flex items-center gap-2.5">
                              {inner}
                            </Link>
                          ) : (
                            <span className="flex items-center gap-2.5">{inner}</span>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
              <div>
                <p className={styles.metaHeading}>Published</p>
                <p className="mt-3 flex h-7 items-center whitespace-nowrap text-[13.5px] font-medium text-[var(--text-soft)]">
                  {post.publishedAt && (
                    <time dateTime={post.publishedAt}>{format(new Date(post.publishedAt), 'MMM d, yyyy')}</time>
                  )}
                </p>
              </div>
            </div>
          </div>

          {post.mainImage && (
            <div className={`${styles.glass} ${styles.heroCard} rounded-[22px] p-2`}>
              <div aria-hidden className={styles.heroLine} />
              <div aria-hidden className={styles.heroGlow} />
              <div className="relative aspect-[1200/630] w-full overflow-hidden rounded-[14px] bg-[var(--media-bg)] ring-1 ring-[var(--line)]">
              <Image
                src={urlFor(post.mainImage).width(1400).auto('format').url()}
                alt={post.mainImage.alt || post.title}
                fill
                sizes="(min-width: 1024px) 55vw, 100vw"
                className={`${styles.heroImg} object-cover`}
                priority
              />
              </div>
            </div>
          )}
        </div>
      </header>

      {/* ---------- Body: TOC + newsletter left, article right ---------- */}
      <div className="mx-auto w-full max-w-[1760px] px-5 sm:px-8 lg:px-12 pb-20 pt-14 lg:pb-24 lg:pt-20">
        <div className="grid gap-10 lg:grid-cols-[clamp(220px,18vw,280px)_minmax(0,1fr)] lg:gap-14 xl:gap-16">
          {/* Sidebar */}
          <aside className="hidden lg:block">
            <div className="sticky top-28 flex max-h-[calc(100vh-8.5rem)] flex-col gap-14">
              <TableOfContents containerId="article-body" />
              <NewsletterSignup source={`blog:${slug}`} />
            </div>
          </aside>

          {/* Article */}
          <article className="min-w-0 max-w-[calc(740px+(100%-740px)*0.5)]">
            <TableOfContents containerId="article-body" variant="mobile" />

            {tldr && (
              <section aria-label="TL;DR" className="mb-12">
                <div className={`${styles.glass} rounded-[20px] p-6 sm:p-8`}>
                  <span className={`${styles.tab} mb-4`}>TL;DR</span>
                  <div className="flex gap-4">
                  <p className="text-[15.5px] leading-[1.8] text-[var(--text-strong)] sm:text-[16px]">{tldr}</p>
                  </div>
                </div>
              </section>
            )}

            <div id="article-body" className={styles.body}>
              <PortableTextContent value={post.body} />
            </div>

            {/* Tags */}
            {articleTags.length > 0 && (
              <div className="mt-16 border-t border-[var(--border)] pt-8">
                <p className={`${styles.label} mb-4`}>Tags</p>
                <div className="flex flex-wrap gap-2">
                  {articleTags.map((t) => (
                    <Link key={t.key} href={t.href} className={styles.pill}>
                      {t.title}
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* FAQ */}
            {faqs.length > 0 && (
              <section aria-labelledby="faq-heading" className="mt-20">
                <p className={`${styles.label} mb-4`}>FAQ</p>
                <h2
                  id="faq-heading"
                  className="mb-6 text-[26px] font-medium tracking-[-0.02em] text-[var(--foreground)]"
                  style={{ fontFamily: 'var(--font-space-grotesk)' }}
                >
                  Frequently asked questions
                </h2>
                <div className={`${styles.glass} divide-y divide-[var(--line)] rounded-[20px] px-6 sm:px-7`}>
                  {faqs.map((faq, i) => (
                    <details key={faq._key || i} className="group">
                      <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 text-left [&::-webkit-details-marker]:hidden">
                        <span className="text-[15.5px] font-medium leading-snug text-[var(--foreground)]">{faq.question}</span>
                        <Plus
                          className="mt-0.5 h-5 w-5 flex-shrink-0 text-[var(--foreground-muted)] transition-transform duration-200 group-open:rotate-45"
                          strokeWidth={1.5}
                        />
                      </summary>
                      <p className="-mt-1 whitespace-pre-line pb-6 pr-10 text-[15px] leading-[1.8] text-[var(--muted)]">
                        {faq.answer}
                      </p>
                    </details>
                  ))}
                </div>
              </section>
            )}

            {/* Authors — side by side */}
            {authors.length > 0 && (
              <section className="mt-20">
                <p className={`${styles.labelLg} mb-4`}>
                  {authors.length > 1 ? 'About the authors' : 'About the author'}
                </p>
                <div className="flex flex-wrap gap-4">
                  {authors.map((author, index) => {
                    const href = authorHref(author);
                    return (
                    <Link
                      key={index}
                      href={href || '#'}
                      className={`${styles.glass} group flex min-w-[240px] flex-1 items-start gap-4 rounded-[20px] p-6 transition-colors hover:border-[color-mix(in_srgb,var(--foreground)_22%,transparent)]`}
                    >
                      <AuthorAvatar author={author} size={48} />
                      <div className="min-w-0 flex-1">
                        <p className="flex items-center gap-1.5 text-[16px] font-medium text-[var(--foreground)]">
                          {author.name}
                          <ArrowUpRight className="h-3.5 w-3.5 text-[var(--foreground-muted)] opacity-0 transition-opacity group-hover:opacity-100" />
                        </p>
                        <p className="mt-1 text-[12.5px] text-[var(--sky-blue)]">{author.role}</p>
                        {author.bio && (
                          <div className="mt-3 line-clamp-3 text-sm leading-relaxed text-[var(--foreground-muted)] [&_p]:mb-0 [&_p]:text-sm">
                            <PortableTextContent value={author.bio} />
                          </div>
                        )}
                      </div>
                    </Link>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Newsletter (mobile / tablet — on desktop it sits in the sidebar) */}
            <div className="mt-20 lg:hidden">
              <NewsletterSignup source={`blog:${slug}`} variant="inline" />
            </div>
          </article>
        </div>
      </div>

      {/* ---------- Related ---------- */}
      {relatedPosts.length > 0 && (
        <section className="border-t border-[var(--border)]">
          <div className="mx-auto w-full max-w-[1760px] px-5 sm:px-8 lg:px-12 py-16 lg:py-20">
            <div className="mb-8 flex items-end justify-between gap-6">
              <div>
                <p className={`${styles.label} mb-4`}>Keep reading</p>
                <h2
                  className="text-[26px] font-medium tracking-[-0.02em] text-[var(--foreground)] sm:text-[30px]"
                  style={{ fontFamily: 'var(--font-space-grotesk)' }}
                >
                  Related posts
                </h2>
              </div>
              <Link
                href="/blog"
                className="inline-flex items-center gap-1 text-[13px] font-medium text-[var(--sky-blue)] transition-opacity hover:opacity-80"
              >
                View all <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedPosts.slice(0, 3).map((rp: any) => (
                <RelatedPostCard key={rp._id} post={rp} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
    </BlogPageShell>
  );
}
