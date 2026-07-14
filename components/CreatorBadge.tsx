'use client';

import React, { useEffect, useState } from 'react';
import {
  BadgeCheck,
  Copy,
  Check,
  Download,
  Linkedin,
  Loader2,
  Lock,
  ShieldCheck,
} from 'lucide-react';

export interface CreatorBadgeProps {
  /** Whether the badge is unlocked (hackathon closed). */
  unlocked: boolean;
  /** Recipient full name. */
  recipientName: string;
  /** Stable, human-readable credential ID (e.g. NS-MCP-1A2B3C4D). */
  credentialId: string;
  /** Public verification link (the certificate page). */
  credentialUrl?: string | null;
  universityName: string;
  /** Role shown in the copy, e.g. "Participant" or "Volunteer". */
  roleLabel?: string;
  /** Issue date used for the LinkedIn certification entry. Defaults to now. */
  issueDate?: Date | null;
  /** Copy shown while locked. */
  lockedHint?: string;
}

const CERT_NAME = 'Nitrostack MCP Creator';
const CERT_ORG = 'Nitrostack';

/** Build the LinkedIn "Add to profile" certification deep-link. */
function linkedInAddUrl(opts: {
  credentialId: string;
  credentialUrl?: string | null;
  issueDate: Date;
}): string {
  const params = new URLSearchParams({
    startTask: 'CERTIFICATION_NAME',
    name: CERT_NAME,
    organizationName: CERT_ORG,
    issueYear: String(opts.issueDate.getFullYear()),
    issueMonth: String(opts.issueDate.getMonth() + 1),
    certId: opts.credentialId,
  });
  if (opts.credentialUrl) params.set('certUrl', opts.credentialUrl);
  return `https://www.linkedin.com/profile/add?${params.toString()}`;
}

/** Reduce the font size until `text` fits within `maxWidth`. */
function fitFont(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  base: number,
  weight: string,
  family: string,
): number {
  let size = base;
  do {
    ctx.font = `${weight} ${size}px ${family}`;
    if (ctx.measureText(text).width <= maxWidth) break;
    size -= 2;
  } while (size > 12);
  return size;
}

