'use client';

import { FormEvent, useState } from 'react';
import { Check } from 'lucide-react';
import styles from './article.module.css';
import { track } from '@/lib/posthog';

export function NewsletterSignup({
  source,
  variant = 'sidebar',
}: {
  source: string;
  variant?: 'sidebar' | 'inline';
}) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'done' | 'error'>('idle');

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email) return;
    setStatus('loading');
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, source }),
      });
      if (!res.ok) throw new Error('Request failed');
      track('newsletter_subscribed', { source });
      setStatus('done');
      setEmail('');
    } catch {
      setStatus('error');
    }
  }

  const isInline = variant === 'inline';

  return (
    <div className={isInline ? `${styles.glass} rounded-[20px] p-6 sm:p-7` : 'shrink-0'}>
      <p className={styles.labelRect}>Newsletter</p>
      <div className="pt-4">
        <p className="mb-4 text-[15px] font-medium text-[var(--foreground)]">Subscribe to our newsletter</p>

        {status === 'done' ? (
          <p className="flex items-center gap-2 text-sm text-[var(--cool-mint,#10b981)]">
            <Check className="h-4 w-4" /> You&apos;re subscribed. Thanks!
          </p>
        ) : (
          <form onSubmit={onSubmit} className={isInline ? 'flex flex-col gap-3 sm:flex-row' : 'flex flex-col items-start gap-3'}>
            <label htmlFor={`newsletter-${variant}`} className="sr-only">
              Email address
            </label>
            <input
              id={`newsletter-${variant}`}
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              className={`${styles.input} h-10 w-full px-4 ${isInline ? 'sm:flex-1' : ''}`}
            />
            <button
              type="submit"
              disabled={status === 'loading'}
              className={`${styles.button} h-10 px-5 disabled:opacity-60`}
            >
              {status === 'loading' ? 'Submitting…' : 'Submit'}
            </button>
          </form>
        )}
        {status === 'error' && (
          <p className="mt-2 text-xs text-[var(--status-error)]">Something went wrong. Please try again.</p>
        )}
      </div>
    </div>
  );
}
