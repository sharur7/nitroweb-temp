'use client';

import { useEffect } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { FREE_POC_SUBMITTED_KEY } from '@/lib/marketing-api';
import { track } from '@/lib/posthog';
import { trackGoogleAdsConversion } from '@/lib/gtag';

export default function FreePocThanksContent() {
  useEffect(() => {
    if (sessionStorage.getItem(FREE_POC_SUBMITTED_KEY) !== '1') {
      return;
    }
    sessionStorage.removeItem(FREE_POC_SUBMITTED_KEY);
    track('free_poc_conversion', {
      source_page: '/free-pocs/thanks',
      converted_at: new Date().toISOString(),
    });
    trackGoogleAdsConversion({
      value: 1.0,
      currency: 'INR',
    });
  }, []);

  return (
    <main className="relative overflow-hidden bg-background text-foreground">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-[50vh] w-[120vw] -translate-x-1/2"
        style={{
          background:
            'radial-gradient(50% 50% at 50% 0%, rgba(24,124,244,0.22) 0%, rgba(24,124,244,0.08) 30%, transparent 70%)',
        }}
      />
      <section className="relative flex min-h-[70vh] items-center justify-center px-4 pt-28 pb-20 sm:px-6">
        <div className="w-full max-w-xl rounded-[2rem] border border-[#05A3FD]/30 bg-gradient-to-br from-[#05A3FD]/10 via-transparent to-transparent p-10 text-center backdrop-blur-md">
          <CheckCircle2 className="mx-auto h-12 w-12 text-[#05A3FD]" aria-hidden />
          <h1 className="mt-6 font-poppins text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            You are in.
          </h1>
          <p className="mt-4 font-poppins text-sm leading-relaxed text-white/65 sm:text-base">
            We received your free MCP POC request. Check your email for the Slack
            invite — that is where we will take it from there.
          </p>
        </div>
      </section>
    </main>
  );
}
