import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { format } from 'date-fns';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { client, urlFor } from '@/sanity/lib/client';
import { allAuthorsQuery, postsByAuthorQuery } from '@/sanity/queries';
import { PortableTextContent } from '@/components/PortableTextContent';
import { authorSlug } from '@/lib/authors';
import styles from '../../[slug]/article.module.css';
import { plexMono, poppins } from '../../[slug]/fonts';
import { SocialIcons } from './SocialIcons';
import { SITE_URL } from '@/lib/seo';
import BlogPageShell from '../../components/BlogPageShell';

export const revalidate = 60;

type Props = { params: Promise<{ slug: string }> };

async function getAuthor(slug: string) {
  const authors: any[] = (await client.fetch(allAuthorsQuery)) || [];
  return authors.find((a) => authorSlug(a) === slug) || null;
}

function bioText(bio: any): string {
  if (!Array.isArray(bio)) return '';
  return bio
    .map((b: any) => (b?.children || []).map((c: any) => c?.text || '').join(''))
    .join(' ')
    .trim();
}

export async function generateStaticParams() {
  const authors: any[] = (await client.fetch(allAuthorsQuery)) || [];
  return authors.map((a) => ({ slug: authorSlug(a) })).filter((p) => p.slug);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const author = await getAuthor(slug);
  if (!author) return { title: 'Author not found', robots: { index: false, follow: false } };
  const description = bioText(author.bio).slice(0, 160) || `Articles by ${author.name} on the NitroStack blog.`;
  return {
    title: `${author.name} - NitroStack Blog`,
    description,
    alternates: { canonical: `${SITE_URL}/blog/author/${slug}` },
    openGraph: {
      title: `${author.name} | NitroStack Blog`,
      description,
      type: 'profile',
      url: `${SITE_URL}/blog/author/${slug}`,
      images: author.image ? [{ url: urlFor(author.image).width(400).height(400).url(), width: 400, height: 400 }] : [],
    },
  };
}

