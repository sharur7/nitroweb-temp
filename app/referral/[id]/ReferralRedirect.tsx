'use client';

import { useEffect, useState } from 'react';
import { trackOutbound } from '@/lib/posthog';
import { getUtmParams } from '@/lib/analytics-utils';
import {
  fetchReferralDestination,
  recordReferralVisit,
  type ReferralVisitPayload,
} from '@/lib/referrals-api';

interface ReferralRedirectProps {
  slug: string;
}

function utmValue(params: Record<string, string>, key: string): string | undefined {
  return params[key] || undefined;
}

/* ─────────────────────── Animated Spinner ─────────────────────── */

function OrbitalSpinner() {
  return (
    <div className="relative w-20 h-20">
      {/* Outer ring – slow spin */}
      <svg className="absolute inset-0 w-full h-full animate-[orbital-spin_3s_linear_infinite]" viewBox="0 0 80 80">
        <defs>
          <linearGradient id="ring-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--signal-blue)" stopOpacity="1" />
            <stop offset="50%" stopColor="var(--sky-blue)" stopOpacity="0.6" />
            <stop offset="100%" stopColor="var(--signal-blue)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <circle
          cx="40" cy="40" r="36"
          fill="none"
          stroke="url(#ring-grad)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="160 66"
        />
      </svg>
      {/* Inner ring – reverse spin */}
      <svg className="absolute inset-2 w-[calc(100%-16px)] h-[calc(100%-16px)] animate-[orbital-spin_2s_linear_infinite_reverse]" viewBox="0 0 64 64">
        <defs>
          <linearGradient id="ring-grad-inner" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--sky-blue)" stopOpacity="0.8" />
            <stop offset="100%" stopColor="var(--signal-blue)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <circle
          cx="32" cy="32" r="28"
          fill="none"
          stroke="url(#ring-grad-inner)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeDasharray="80 96"
        />
      </svg>
      {/* Logo */}
      <div className="absolute inset-0 flex items-center justify-center">
        <img src="/logo.png" alt="NitroStack" className="w-9 h-9 object-contain rounded-lg" />
      </div>
    </div>
  );
}

/* ─────────────────────── Progress Bar ─────────────────────── */

function ProgressBar() {
  return (
    <div className="w-48 h-1 rounded-full bg-[var(--border-panel)] overflow-hidden">
      <div
        className="h-full rounded-full animate-[progress-sweep_1.6s_ease-in-out_infinite]"
        style={{
          background: 'linear-gradient(90deg, var(--signal-blue), var(--sky-blue))',
        }}
      />
    </div>
  );
}

/* ─────────────────────── Not Found State ─────────────────────── */

function NotFoundState() {
  return (
    <div className="flex flex-col items-center gap-5 animate-[fade-up_0.5s_ease-out]">
      {/* Icon */}
      <div className="relative w-16 h-16 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-panel)] flex items-center justify-center shadow-[var(--shadow-medium)]">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--status-error)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <line x1="15" y1="9" x2="9" y2="15" />
          <line x1="9" y1="9" x2="15" y2="15" />
        </svg>
      </div>
      <div className="text-center space-y-2">
        <p className="text-base font-semibold text-[var(--text-primary)]">Link not available</p>
        <p className="text-sm text-[var(--text-muted)] max-w-xs">
          This referral link has expired or doesn&apos;t exist. Please check the URL and try again.
        </p>
      </div>
    </div>
  );
}

/* ─────────────────────── Main Component ─────────────────────── */

