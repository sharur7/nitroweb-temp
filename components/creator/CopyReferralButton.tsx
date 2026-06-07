'use client';

import { useCallback, useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface CopyReferralButtonProps {
  code: string;
  className?: string;
}

export default function CopyReferralButton({ code, className = '' }: CopyReferralButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  }, [code]);

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`inline-flex items-center gap-2 rounded-lg border border-border bg-muted/50 px-3 py-1.5 text-sm font-medium text-foreground/80 transition-colors hover:border-signal-blue hover:text-signal-blue ${className}`}
    >
      <span className="font-mono tracking-wide">{code}</span>
      {copied ? (
        <Check className="h-3.5 w-3.5 text-signal-blue" aria-hidden />
      ) : (
        <Copy className="h-3.5 w-3.5 opacity-60" aria-hidden />
      )}
      <span className="sr-only">{copied ? 'Copied' : 'Copy referral code'}</span>
    </button>
  );
}
