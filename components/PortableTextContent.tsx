import React from 'react';
import Image from 'next/image';
import { PortableText, PortableTextComponents } from '@portabletext/react';
import { urlFor } from '@/sanity/lib/client';
import { CodeBlock } from '@/components/CodeBlock';
import { Callout } from '@/components/Callout';
import { TableBlock } from '@/components/TableBlock';
import { YouTubeEmbed } from '@/components/YouTubeEmbed';
import { MarkdownBlock } from '@/components/MarkdownBlock';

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

export const portableTextComponents: PortableTextComponents = {
  types: {
    image: ({ value }: any) => {
      if (!value?.asset) return null;
      return (
        <figure className="my-8">
          <Image
            src={urlFor(value).width(800).url()}
            alt={value.alt || 'Article visual'}
            width={800}
            height={600}
            className="rounded-[4px] border border-[var(--border)] w-full h-auto"
          />
          {value.caption && (
            <figcaption className="text-center text-sm text-[var(--foreground-muted)] mt-3">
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
    callout: ({ value }: any) => (
      <Callout
        type={value?.type}
        title={value?.title}
        content={value?.content}
      />
    ),
    table: ({ value }: any) => <TableBlock value={value} />,
    markdown: ({ value }: any) => <MarkdownBlock value={value} />,
    markdownBlock: ({ value }: any) => <MarkdownBlock value={value} />,
    youtube: ({ value }: any) => (
      <YouTubeEmbed
        url={value?.url}
        caption={value?.caption}
      />
    ),
  },
  block: {
    h1: ({ children }: any) => (
      <h1
        className="text-3xl font-bold mt-12 mb-4 text-[var(--foreground)]"
        style={{ fontFamily: 'var(--font-space-grotesk)' }}
      >
        {children}
      </h1>
    ),
    h2: ({ children }: any) => (
      <h2
        className="text-2xl font-semibold mt-10 mb-4 text-[var(--foreground)]"
        style={{ fontFamily: 'var(--font-space-grotesk)' }}
      >
        {children}
      </h2>
    ),
    h3: ({ children }: any) => (
      <h3
        className="text-xl font-semibold mt-8 mb-3 text-[var(--foreground)]"
        style={{ fontFamily: 'var(--font-space-grotesk)' }}
      >
        {children}
      </h3>
    ),
    h4: ({ children }: any) => (
      <h4 className="text-lg font-medium mt-6 mb-2 text-[var(--foreground)]">
        {children}
      </h4>
    ),
    normal: ({ children }: any) => {
      const plainText = extractPlainText(children);
      if (hasMarkdownSyntax(plainText)) {
        return <MarkdownBlock content={plainText} />;
      }
      return (
        <p className="mb-5 text-[var(--foreground-muted)] leading-relaxed">{children}</p>
      );
    },
    blockquote: ({ children }: any) => (
      <blockquote className="border-l-4 border-[var(--signal-blue)] pl-5 my-6 italic text-[var(--foreground-muted)] bg-[var(--secondary)]/40 py-2 rounded-r-[4px]">
        {children}
      </blockquote>
    ),
  },
  marks: {
    link: ({ children, value }: any) => {
      const href = value?.href || '#';
      const isExternal = href.startsWith('http://') || href.startsWith('https://');
      return (
        <a
          href={href}
          className="text-[var(--signal-blue)] underline underline-offset-2 hover:text-[var(--sky-blue)] transition-colors font-medium"
          target={isExternal ? '_blank' : undefined}
          rel={isExternal ? 'noopener noreferrer' : undefined}
        >
          {children}
        </a>
      );
    },
    code: ({ children }: any) => (
      <code className="bg-[var(--secondary)] px-1.5 py-0.5 rounded-[4px] text-sm font-mono text-[var(--signal-blue)] border border-[var(--border)]">
        {children}
      </code>
    ),
    underline: ({ children }: any) => (
      <u className="underline underline-offset-2">{children}</u>
    ),
    'strike-through': ({ children }: any) => (
      <s className="text-[var(--foreground-muted)] line-through">{children}</s>
    ),
    strikeThrough: ({ children }: any) => (
      <s className="text-[var(--foreground-muted)] line-through">{children}</s>
    ),
  },
  list: {
    bullet: ({ children }: any) => (
      <ul className="list-disc pl-6 mb-5 space-y-2 text-[var(--foreground-muted)] leading-relaxed">
        {children}
      </ul>
    ),
    number: ({ children }: any) => (
      <ol className="list-decimal pl-6 mb-5 space-y-2 text-[var(--foreground-muted)] leading-relaxed">
        {children}
      </ol>
    ),
  },
};

interface PortableTextContentProps {
  value: any;
}

export function PortableTextContent({ value }: PortableTextContentProps) {
  if (!value) return null;
  return <PortableText value={value} components={portableTextComponents} />;
}