export default function ReferralRedirect({ slug }: ReferralRedirectProps) {
  const [missing, setMissing] = useState(false);
  const [destination, setDestination] = useState('');

  useEffect(() => {
    let cancelled = false;
    const go = async (): Promise<void> => {
      const dest = await fetchReferralDestination(slug);
      if (cancelled) return;
      const url = dest?.destinationUrl ?? '';
      if (!/^https?:\/\//i.test(url)) {
        setMissing(true);
        return;
      }
      setDestination(url);
      const utm = getUtmParams();
      const payload: ReferralVisitPayload = {
        referrer: document.referrer || undefined,
        utmSource: utmValue(utm, 'utm_source'),
        utmMedium: utmValue(utm, 'utm_medium'),
        utmCampaign: utmValue(utm, 'utm_campaign'),
        utmContent: utmValue(utm, 'utm_content'),
        utmTerm: utmValue(utm, 'utm_term'),
        language: navigator.language || undefined,
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || undefined,
        screen: `${window.screen.width}x${window.screen.height}`,
      };
      trackOutbound('referral_redirect', {
        referral_id: slug,
        destination_url: url,
        referrer: document.referrer,
        ...utm,
      });
      recordReferralVisit(slug, payload);
      window.location.replace(url);
    };
    void go();
    return () => {
      cancelled = true;
    };
  }, [slug]);

  return (
    <>
      {/* Keyframe styles (scoped inline to avoid global CSS changes) */}
      <style>{`
        @keyframes orbital-spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes progress-sweep {
          0% { width: 0%; margin-left: 0%; }
          50% { width: 60%; margin-left: 20%; }
          100% { width: 0%; margin-left: 100%; }
        }
        @keyframes fade-up {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes glow-pulse {
          0%, 100% { opacity: 0.15; transform: scale(1); }
          50% { opacity: 0.25; transform: scale(1.15); }
        }
        @keyframes dot-blink {
          0%, 80%, 100% { opacity: 0.3; }
          40% { opacity: 1; }
        }
      `}</style>

      <main className="min-h-screen bg-[var(--bg-base)] flex items-center justify-center px-6 relative overflow-hidden">
        {/* Background glow */}
        <div
          className="absolute w-[500px] h-[500px] rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle, var(--signal-blue) 0%, transparent 70%)',
            opacity: 0.06,
            animation: 'glow-pulse 4s ease-in-out infinite',
          }}
        />

        {/* Subtle grid pattern */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.03]"
          style={{
            backgroundImage: `
              linear-gradient(var(--text-muted) 1px, transparent 1px),
              linear-gradient(90deg, var(--text-muted) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
          }}
        />

        {/* Content card */}
        <div className="relative z-10">
          {missing ? (
            <NotFoundState />
          ) : (
            <div className="flex flex-col items-center gap-6 animate-[fade-up_0.4s_ease-out]">
              <OrbitalSpinner />

              <div className="flex flex-col items-center gap-3">
                <div className="flex items-center gap-0.5">
                  <span className="text-base font-medium text-[var(--text-primary)]">Redirecting</span>
                  <span className="inline-flex gap-[2px] ml-0.5">
                    <span className="w-1 h-1 rounded-full bg-[var(--text-muted)] animate-[dot-blink_1.4s_ease-in-out_infinite]" style={{ animationDelay: '0s' }} />
                    <span className="w-1 h-1 rounded-full bg-[var(--text-muted)] animate-[dot-blink_1.4s_ease-in-out_infinite]" style={{ animationDelay: '0.2s' }} />
                    <span className="w-1 h-1 rounded-full bg-[var(--text-muted)] animate-[dot-blink_1.4s_ease-in-out_infinite]" style={{ animationDelay: '0.4s' }} />
                  </span>
                </div>

                {destination && (
                  <p className="text-xs text-[var(--text-muted)] max-w-[260px] truncate text-center animate-[fade-up_0.3s_ease-out]">
                    {(() => {
                      try { return new URL(destination).host; } catch { return destination; }
                    })()}
                  </p>
                )}

                <ProgressBar />
              </div>

              <p className="text-[11px] text-[var(--text-muted)] opacity-60 mt-2">
                Powered by <span className="font-medium">NitroStack</span>
              </p>
            </div>
          )}
        </div>
      </main>
    </>
  );
}