function PostCard({ post }: { post: any }) {
  const category = post.categories?.[0];
  return (
    <Link
      href={`/blog/${post.slug.current}`}
      className={`${styles.glass} ${styles.heroCard} ${styles.cardLift} group flex flex-col rounded-[20px] p-2`}
    >
      <div aria-hidden className={styles.heroLine} />
      <div aria-hidden className={styles.heroGlow} />
      <div className="relative aspect-[1200/630] w-full overflow-hidden rounded-[14px] bg-[var(--media-bg)] ring-1 ring-[var(--line)]">
        {post.mainImage && (
          <Image
            src={urlFor(post.mainImage).width(720).height(378).auto('format').url()}
            alt={post.mainImage.alt || post.title}
            fill
            sizes="(min-width: 1024px) 380px, 100vw"
            className={`${styles.heroImg} object-cover`}
          />
        )}
      </div>
      <div className="flex flex-1 flex-col px-3 pb-3 pt-5">
        {category && <span className="mb-2.5 text-[12px] font-medium text-[var(--sky-blue)]">{category.title}</span>}
        <h3 className="mb-2 line-clamp-2 text-[16px] font-medium leading-[1.4] tracking-[-0.01em] text-[var(--foreground)]">
          {post.title}
        </h3>
        {post.excerpt && (
          <p className="mb-5 line-clamp-2 text-[13.5px] leading-[1.65] text-[var(--blog-muted)]">{post.excerpt}</p>
        )}
        <div className="mt-auto flex items-center justify-between border-t border-[var(--line)] pt-4 text-[12.5px] text-[var(--blog-muted)]">
          {post.publishedAt ? <time>{format(new Date(post.publishedAt), 'MMM d, yyyy')}</time> : <span />}
          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[var(--line-strong)] bg-[var(--pill-bg)] transition-colors group-hover:border-[var(--signal-blue)]/50 group-hover:text-[var(--foreground)]">
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}

export default async function AuthorPage({ params }: Props) {
  const { slug } = await params;
  const author = await getAuthor(slug);
  if (!author) notFound();

  const posts: any[] = (await client.fetch(postsByAuthorQuery, { authorId: author._id })) || [];
  const social = author.social || {};
  const sameAs = Object.values(social).filter(Boolean);
  const hasBio = Boolean(bioText(author.bio));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    mainEntity: {
      '@type': 'Person',
      name: author.name,
      jobTitle: author.role || undefined,
      description: bioText(author.bio) || undefined,
      image: author.image ? urlFor(author.image).width(400).height(400).url() : undefined,
      sameAs: sameAs.length ? sameAs : undefined,
    },
  };

  return (
    <BlogPageShell>
    <div className={`${styles.page} ${plexMono.variable} ${poppins.variable} min-h-screen w-full max-w-full overflow-x-clip bg-[var(--background)]`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />

      {/* Profile */}
      <header className="mx-auto w-full max-w-[1760px] px-5 pt-28 sm:px-8 sm:pt-32 lg:px-12 lg:pt-36">
        <Link
          href="/blog"
          className="mb-6 inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--blog-muted)] transition-colors hover:text-[var(--foreground)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Blog
        </Link>

        <div className="grid items-start gap-8 sm:grid-cols-[160px_minmax(0,1fr)] sm:gap-10 lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-14">
          <div className={`${styles.glass} w-32 rounded-[22px] p-2 sm:w-full`}>
            <div className="relative aspect-square w-full overflow-hidden rounded-[14px] bg-[var(--media-bg)] ring-1 ring-[var(--line)]">
            {author.image ? (
              <Image
                src={urlFor(author.image).width(600).height(600).url()}
                alt={author.name}
                fill
                sizes="(min-width: 1024px) 200px, 160px"
                className="object-cover"
                priority
              />
            ) : (
              <span
                className="flex h-full w-full items-center justify-center text-5xl font-medium text-[var(--foreground)]"
                style={{ fontFamily: 'var(--font-space-grotesk)' }}
              >
                {author.name.charAt(0)}
              </span>
            )}
            </div>
          </div>

          <div className="min-w-0 max-w-[740px]">
            <p className={`${styles.chip} mb-4`}>Author</p>
            <h1
              className="text-[28px] font-medium leading-[1.15] tracking-[-0.03em] text-[var(--foreground)] sm:text-[32px] lg:text-[36px]"
              style={{ fontFamily: 'var(--font-space-grotesk)' }}
            >
              {author.name}
            </h1>
            <p className="mt-2 text-[14px] font-medium text-[var(--sky-blue)]">
              {author.role || 'NitroStack Blog contributor'}
            </p>

            <div className="mt-6">
              <p className={`${styles.label} mb-3`}>About</p>
              <div className={`${styles.body} [&_p]:!mb-4`}>
                {hasBio ? (
                  <PortableTextContent value={author.bio} />
                ) : (
                  <p>
                    {author.name} writes for the NitroStack blog about MCP, AI agents and building with NitroStack.
                  </p>
                )}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-end gap-x-14 gap-y-6">
              <div>
                <p className={`${styles.label} mb-3`}>Follow</p>
                <SocialIcons social={social} name={author.name} glassClass={styles.glass} />
              </div>
              <div>
                <p className={`${styles.label} mb-3`}>Articles</p>
                <p className="text-[14px] font-medium leading-10 text-[var(--text-soft)]">
                  {posts.length} {posts.length === 1 ? 'post' : 'posts'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Posts */}
      <section className="mx-auto w-full max-w-[1760px] px-5 pb-28 pt-12 sm:px-8 lg:px-12 lg:pb-36 lg:pt-14">
        <div className="mb-8 border-t border-[var(--border)] pt-10">
          <h2
            className="text-[26px] font-medium tracking-[-0.02em] text-[var(--foreground)] sm:text-[30px]"
            style={{ fontFamily: 'var(--font-space-grotesk)' }}
          >
            Articles
          </h2>
        </div>
        {posts.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
            {posts.map((p) => (
              <PostCard key={p._id} post={p} />
            ))}
          </div>
        ) : (
          <p className="text-[var(--foreground-muted)]">No published articles yet.</p>
        )}
      </section>
    </div>
    </BlogPageShell>
  );
}
