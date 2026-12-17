'use client';

import { useEffect } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { FREE_POC_SUBMITTED_KEY } from '@/lib/marketing-api';
import { track } from '@/lib/posthog';
import { trackGoogleAdsConversion } from '@/lib/gtag';
import { LANDING_KEYFRAMES } from '@/components/landing/keyframes';
import { SKY } from '@/components/landing/GlassOrb';
import { Heading, Lead } from '@/components/landing/primitives';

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
    <main className="relative isolate overflow-x-clip font-poppins text-foreground">
      <style>{LANDING_KEYFRAMES}</style>
      <section className="relative flex min-h-[70vh] items-center justify-center px-4 pb-20 pt-28 sm:px-6">
        <div className={`w-full max-w-2xl rounded-2xl p-3 sm:p-6 ${SKY}`}>
          <div className="rounded-2xl bg-background/95 px-6 py-10 text-center sm:px-12">
            <CheckCircle2 className="mx-auto h-12 w-12 text-[#1366D6] dark:text-[#7FB8FF]" aria-hidden />
            <Heading as="h1" className="mt-6">
              You are in
            </Heading>
            <Lead className="mx-auto mt-4 max-w-md">
              We received your free MCP POC request. Check your email for the Slack invite: that is where we will take it from there.
            </Lead>
          </div>
        </div>
      </section>
    </main>
  );
}
