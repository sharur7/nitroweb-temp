import type { ReactNode } from 'react';
import Image from 'next/image';
import { urlFor } from '@/sanity/lib/client';
import { CodeBlock } from '@/components/CodeBlock';
import { TableBlock } from '@/components/TableBlock';
import { Callout } from '@/components/Callout';
import { YouTubeEmbed } from '@/components/YouTubeEmbed';
import { MarkdownBlock } from '@/components/MarkdownBlock';

function extractPlainText(children: unknown): string {
  if (typeof children === 'string') return children;
  if (typeof children === 'number') return String(children);
  if (Array.isArray(children)) {
    return children.map(extractPlainText).join('');
  }
  if (children && typeof children === 'object' && 'props' in children) {
    const props = (children as { props?: { children?: unknown } }).props;
    if (props?.children) return extractPlainText(props.children);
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

export const storyPortableTextComponents = {
  types: {
    image: ({ value }: { value?: { asset?: unknown; alt?: string; caption?: string } }) => {
      if (!value?.asset) return null;
      return (
        <figure className="my-8 max-w-full">
          <Image
            src={urlFor(value).width(800).url()}
            alt={value.alt || 'Article image'}
            width={800}
            height={600}
            sizes="(max-width: 896px) calc(100vw - 2rem), 896px"
            className="h-auto w-full max-w-full rounded-xl border border-border"
          />
          {value.caption ? (
            <figcaption className="mt-3 text-center text-sm text-foreground/40">
              {value.caption}
            </figcaption>
          ) : null}
        </figure>
      );
    },
    code: ({ value }: { value?: { code?: string; language?: string; filename?: string } }) => (
      <CodeBlock
        code={value?.code || ''}
        language={value?.language}
        filename={value?.filename}
      />
    ),
    table: ({ value }: { value?: { rows?: Array<{ cells?: string[] }> } }) => (
      <TableBlock value={value} />
    ),
    markdown: ({ value }: { value?: string | { markdown?: string; content?: string } }) => (
      <MarkdownBlock value={value} />
    ),
    markdownBlock: ({ value }: { value?: string | { markdown?: string; content?: string } }) => (
      <MarkdownBlock value={value} />
    ),
    callout: ({
      value,
    }: {
      value?: { type?: string; title?: string; content?: string };
    }) => <Callout type={value?.type} title={value?.title} content={value?.content || ''} />,
    youtube: ({ value }: { value?: { url?: string; caption?: string } }) => (
      <YouTubeEmbed url={value?.url} caption={value?.caption} />
    ),
  },
  block: {
    h1: ({ children }: { children?: ReactNode }) => (
      <h1 className="mb-4 mt-12 font-poppins text-3xl font-bold text-foreground">{children}</h1>
    ),
    h2: ({ children }: { children?: ReactNode }) => (
      <h2 className="mb-4 mt-10 font-poppins text-2xl font-semibold text-foreground">{children}</h2>
    ),
    h3: ({ children }: { children?: ReactNode }) => (
      <h3 className="mb-3 mt-8 font-poppins text-xl font-semibold text-foreground/90">{children}</h3>
    ),
    h4: ({ children }: { children?: ReactNode }) => (
      <h4 className="mb-2 mt-6 text-lg font-medium text-foreground/80">{children}</h4>
    ),
    normal: ({ children }: { children?: ReactNode }) => {
      const plainText = extractPlainText(children);
      if (hasMarkdownSyntax(plainText)) {
        return <MarkdownBlock content={plainText} />;
      }
      return <p className="mb-5 break-words leading-relaxed text-foreground/60">{children}</p>;
    },
    blockquote: ({ children }: { children?: ReactNode }) => (
      <blockquote className="my-6 border-l-4 border-signal-blue pl-5 italic text-foreground/50">
        {children}
      </blockquote>
    ),
  },
  marks: {
    link: ({ children, value }: { children?: ReactNode; value?: { href?: string } }) => (
      <a
        href={value?.href}
        className="break-words text-signal-blue underline underline-offset-2 transition-colors hover:text-sky-blue"
        target={value?.href?.startsWith('http') ? '_blank' : undefined}
        rel={value?.href?.startsWith('http') ? 'noopener noreferrer' : undefined}
      >
        {children}
      </a>
    ),
    code: ({ children }: { children?: ReactNode }) => (
      <code className="break-all rounded bg-muted/90 px-1.5 py-0.5 font-mono text-sm text-foreground/80 sm:break-normal">
        {children}
      </code>
    ),
    underline: ({ children }: { children?: ReactNode }) => (
      <u className="underline underline-offset-2">{children}</u>
    ),
    'strike-through': ({ children }: { children?: ReactNode }) => (
      <s className="text-foreground/40 line-through">{children}</s>
    ),
    strikeThrough: ({ children }: { children?: ReactNode }) => (
      <s className="text-foreground/40 line-through">{children}</s>
    ),
  },
  list: {
    bullet: ({ children }: { children?: ReactNode }) => (
      <ul className="mb-5 list-inside list-disc space-y-2 text-foreground/60">{children}</ul>
    ),
    number: ({ children }: { children?: ReactNode }) => (
      <ol className="mb-5 list-inside list-decimal space-y-2 text-foreground/60">{children}</ol>
    ),
  },
};
