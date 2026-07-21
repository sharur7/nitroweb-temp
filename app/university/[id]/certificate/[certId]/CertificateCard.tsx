'use client';

import React from 'react';

import { useState } from 'react';
import { Download, Linkedin, Loader2, Copy, Check } from 'lucide-react';
import jsPDF from 'jspdf';

interface CertificateCardProps {
  memberName: string;
  teamName?: string | null;
  universityName: string;
  hackathonDates?: string | null;
  certificateUrl: string;
  role?: 'Participant' | 'Volunteer' | 'Judge';
}

const LINKEDIN_TAGS = '@NitroStack @mcptothemoon @Wekan';
const HASHTAGS = '#MCPToTheMoon #NitroStack #Hackathon #BuildInPublic #MCP #AIAgents';

export function CertificateCard({
  memberName,
  teamName,
  universityName,
  hackathonDates,
  certificateUrl,
  role = 'Participant',
}: CertificateCardProps): React.ReactElement {
  const [generating, setGenerating] = useState(false);
  const [copied, setCopied] = useState(false);

  // Build the suggested LinkedIn post
  const linkedInText =
    role === 'Judge'
      ? `🚀 Proud to have served as a judge at the ${universityName} NitroStack MCP to the Moon Hackathon!\n\nAmazing experience reviewing agentic AI builds on the Model Context Protocol.\n\nGrateful to ${LINKEDIN_TAGS} for hosting this incredible builder community. 🙌\n\n🏅 My verified certificate: ${certificateUrl}\n\n${HASHTAGS}`
      : role === 'Volunteer'
        ? `🚀 Proud to have volunteered at the ${universityName} NitroStack MCP to the Moon Hackathon!\n\nGrateful to ${LINKEDIN_TAGS} for an incredible community experience. 🙌\n\n🏅 My verified certificate: ${certificateUrl}\n\n${HASHTAGS}`
        : `🚀 Proud to have participated in the NitroStack MCP to the Moon Hackathon!\n\nBuilt with MCP, Wekan & NitroStack cloud infrastructure as part of team "${teamName}".\n\nGrateful to ${LINKEDIN_TAGS} for an incredible hackathon experience — amazing mentors, real infra, and a great community. 🙌\n\n🏅 My verified certificate: ${certificateUrl}\n\n${HASHTAGS}`;

  const openLinkedIn = () => {
    const url = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(certificateUrl)}&summary=${encodeURIComponent(linkedInText)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const copySuggestion = async () => {
    try {
      await navigator.clipboard.writeText(linkedInText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // fallback: select text
    }
  };

  const downloadPdf = async () => {
    if (generating) return;
    setGenerating(true);
    try {
      // Dynamically load logos as data URLs
      const loadImg = (src: string): Promise<{ dataUrl: string; w: number; h: number } | null> =>
        new Promise((resolve) => {
          const img = new Image();
          img.crossOrigin = 'anonymous';
          img.onload = () => {
            try {
              const c = document.createElement('canvas');
              c.width = img.naturalWidth;
              c.height = img.naturalHeight;
              c.getContext('2d')!.drawImage(img, 0, 0);
              resolve({ dataUrl: c.toDataURL('image/png'), w: img.naturalWidth, h: img.naturalHeight });
            } catch { resolve(null); }
          };
          img.onerror = () => resolve(null);
          img.src = src;
        });

      const [nitrostack, mcp, wekan, abhiSign, pabloSign] = await Promise.all([
        loadImg('/assets/nitrostack.png'),
        loadImg('/assets/mcptothemoon.png'),
        loadImg('/assets/wekan-logo.png'),
        loadImg('/assets/abhishek-pandit-sign.jpg'),
        loadImg('/assets/pablo-signature.jpg'),
      ]);

      const doc = new jsPDF({ orientation: 'landscape', unit: 'pt', format: 'a4' });
      const W = doc.internal.pageSize.getWidth();
      const H = doc.internal.pageSize.getHeight();
      const cx = W / 2;

      // Background
      doc.setFillColor(252, 252, 253);
      doc.rect(0, 0, W, H, 'F');

      // Borders
      doc.setDrawColor(24, 124, 244); doc.setLineWidth(4);
      doc.rect(24, 24, W - 48, H - 48);
      doc.setDrawColor(150, 190, 240); doc.setLineWidth(1);
      doc.rect(36, 36, W - 72, H - 72);

      // Logo row
      const logos = [nitrostack, mcp, wekan].filter(Boolean) as { dataUrl: string; w: number; h: number }[];
      if (logos.length) {
        const lh = 30; const gap = 28;
        const dims = logos.map((l) => ({ l, w: (lh * l.w) / l.h }));
        const tw = dims.reduce((s, d) => s + d.w, 0) + gap * (dims.length - 1);
        let x = cx - tw / 2;
        dims.forEach((d) => { doc.addImage(d.l.dataUrl, 'PNG', x, 60, d.w, lh); x += d.w + gap; });
      } else {
        doc.setFont('helvetica', 'bold'); doc.setFontSize(13); doc.setTextColor(24, 124, 244);
        doc.text('NITROSTACK', cx, 92, { align: 'center' });
      }

      // Title
      doc.setFont('helvetica', 'bold'); doc.setFontSize(34); doc.setTextColor(17, 24, 39);
      doc.text(
        role === 'Participant'
          ? 'Certificate of Participation'
          : role === 'Volunteer'
            ? 'Certificate of Volunteering'
            : 'Certificate of Judging',
        cx,
        172,
        { align: 'center' },
      );

      // Divider
      doc.setDrawColor(24, 124, 244); doc.setLineWidth(2);
      doc.line(cx - 70, 190, cx + 70, 190);

      // Presented to
      doc.setFont('helvetica', 'normal'); doc.setFontSize(13); doc.setTextColor(90, 100, 115);
      doc.text('This certificate is proudly presented to', cx, 232, { align: 'center' });

      // Name
      doc.setFont('helvetica', 'bold'); doc.setFontSize(30); doc.setTextColor(24, 124, 244);
      doc.text(memberName, cx, 274, { align: 'center' });

      // Body
      doc.setFont('helvetica', 'normal'); doc.setFontSize(13); doc.setTextColor(60, 70, 85);
      let bodyText = `for participating as a member of team "${teamName}" in the`;
      if (role === 'Volunteer') bodyText = 'for volunteering their time and effort at the';
      if (role === 'Judge') bodyText = 'for serving as a member of the judging panel at the';
      doc.text(bodyText, cx, 314, { align: 'center' });
      doc.setFont('helvetica', 'bold'); doc.setFontSize(15); doc.setTextColor(17, 24, 39);
      doc.text(`${universityName} Hackathon`, cx, 338, { align: 'center' });

      if (hackathonDates) {
        doc.setFont('helvetica', 'normal'); doc.setFontSize(11); doc.setTextColor(120, 130, 145);
        doc.text(hackathonDates, cx, 360, { align: 'center' });
      }

      // Signatures
      const sigY = H - 92;
      const drawSig = (cx2: number, sig: typeof abhiSign, name: string, role: string) => {
        if (sig) {
          const sh = 34; const sw = (sh * sig.w) / sig.h;
          doc.addImage(sig.dataUrl, 'PNG', cx2 - sw / 2, sigY - sh - 2, sw, sh);
        }
        doc.setDrawColor(180, 190, 205); doc.setLineWidth(1);
        doc.line(cx2 - 80, sigY, cx2 + 80, sigY);
        doc.setFont('helvetica', 'bold'); doc.setFontSize(11); doc.setTextColor(17, 24, 39);
        doc.text(name, cx2, sigY + 16, { align: 'center' });
        doc.setFont('helvetica', 'normal'); doc.setFontSize(9); doc.setTextColor(120, 130, 145);
        doc.text(role, cx2, sigY + 29, { align: 'center' });
      };
      drawSig(W * 0.3, abhiSign, 'Abhishek Pandit', 'CEO, Nitrostack');
      drawSig(W * 0.7, pabloSign, 'Pablo Jiménez Godoy', 'CEO, Wekan Enterprises');

      // Cert URL at bottom
      doc.setFont('helvetica', 'normal'); doc.setFontSize(7); doc.setTextColor(120, 130, 145);
      doc.text(`Verify: ${certificateUrl}`, cx, H - 32, { align: 'center' });

      const safe = (s: string) => s.replace(/[^a-z0-9]+/gi, '-').toLowerCase();
      doc.save(`${safe(memberName)}-${safe(universityName)}-certificate.pdf`);
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="w-full space-y-4">
      {/* Visual certificate */}
      <div className="overflow-hidden rounded-2xl border-2 border-signal-blue/60 bg-gradient-to-b from-white to-slate-50 shadow-lg">
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 border-b border-slate-200 px-8 py-6">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/nitrostack.png" alt="Nitrostack" className="h-7 w-auto" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/mcptothemoon.png" alt="MCP to the Moon" className="h-8 w-auto rounded" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/wekan-logo.png" alt="Wekan Enterprises" className="h-6 w-auto rounded" />
        </div>

        <div className="px-8 py-8 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">
            {role === 'Participant'
              ? 'Certificate of Participation'
              : role === 'Volunteer'
                ? 'Certificate of Volunteering'
                : 'Certificate of Judging'}
          </p>
          <div className="mx-auto mt-3 h-0.5 w-14 rounded bg-signal-blue" />
          <p className="mt-6 text-sm text-slate-500">This certificate is proudly presented to</p>
          <p className="mt-2 text-3xl font-extrabold text-signal-blue">{memberName}</p>
          <p className="mt-4 text-sm text-slate-600">
            {role === 'Participant' && (
              <>
                for participating as a member of team{' '}
                <span className="font-semibold text-slate-900">&ldquo;{teamName}&rdquo;</span>{' '}
                in the
              </>
            )}
            {role === 'Volunteer' && <>for volunteering their time and effort at the</>}
            {role === 'Judge' && <>for serving as a member of the judging panel at the</>}
          </p>
          <p className="text-base font-bold text-slate-900">{universityName} Hackathon</p>
          {hackathonDates && <p className="mt-1 text-xs text-slate-400">{hackathonDates}</p>}

          <div className="mt-8 flex flex-wrap items-end justify-center gap-x-14 gap-y-6 border-t border-slate-200 pt-6">
            <div className="flex flex-col items-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/abhishek-pandit-sign.jpg" alt="Abhishek Pandit signature" className="h-10 w-auto" />
              <div className="mt-1 h-px w-36 bg-slate-300" />
              <p className="mt-1.5 text-sm font-bold text-slate-900">Abhishek Pandit</p>
              <p className="text-xs text-slate-500">CEO, Nitrostack</p>
            </div>
            <div className="flex flex-col items-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/pablo-signature.jpg" alt="Pablo Jiménez Godoy signature" className="h-10 w-auto" />
              <div className="mt-1 h-px w-36 bg-slate-300" />
              <p className="mt-1.5 text-sm font-bold text-slate-900">Pablo Jiménez Godoy</p>
              <p className="text-xs text-slate-500">CEO, Wekan Enterprises</p>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-200 bg-slate-50 px-6 py-2.5 text-center text-[10px] text-slate-400">
          Authenticity verified by NitroStack &mdash; {certificateUrl}
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={downloadPdf}
          disabled={generating}
          className="inline-flex items-center gap-2 rounded-xl bg-signal-blue px-5 py-2.5 text-sm font-semibold text-white transition hover:brightness-110 disabled:opacity-60"
        >
          {generating ? <Loader2 className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />}
          Download PDF
        </button>

        <button
          type="button"
          onClick={openLinkedIn}
          className="inline-flex items-center gap-2 rounded-xl border border-[#0077b5] bg-[#0077b5]/10 px-5 py-2.5 text-sm font-semibold text-[#0077b5] transition hover:bg-[#0077b5]/20"
        >
          <Linkedin className="h-4 w-4" /> Share on LinkedIn
        </button>
      </div>

      {/* LinkedIn post suggestion */}
      <div className="rounded-xl border border-[#0077b5]/30 bg-[#0077b5]/[0.04] p-5">
        <div className="mb-3 flex items-center justify-between">
          <p className="text-xs font-bold uppercase tracking-widest text-[#0077b5]">
            📣 Suggested LinkedIn post
          </p>
          <button
            type="button"
            onClick={copySuggestion}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#0077b5]/30 px-2.5 py-1 text-xs font-semibold text-[#0077b5] transition hover:bg-[#0077b5]/10"
          >
            {copied ? <><Check className="h-3 w-3" /> Copied!</> : <><Copy className="h-3 w-3" /> Copy</>}
          </button>
        </div>
        <pre className="whitespace-pre-wrap rounded-lg bg-white/60 p-3 text-xs leading-relaxed text-slate-700 backdrop-blur">
          {linkedInText}
        </pre>
      </div>
    </div>
  );
}