/** Rounded-rect path helper for canvas. */
function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): void {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/**
 * A shareable "Nitrostack MCP Creator" digital badge. Renders an on-screen
 * preview plus a downloadable PNG (circular seal) and a one-click
 * "Add to LinkedIn" certification link. Used by both participants and
 * volunteers once the hackathon is closed.
 */
export function CreatorBadge({
  unlocked,
  recipientName,
  credentialId,
  credentialUrl,
  universityName,
  roleLabel = 'Participant',
  issueDate,
  lockedHint,
}: CreatorBadgeProps): React.JSX.Element {
  const [generating, setGenerating] = useState(false);
  const [copied, setCopied] = useState<'id' | 'url' | null>(null);
  const [logoEl, setLogoEl] = useState<HTMLImageElement | null>(null);

  useEffect(() => {
    let cancelled = false;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      if (!cancelled) setLogoEl(img);
    };
    img.src = '/assets/nitrostack.png';
    return () => {
      cancelled = true;
    };
  }, []);

  const issued = issueDate || new Date();
  const linkedInUrl = linkedInAddUrl({
    credentialId,
    credentialUrl,
    issueDate: issued,
  });

  const copy = async (value: string, which: 'id' | 'url'): Promise<void> => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(which);
      setTimeout(() => setCopied(null), 1500);
    } catch {
      /* clipboard may be unavailable; ignore */
    }
  };

  const downloadBadge = (): void => {
    setGenerating(true);
    try {
      const S = 1000;
      const canvas = document.createElement('canvas');
      canvas.width = S;
      canvas.height = S;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      const cx = S / 2;
      const cy = 470;
      const FAM = 'Arial, Helvetica, sans-serif';

      ctx.clearRect(0, 0, S, S);

      const seal = ctx.createLinearGradient(140, 140, 860, 860);
      seal.addColorStop(0, '#38a6f7');
      seal.addColorStop(0.55, '#1279e8');
      seal.addColorStop(1, '#0a5ecf');

      // Soft shadow + colored seal disc
      ctx.save();
      ctx.shadowColor = 'rgba(18,121,232,0.35)';
      ctx.shadowBlur = 40;
      ctx.shadowOffsetY = 16;
      ctx.fillStyle = seal;
      ctx.beginPath();
      ctx.arc(cx, cy, 360, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Decorative dashed ring
      ctx.strokeStyle = 'rgba(255,255,255,0.85)';
      ctx.lineWidth = 6;
      ctx.setLineDash([3, 16]);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(cx, cy, 338, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // Inner white content disc
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(cx, cy, 300, 0, Math.PI * 2);
      ctx.fill();

      // Logo
      if (logoEl && logoEl.complete && logoEl.naturalWidth) {
        const w = 240;
        const h = (w * logoEl.naturalHeight) / logoEl.naturalWidth;
        ctx.drawImage(logoEl, cx - w / 2, cy - 210, w, h);
      }

      ctx.textAlign = 'center';

      // Title
      ctx.fillStyle = '#0a5ecf';
      ctx.font = `800 72px ${FAM}`;
      ctx.fillText('MCP CREATOR', cx, cy + 30);

      // Divider
      ctx.strokeStyle = '#1279e8';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(cx - 70, cy + 54);
      ctx.lineTo(cx + 70, cy + 54);
      ctx.stroke();

      // Sub-line
      ctx.fillStyle = '#55617a';
      ctx.font = `600 26px ${FAM}`;
      ctx.fillText(`${universityName} Hackathon`.toUpperCase(), cx, cy + 92);

      // Recipient name
      const nameSize = fitFont(
        ctx,
        recipientName || 'Recipient',
        480,
        38,
        '800',
        FAM,
      );
      ctx.fillStyle = '#131a26';
      ctx.font = `800 ${nameSize}px ${FAM}`;
      ctx.fillText(recipientName || 'Recipient', cx, cy + 146);

      // Bottom ribbon
      const ribY = 866;
      const ribH = 96;
      const ribGrad = ctx.createLinearGradient(120, 0, 880, 0);
      ribGrad.addColorStop(0, '#1279e8');
      ribGrad.addColorStop(1, '#0a5ecf');
      ctx.fillStyle = ribGrad;
      roundRect(ctx, 150, ribY, S - 300, ribH, 20);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.85)';
      ctx.font = `700 20px ${FAM}`;
      ctx.fillText('VERIFIED DIGITAL BADGE', cx, ribY + 36);
      ctx.fillStyle = '#ffffff';
      ctx.font = `800 30px ${FAM}`;
      ctx.fillText(credentialId, cx, ribY + 70);

      const safe = (s: string): string =>
        s.replace(/[^a-z0-9]+/gi, '-').toLowerCase();
      const a = document.createElement('a');
      a.href = canvas.toDataURL('image/png');
      a.download = `${safe(
        recipientName || 'recipient',
      )}-nitrostack-mcp-creator-badge.png`;
      a.click();
    } finally {
      setGenerating(false);
    }
  };

  if (!unlocked) {
    return (
      <section className="rounded-2xl border border-white/10 bg-white/[0.02] p-10 text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#187CF4]/10 ring-1 ring-[#187CF4]/30">
          <BadgeCheck className="h-7 w-7 text-[#38a6f7]" />
        </div>
        <h2 className="text-lg font-bold text-white">LinkedIn badge</h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-zinc-400">
          {lockedHint ||
            'Once the hackathon is closed, your Nitrostack MCP Creator badge unlocks here — download it and add it to your LinkedIn profile.'}
        </p>
        <div className="mx-auto mt-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-xs text-zinc-400">
          <Lock className="h-3.5 w-3.5" /> Unlocks after the hackathon closes
        </div>
      </section>
    );
  }

  return (
    <section className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8">
      <div className="mb-6 flex items-center gap-2">
        <BadgeCheck className="h-4 w-4 text-[#38a6f7]" />
        <h2 className="text-sm font-bold uppercase tracking-wider text-zinc-300">
          Your LinkedIn badge
        </h2>
      </div>

      <div className="grid gap-8 sm:grid-cols-[300px_1fr] sm:items-center">
        {/* On-screen seal preview */}
        <div className="mx-auto w-full max-w-[280px]">
          <div className="relative aspect-square rounded-full bg-gradient-to-br from-[#38a6f7] via-[#1279e8] to-[#0a5ecf] p-3 shadow-[0_24px_60px_-18px_rgba(18,121,232,0.6)]">
            <div className="absolute inset-2 rounded-full border-[3px] border-dashed border-white/70" />
            <div className="flex h-full w-full flex-col items-center justify-center rounded-full bg-white px-6 text-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/nitrostack.png"
                alt="Nitrostack"
                className="h-7 w-auto"
              />
              <p className="mt-2 text-xl font-extrabold tracking-tight text-[#0a5ecf]">
                MCP CREATOR
              </p>
              <div className="my-1 h-0.5 w-10 rounded bg-[#1279e8]" />
              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                {universityName} Hackathon
              </p>
              <p className="mt-1 line-clamp-2 text-sm font-bold text-slate-900">
                {recipientName || 'Recipient'}
              </p>
            </div>
          </div>
          <div className="mx-auto mt-3 flex items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#1279e8] to-[#0a5ecf] px-4 py-1.5 text-center">
            <ShieldCheck className="h-3 w-3 text-white/90" />
            <span className="text-[11px] font-bold tracking-wide text-white">
              {credentialId}
            </span>
          </div>
        </div>

        {/* Credential details + actions */}
        <div className="min-w-0">
          <p className="text-sm text-zinc-400">
            Add your{' '}
            <span className="font-semibold text-white">
              Nitrostack MCP Creator
            </span>{' '}
            badge to LinkedIn as a certification. Recognised for building on the
            Model Context Protocol as a {roleLabel.toLowerCase()}.
          </p>

          <div className="mt-4 space-y-3">
            <CredentialRow
              label="Credential ID"
              value={credentialId}
              onCopy={() => copy(credentialId, 'id')}
              copied={copied === 'id'}
            />
            {credentialUrl && (
              <CredentialRow
                label="Credential URL"
                value={credentialUrl}
                href={credentialUrl}
                onCopy={() => copy(credentialUrl, 'url')}
                copied={copied === 'url'}
              />
            )}
          </div>

          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href={linkedInUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#0A66C2] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0a5aad]"
            >
              <Linkedin className="h-4 w-4" /> Add to LinkedIn
            </a>
            <button
              type="button"
              onClick={downloadBadge}
              disabled={generating}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/[0.08] disabled:opacity-60"
            >
              {generating ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Download className="h-4 w-4" />
              )}
              Download badge (PNG)
            </button>
          </div>

          <p className="mt-4 text-xs text-zinc-500">
            Tip: after clicking &ldquo;Add to LinkedIn&rdquo;, attach the
            downloaded badge image as media on the certification for a richer
            profile.
          </p>
        </div>
      </div>
    </section>
  );
}

function CredentialRow({
  label,
  value,
  href,
  onCopy,
  copied,
}: {
  label: string;
  value: string;
  href?: string;
  onCopy: () => void;
  copied: boolean;
}): React.JSX.Element {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
      <div className="min-w-0 flex-1">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
          {label}
        </p>
        {href ? (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="block truncate text-sm font-medium text-[#38a6f7] hover:underline"
          >
            {value}
          </a>
        ) : (
          <p className="truncate text-sm font-medium text-white">{value}</p>
        )}
      </div>
      <button
        type="button"
        onClick={onCopy}
        className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5 text-xs text-zinc-300 transition-colors hover:text-white"
        title={`Copy ${label.toLowerCase()}`}
      >
        {copied ? (
          <Check className="h-3.5 w-3.5 text-green-400" />
        ) : (
          <Copy className="h-3.5 w-3.5" />
        )}
      </button>
    </div>
  );
}
