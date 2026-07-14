'use client';

import React, { useEffect, useState } from 'react';
import jsPDF from 'jspdf';
import QRCode from 'qrcode';
import { Award, Download, Loader2, Lock, ShieldCheck } from 'lucide-react';
import { CreatorBadge } from './CreatorBadge';

interface LoadedImage {
  dataUrl: string;
  width: number;
  height: number;
}

/** Load a same-origin image and return a PNG data URL + natural dimensions. */
function loadImageAsset(src: string): Promise<LoadedImage | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
        const ctx = canvas.getContext('2d');
        if (!ctx) return resolve(null);
        ctx.drawImage(img, 0, 0);
        resolve({
          dataUrl: canvas.toDataURL('image/png'),
          width: img.naturalWidth,
          height: img.naturalHeight,
        });
      } catch {
        resolve(null);
      }
    };
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

interface CertAssets {
  nitrostack: LoadedImage | null;
  mcp: LoadedImage | null;
  wekan: LoadedImage | null;
  signature: LoadedImage | null;
  pabloSignature: LoadedImage | null;
}

export interface HackathonCertificateProps {
  /** Whether the certificate is unlocked (hackathon closed). */
  unlocked: boolean;
  /** Recipient full name. */
  recipientName: string;
  /** Certificate title, e.g. "Certificate of Participation". */
  title?: string;
  /** Line describing the contribution, e.g. "for volunteering at the". */
  contributionLine: string;
  universityName: string;
  hackathonDates?: string;
  /** Public verification link encoded into the QR code (optional). */
  verifyUrl?: string | null;
  /** Copy shown while locked. */
  lockedHint?: string;
  /**
   * When provided, a "Nitrostack MCP Creator" LinkedIn badge section is rendered
   * below the certificate using this credential ID.
   */
  credentialId?: string;
  /** Role shown in the badge copy, e.g. "Participant" or "Volunteer". */
  badgeRoleLabel?: string;
}

/**
 * Reusable hackathon certificate center. Renders an on-screen preview and a
 * client-side (jsPDF) download once `unlocked` is true. Used by both the
 * participant and volunteer flows.
 */
