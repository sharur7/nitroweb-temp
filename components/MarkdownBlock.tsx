'use client';

import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { CodeBlock } from './CodeBlock';

interface MarkdownBlockProps {
  value?: string | { markdown?: string; content?: string };
  content?: string;
}

// Strip YAML frontmatter if user pasted raw markdown file with --- metadata
function stripFrontmatter(text: string): string {
  if (text.startsWith('---')) {
    const endIdx = text.indexOf('---', 3);
    if (endIdx !== -1) {
      return text.slice(endIdx + 3).trim();
    }
  }
  return text;
}

export function MarkdownBlock({ value, content: directContent }: MarkdownBlockProps) {
  const raw =
    directContent ||
    (typeof value === 'string'
      ? value
      : value?.markdown || value?.content || '');

  const content = stripFrontmatter(raw.trim());

  if (!content) {
    return null;
  }

  return (
    <div className="markdown-content my-6 space-y-4">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ children }) => (
            <h1 className="text-3xl font-bold mt-12 mb-4 text-foreground font-poppins">
              {children}
            </h1>
          ),
          h2: ({ children }) => (
            <h2 className="text-2xl font-semibold mt-10 mb-4 text-foreground font-poppins">
              {children}
            </h2>
          ),
          h3: ({ children }) => (
            <h3 className="text-xl font-semibold mt-8 mb-3 text-foreground/90 font-poppins">
              {children}
            </h3>
          ),
          h4: ({ children }) => (
            <h4 className="text-lg font-medium mt-6 mb-2 text-foreground/80">
              {children}
            </h4>
          ),
          p: ({ children }) => (
            <p className="mb-5 break-words text-foreground/60 leading-relaxed">
              {children}
            </p>
          ),
          blockquote: ({ children }) => (
            <blockquote className="border-l-4 border-signal-blue pl-5 my-6 italic text-foreground/50 bg-muted/30 py-2 rounded-r-lg">
              {children}
            </blockquote>
          ),
          ul: ({ children }) => (
            <ul className="list-disc pl-6 mb-5 space-y-2 text-foreground/60 leading-relaxed">
              {children}
            </ul>
          ),
          ol: ({ children }) => (
            <ol className="list-decimal pl-6 mb-5 space-y-2 text-foreground/60 leading-relaxed">
              {children}
            </ol>
          ),
          li: ({ children }) => <li className="leading-relaxed">{children}</li>,
          a: ({ href, children }) => {
            const linkHref = href || '#';
            const isExternal =
              linkHref.startsWith('http://') || linkHref.startsWith('https://');
            return (
              <a
                href={linkHref}
                className="break-words text-signal-blue underline underline-offset-2 transition-colors hover:text-sky-blue font-medium"
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noopener noreferrer' : undefined}
              >
                {children}
              </a>
            );
          },
          table: ({ children }) => (
            <div className="my-8 overflow-hidden rounded-xl border border-border bg-card shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  {children}
                </table>
              </div>
            </div>
          ),
          thead: ({ children }) => (
            <thead className="border-b border-border bg-muted/80">
              {children}
            </thead>
          ),
          tbody: ({ children }) => (
            <tbody className="divide-y divide-border">{children}</tbody>
          ),
          tr: ({ children }) => (
            <tr className="transition-colors hover:bg-muted/40 odd:bg-transparent even:bg-muted/20">
              {children}
            </tr>
          ),
          th: ({ children }) => (
            <th
              scope="col"
              className="py-3.5 px-4 font-semibold text-foreground text-xs uppercase tracking-wider whitespace-nowrap font-poppins"
            >
              {children}
            </th>
          ),
          td: ({ children }) => (
            <td className="py-3.5 px-4 text-foreground/70 leading-normal">
              {children}
            </td>
          ),
          code: ({ className, children, ...props }) => {
            const match = /language-(\w+)/.exec(className || '');
            const isCodeBlock = Boolean(match) || String(children).includes('\n');

            if (isCodeBlock) {
              return (
                <CodeBlock
                  code={String(children).replace(/\n$/, '')}
                  language={match ? match[1] : 'text'}
                />
              );
            }

            return (
              <code
                className="break-all rounded bg-muted/90 px-1.5 py-0.5 font-mono text-sm text-foreground/80 sm:break-normal"
                {...props}
              >
                {children}
              </code>
            );
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