export function HackathonCertificate({
  unlocked,
  recipientName,
  title = 'Certificate of Participation',
  contributionLine,
  universityName,
  hackathonDates,
  verifyUrl,
  lockedHint,
  credentialId,
  badgeRoleLabel = 'Participant',
}: HackathonCertificateProps): React.JSX.Element {
  const [generating, setGenerating] = useState(false);
  const [qrDataUrl, setQrDataUrl] = useState<string | null>(null);
  const [assets, setAssets] = useState<CertAssets>({
    nitrostack: null,
    mcp: null,
    wekan: null,
    signature: null,
    pabloSignature: null,
  });

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const [nitrostack, mcp, wekan, signature, pabloSignature] =
        await Promise.all([
          loadImageAsset('/assets/nitrostack.png'),
          loadImageAsset('/assets/mcptothemoon.png'),
          loadImageAsset('/assets/wekan-logo.png'),
          loadImageAsset('/assets/abhishek-pandit-sign.jpg'),
          loadImageAsset('/assets/pablo-signature.jpg'),
        ]);
      if (!cancelled)
        setAssets({ nitrostack, mcp, wekan, signature, pabloSignature });
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    if (!verifyUrl) {
      setQrDataUrl(null);
      return;
    }
    QRCode.toDataURL(verifyUrl, {
      margin: 1,
      width: 320,
      errorCorrectionLevel: 'M',
      color: { dark: '#0f172a', light: '#ffffff' },
    })
      .then((qr) => {
        if (!cancelled) setQrDataUrl(qr);
      })
      .catch(() => {
        /* QR is a nice-to-have; ignore generation failures */
      });
    return () => {
      cancelled = true;
    };
  }, [verifyUrl]);

  const downloadCertificate = (): void => {
    setGenerating(true);
    try {
      const doc = new jsPDF({
        orientation: 'landscape',
        unit: 'pt',
        format: 'a4',
      });
      const pageW = doc.internal.pageSize.getWidth();
      const pageH = doc.internal.pageSize.getHeight();
      const cx = pageW / 2;

      doc.setFillColor(252, 252, 253);
      doc.rect(0, 0, pageW, pageH, 'F');

      doc.setDrawColor(24, 124, 244);
      doc.setLineWidth(4);
      doc.rect(24, 24, pageW - 48, pageH - 48);
      doc.setDrawColor(150, 190, 240);
      doc.setLineWidth(1);
      doc.rect(36, 36, pageW - 72, pageH - 72);

      const logoRow = [assets.nitrostack, assets.mcp, assets.wekan].filter(
        Boolean,
      ) as LoadedImage[];
      if (logoRow.length) {
        const logoH = 30;
        const gap = 28;
        const dims = logoRow.map((im) => ({
          im,
          w: (logoH * im.width) / im.height,
        }));
        const totalW =
          dims.reduce((s, d) => s + d.w, 0) + gap * (dims.length - 1);
        let x = cx - totalW / 2;
        const topY = 60;
        dims.forEach((d) => {
          doc.addImage(d.im.dataUrl, 'PNG', x, topY, d.w, logoH);
          x += d.w + gap;
        });
      } else {
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(13);
        doc.setTextColor(24, 124, 244);
        doc.text('NITROSTACK', cx, 92, { align: 'center' });
      }

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(34);
      doc.setTextColor(17, 24, 39);
      doc.text(title, cx, 172, { align: 'center' });

      doc.setDrawColor(24, 124, 244);
      doc.setLineWidth(2);
      doc.line(cx - 70, 190, cx + 70, 190);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(13);
      doc.setTextColor(90, 100, 115);
      doc.text('This certificate is proudly presented to', cx, 232, {
        align: 'center',
      });

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(30);
      doc.setTextColor(24, 124, 244);
      doc.text(recipientName || 'Recipient', cx, 274, { align: 'center' });

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(13);
      doc.setTextColor(60, 70, 85);
      doc.text(contributionLine, cx, 314, { align: 'center' });
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(15);
      doc.setTextColor(17, 24, 39);
      doc.text(`${universityName} Hackathon`, cx, 338, { align: 'center' });

      if (hackathonDates) {
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(11);
        doc.setTextColor(120, 130, 145);
        doc.text(hackathonDates, cx, 360, { align: 'center' });
      }

      // Dual signatures — Abhishek Pandit (Nitrostack) & Pablo Jiménez Godoy (Wekan)
      const sigY = pageH - 92;
      const drawSignature = (
        centerX: number,
        sig: LoadedImage | null,
        name: string,
        role: string,
      ): void => {
        if (sig) {
          const sigH = 34;
          const sigW = (sigH * sig.width) / sig.height;
          doc.addImage(
            sig.dataUrl,
            'PNG',
            centerX - sigW / 2,
            sigY - sigH - 2,
            sigW,
            sigH,
          );
        }
        doc.setDrawColor(180, 190, 205);
        doc.setLineWidth(1);
        doc.line(centerX - 80, sigY, centerX + 80, sigY);
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(11);
        doc.setTextColor(17, 24, 39);
        doc.text(name, centerX, sigY + 16, { align: 'center' });
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9);
        doc.setTextColor(120, 130, 145);
        doc.text(role, centerX, sigY + 29, { align: 'center' });
      };
      drawSignature(
        pageW * 0.3,
        assets.signature,
        'Abhishek Pandit',
        'CEO, Nitrostack',
      );
      drawSignature(
        pageW * 0.7,
        assets.pabloSignature,
        'Pablo Jiménez Godoy',
        'CEO, Wekan Enterprises',
      );

      if (qrDataUrl) {
        const qrSize = 74;
        const qrX = pageW - 60 - qrSize;
        const qrY = pageH - 60 - qrSize;
        doc.addImage(qrDataUrl, 'PNG', qrX, qrY, qrSize, qrSize);
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(7.5);
        doc.setTextColor(120, 130, 145);
        doc.text('Scan to verify', qrX + qrSize / 2, qrY + qrSize + 10, {
          align: 'center',
        });
      }

      const safe = (s: string): string =>
        s.replace(/[^a-z0-9]+/gi, '-').toLowerCase();
      doc.save(
        `${safe(recipientName || 'recipient')}-${safe(
          universityName,
        )}-certificate.pdf`,
      );
    } finally {
      setGenerating(false);
    }
  };

  const certificateSection = !unlocked ? (
    <section className="rounded-2xl border border-white/10 bg-white/[0.02] p-10 text-center">
      <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-500/10 ring-1 ring-amber-500/30">
        <Award className="h-7 w-7 text-amber-400" />
      </div>
      <h2 className="text-lg font-bold text-white">Certificate center</h2>
      <p className="mx-auto mt-2 max-w-md text-sm text-white/60">
        {lockedHint ||
          'Once the hackathon is closed by the organizers, your certificate will unlock here, ready to download and share.'}
      </p>
      <div className="mx-auto mt-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-xs text-white/60">
        <Lock className="h-3.5 w-3.5" /> Unlocks after the hackathon closes
      </div>
    </section>
  ) : (
    <section className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8">
      <div className="mb-6 flex items-center gap-2">
        <Award className="h-4 w-4 text-amber-400" />
        <h2 className="text-sm font-bold uppercase tracking-wider text-white/70">
          Your certificate
        </h2>
      </div>

      {/* On-screen preview */}
      <div className="mx-auto max-w-2xl rounded-2xl border-4 border-[#187CF4]/70 bg-gradient-to-b from-white to-slate-50 p-8 text-center shadow-xl">
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/nitrostack.png" alt="Nitrostack" className="h-8 w-auto" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/mcptothemoon.png"
            alt="MCP to the Moon"
            className="h-9 w-auto rounded"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/wekan-logo.png"
            alt="Wekan Enterprises"
            className="h-7 w-auto rounded"
          />
        </div>
        <h3 className="mt-6 text-2xl font-extrabold text-slate-900 sm:text-3xl">
          {title}
        </h3>
        <div className="mx-auto mt-3 h-0.5 w-16 rounded bg-[#187CF4]" />
        <p className="mt-6 text-sm text-slate-500">
          This certificate is proudly presented to
        </p>
        <p className="mt-2 text-2xl font-bold text-[#187CF4]">
          {recipientName || 'Recipient'}
        </p>
        <p className="mt-4 text-sm text-slate-600">{contributionLine}</p>
        <p className="text-base font-bold text-slate-900">
          {universityName} Hackathon
        </p>
        {hackathonDates && (
          <p className="mt-1 text-xs text-slate-400">{hackathonDates}</p>
        )}

        <div className="mt-8 flex flex-wrap items-end justify-center gap-x-12 gap-y-6">
          <div className="flex flex-col items-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/abhishek-pandit-sign.jpg"
              alt="Abhishek Pandit signature"
              className="h-12 w-auto"
            />
            <div className="mt-1 h-px w-40 bg-slate-300" />
            <p className="mt-1.5 text-sm font-bold text-slate-900">
              Abhishek Pandit
            </p>
            <p className="text-xs text-slate-500">CEO, Nitrostack</p>
          </div>
          <div className="flex flex-col items-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/pablo-signature.jpg"
              alt="Pablo Jiménez Godoy signature"
              className="h-12 w-auto"
            />
            <div className="mt-1 h-px w-40 bg-slate-300" />
            <p className="mt-1.5 text-sm font-bold text-slate-900">
              Pablo Jiménez Godoy
            </p>
            <p className="text-xs text-slate-500">CEO, Wekan Enterprises</p>
          </div>
        </div>

        {qrDataUrl && (
          <div className="mt-6 flex flex-col items-center gap-1.5 border-t border-slate-200 pt-5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={qrDataUrl}
              alt="Certificate verification QR code"
              className="h-24 w-24 rounded-lg border border-slate-200"
            />
            <p className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              <ShieldCheck className="h-3 w-3" /> Scan to verify authenticity
            </p>
          </div>
        )}
      </div>

      {verifyUrl && (
        <p className="mt-4 text-center text-xs text-white/50">
          Anyone can verify this certificate at{' '}
          <a
            href={verifyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#187CF4] hover:underline"
          >
            this link
          </a>
          .
        </p>
      )}

      <div className="mt-6 flex justify-center">
        <button
          type="button"
          onClick={downloadCertificate}
          disabled={generating}
          className="inline-flex items-center gap-2 rounded-xl bg-[#187CF4] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#187CF4]/90 disabled:opacity-60"
        >
          {generating ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Download className="h-4 w-4" />
          )}
          Download certificate (PDF)
        </button>
      </div>
    </section>
  );

  if (!credentialId) return certificateSection;

  return (
    <div className="space-y-6">
      {certificateSection}
      <CreatorBadge
        unlocked={unlocked}
        recipientName={recipientName}
        credentialId={credentialId}
        credentialUrl={verifyUrl}
        universityName={universityName}
        roleLabel={badgeRoleLabel}
      />
    </div>
  );
}
