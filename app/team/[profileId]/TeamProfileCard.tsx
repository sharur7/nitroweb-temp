'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mail,
  Calendar,
  Phone,
  Globe,
  ExternalLink,
  Download,
  Share2,
  Check,
  Copy,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import type { TeamProfile } from '@/lib/team-profiles-api';
import { PositionHat, getRoleCategory } from './PositionHat';
import { TEAM_MEETING_URL, teamMailto } from './team-contact';

/* ------------------------------------------------------------------ */
/*  Social icon SVGs (inline for zero-dependency, crisp rendering)    */
/* ------------------------------------------------------------------ */

const socialIcons: Record<string, React.ReactNode> = {
  twitter: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  ),
  linkedin: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  ),
  github: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  ),
  instagram: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
      <path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678a6.162 6.162 0 100 12.324 6.162 6.162 0 100-12.324zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405a1.441 1.441 0 11-2.882 0 1.441 1.441 0 012.882 0z" />
    </svg>
  ),
  youtube: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  ),
  discord: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
      <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189z" />
    </svg>
  ),
  telegram: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
    </svg>
  ),
};

const socialLabels: Record<string, string> = {
  twitter: 'X (Twitter)',
  linkedin: 'LinkedIn',
  github: 'GitHub',
  instagram: 'Instagram',
  youtube: 'YouTube',
  discord: 'Discord',
  telegram: 'Telegram',
};

/* ------------------------------------------------------------------ */
/*  vCard generation                                                  */
/* ------------------------------------------------------------------ */

function generateVCard(profile: TeamProfile): string {
  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `FN:${profile.name}`,
    ...(profile.role ? [`TITLE:${profile.role}`] : []),
    'ORG:NitroStack;nitrostack.ai',
    ...(profile.email ? [`EMAIL;TYPE=WORK:${profile.email}`] : []),
    ...(profile.phone ? [`TEL;TYPE=WORK:${profile.phone}`] : []),
    ...(profile.website ? [`URL:${profile.website}`] : []),
    ...Object.entries(profile.socials || {})
      .filter(([, v]) => v.trim())
      .map(([k, v]) => `X-SOCIALPROFILE;TYPE=${k}:${v}`),
    'END:VCARD',
  ];
  return lines.join('\r\n');
}

function downloadVCard(profile: TeamProfile) {
  const vcard = generateVCard(profile);
  const blob = new Blob([vcard], { type: 'text/vcard;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${profile.profileId}.vcf`;
  a.click();
  URL.revokeObjectURL(url);
}

/* ------------------------------------------------------------------ */
/*  Main Component                                                    */
/* ------------------------------------------------------------------ */

export function TeamProfileCard({ profile }: { profile: TeamProfile }) {
  const [copied, setCopied] = useState(false);
  const [shared, setShared] = useState(false);

  const activeSocials = Object.entries(profile.socials || {}).filter(
    ([, v]) => v.trim() !== '',
  );

  const roleMeta = getRoleCategory(profile.role);

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${profile.name} — NitroStack`,
          text: `${profile.name} (${profile.role || 'NitroStack Team'})`,
          url,
        });
        return;
      } catch {
        /* user cancelled */
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setShared(true);
      setTimeout(() => setShared(false), 2000);
    } catch {
      /* ignore */
    }
  };

  const handleCopyEmail = async () => {
    if (!profile.email) return;
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* ignore */
    }
  };

  return (
    <div className="min-h-screen bg-[#070709] text-zinc-100 flex items-center justify-center p-4 sm:p-6 relative overflow-hidden select-none">
      {/* High-end ambient lighting — clean dark graphite & subtle titanium spotlight */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-gradient-to-b from-white/[0.04] via-transparent to-transparent rounded-full blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff04_1px,transparent_1px)] [background-size:20px_20px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-md"
      >
        {/* Luxury Card Container */}
        <div className="relative rounded-3xl overflow-hidden border border-white/[0.1] bg-[#0c0d12]/95 backdrop-blur-2xl shadow-[0_24px_64px_rgba(0,0,0,0.85),0_0_0_1px_rgba(255,255,255,0.04)]">
          {/* Header Banner with Official NitroStack Logo */}
          <div className="h-36 relative px-6 pt-5 pb-4 bg-[#10121a] border-b border-white/[0.06] flex items-start justify-between overflow-hidden">
            {/* Subtle carbon horizon pattern */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white/[0.05] via-transparent to-transparent pointer-events-none" />

            {/* Official NitroStack White Logo */}
            <a
              href="https://nitrostack.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-10 flex items-center gap-2 group transition-opacity hover:opacity-90"
            >
              <img
                src="/assets/white_logo.png"
                alt="NitroStack"
                className="h-6 w-auto object-contain"
              />
            </a>

            {/* Verified Team Member Badge */}
            <div className="relative z-10 flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] backdrop-blur-md">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-[10px] font-semibold tracking-wider text-zinc-300 uppercase">
                Core Team
              </span>
            </div>
          </div>

          {/* Avatar Section with Perched Position Hat */}
          <div className="flex justify-center -mt-16 relative z-10">
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.15, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="relative group"
            >
              {/* POSITION HAT PERCHED ON TOP OF AVATAR — TILTED SLIGHTLY LEFT */}
              <div className="absolute -top-14 left-[44%] -translate-x-1/2 z-30 pointer-events-auto">
                <PositionHat
                  role={profile.role}
                  size={96}
                />
              </div>

              {/* Avatar Ring — Brushed Platinum & Titanium Bezel */}
              <div className="w-32 h-32 rounded-full p-[2.5px] bg-gradient-to-b from-zinc-400/40 via-zinc-700/30 to-zinc-900 shadow-[0_12px_32px_rgba(0,0,0,0.8)]">
                {profile.avatarUrl ? (
                  <img
                    src={profile.avatarUrl}
                    alt={profile.name}
                    className="w-full h-full rounded-full object-cover border-4 border-[#0c0d12]"
                  />
                ) : (
                  <div className="w-full h-full rounded-full bg-[#141620] border-4 border-[#0c0d12] flex items-center justify-center">
                    <span className="text-3xl font-bold text-white tracking-tight">
                      {profile.name.charAt(0).toUpperCase()}
                    </span>
                  </div>
                )}
              </div>

              {/* Online / Active Verified Pin */}
              <div
                className="absolute bottom-2 right-2 w-5 h-5 rounded-full bg-emerald-500 border-[3px] border-[#0c0d12] shadow-md shadow-emerald-500/20"
                title="Verified Active Team Member"
              />
            </motion.div>
          </div>

          {/* Card Body */}
          <div className="px-6 pb-8 pt-3 text-center">
            {/* Name & Role */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.4 }}
            >
              <h1 className="text-2xl font-bold text-white tracking-tight font-heading">
                {profile.name}
              </h1>

              {profile.role && (
                <div className="mt-1.5 flex items-center justify-center gap-1.5">
                  <p className="text-xs uppercase tracking-[0.16em] font-semibold text-zinc-300">
                    {profile.role}
                  </p>
                </div>
              )}
            </motion.div>

            {/* Bio */}
            {profile.bio && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.35, duration: 0.4 }}
                className="mt-3 text-xs leading-relaxed text-zinc-400 max-w-sm mx-auto"
              >
                {profile.bio}
              </motion.p>
            )}

            {/* Quick Action Contact Pills */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.4 }}
              className="mt-5 flex flex-wrap justify-center gap-2"
            >
              {profile.email && (
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/[0.04] border border-white/[0.08] text-xs font-medium text-zinc-300 hover:text-white hover:bg-white/[0.08] hover:border-white/[0.15] transition-all duration-200"
                >
                  <Mail className="w-3.5 h-3.5 text-zinc-400" />
                  Email
                </a>
              )}
              {profile.phone && (
                <a
                  href={`tel:${profile.phone}`}
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/[0.04] border border-white/[0.08] text-xs font-medium text-zinc-300 hover:text-white hover:bg-white/[0.08] hover:border-white/[0.15] transition-all duration-200"
                >
                  <Phone className="w-3.5 h-3.5 text-zinc-400" />
                  Call
                </a>
              )}
              {profile.website && (
                <a
                  href={profile.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/[0.04] border border-white/[0.08] text-xs font-medium text-zinc-300 hover:text-white hover:bg-white/[0.08] hover:border-white/[0.15] transition-all duration-200"
                >
                  <Globe className="w-3.5 h-3.5 text-zinc-400" />
                  Website
                </a>
              )}
            </motion.div>

            {/* Email quick copy */}
            {profile.email && (
              <div className="mt-2.5 flex items-center justify-center gap-2">
                <span className="text-[11px] text-zinc-500 font-mono truncate max-w-[210px]">
                  {profile.email}
                </span>
                <button
                  onClick={handleCopyEmail}
                  className="text-zinc-500 hover:text-white transition-colors cursor-pointer"
                  title="Copy Email"
                >
                  <AnimatePresence mode="wait">
                    {copied ? (
                      <motion.span
                        key="check"
                        initial={{ scale: 0.5 }}
                        animate={{ scale: 1 }}
                        exit={{ scale: 0.5 }}
                      >
                        <Check className="w-3 h-3 text-emerald-400" />
                      </motion.span>
                    ) : (
                      <motion.span
                        key="copy"
                        initial={{ scale: 0.5 }}
                        animate={{ scale: 1 }}
                        exit={{ scale: 0.5 }}
                      >
                        <Copy className="w-3 h-3" />
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
              </div>
            )}

            {/* Social Icons Strip */}
            {activeSocials.length > 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.3 }}
                className="mt-6"
              >
                <div className="flex items-center gap-3 mb-3.5">
                  <div className="flex-1 h-px bg-white/[0.06]" />
                  <span className="text-[10px] uppercase tracking-widest text-zinc-500 font-medium">
                    Socials
                  </span>
                  <div className="flex-1 h-px bg-white/[0.06]" />
                </div>
                <div className="flex flex-wrap justify-center gap-2">
                  {activeSocials.map(([key, url], i) => (
                    <a
                      key={key}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center w-9 h-9 rounded-lg bg-white/[0.03] border border-white/[0.06] text-zinc-400 hover:text-white hover:bg-white/[0.08] hover:border-white/[0.15] transition-all duration-200"
                      title={socialLabels[key] || key}
                    >
                      {socialIcons[key] || <ExternalLink className="w-3.5 h-3.5" />}
                    </a>
                  ))}
                </div>
              </motion.div>
            )}

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.4 }}
              className="mt-7 space-y-2.5"
            >
              <a
                href={TEAM_MEETING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full px-5 py-3 rounded-xl bg-white text-zinc-950 text-sm font-semibold hover:bg-zinc-200 transition-all duration-200 shadow-[0_4px_24px_rgba(255,255,255,0.14)]"
              >
                <Calendar className="w-4 h-4" />
                Book a 30 minute meeting
              </a>
              <a
                href={teamMailto(profile, 'NitroStack')}
                className="flex items-center justify-center gap-2 w-full px-5 py-3 rounded-xl bg-white/[0.04] border border-white/[0.08] text-zinc-300 text-sm font-medium hover:bg-white/[0.08] hover:text-white transition-all duration-200"
              >
                <Mail className="w-4 h-4" />
                Email
              </a>
            </motion.div>

            {/* Main Call to Action: Save Contact & Share */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.4 }}
              className="mt-7 flex gap-2.5"
            >
              <button
                onClick={() => downloadVCard(profile)}
                className="flex-1 flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white text-zinc-950 text-sm font-semibold hover:bg-zinc-200 transition-all duration-200 shadow-[0_4px_24px_rgba(255,255,255,0.14)] cursor-pointer"
              >
                <Download className="w-4 h-4 text-zinc-950" />
                <span>Save Contact</span>
              </button>

              <button
                onClick={handleShare}
                className="flex items-center justify-center w-12 rounded-xl bg-white/[0.05] border border-white/[0.1] text-zinc-300 hover:text-white hover:bg-white/[0.1] transition-all duration-200 cursor-pointer"
                title="Share Profile"
              >
                <AnimatePresence mode="wait">
                  {shared ? (
                    <motion.span
                      key="shared"
                      initial={{ scale: 0.5 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0.5 }}
                    >
                      <Check className="w-4 h-4 text-emerald-400" />
                    </motion.span>
                  ) : (
                    <motion.span
                      key="share"
                      initial={{ scale: 0.5 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0.5 }}
                    >
                      <Share2 className="w-4 h-4" />
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </motion.div>

            {/* Persona Exploration Cards (Impactful, Classy Dark Tiles) */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.4 }}
              className="mt-7"
            >
              <div className="flex items-center gap-3 mb-3.5">
                <div className="flex-1 h-px bg-white/[0.06]" />
                <span className="text-[10px] uppercase tracking-widest text-zinc-500 font-medium">
                  Explore NitroStack
                </span>
                <div className="flex-1 h-px bg-white/[0.06]" />
              </div>

              <div className="grid grid-cols-2 gap-2">
                {[
                  {
                    href: `/team/${profile.profileId}/investors`,
                    label: 'Investors',
                    desc: 'Metrics & pitch deck',
                    borderHover: 'hover:border-amber-400/40',
                    dotColor: 'bg-amber-400',
                  },
                  {
                    href: `/team/${profile.profileId}/founders`,
                    label: 'Founders',
                    desc: 'Deploy MCP in 5 min',
                    borderHover: 'hover:border-emerald-400/40',
                    dotColor: 'bg-emerald-400',
                  },
                  {
                    href: `/team/${profile.profileId}/developers`,
                    label: 'Developers',
                    desc: 'CLI, SDK & docs',
                    borderHover: 'hover:border-cyan-400/40',
                    dotColor: 'bg-cyan-400',
                  },
                  {
                    href: `/team/${profile.profileId}/partners`,
                    label: 'Partners',
                    desc: 'Ecosystem & integrations',
                    borderHover: 'hover:border-purple-400/40',
                    dotColor: 'bg-purple-400',
                  },
                ].map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className={`group text-left p-3 rounded-xl bg-white/[0.02] border border-white/[0.06] ${item.borderHover} hover:bg-white/[0.04] transition-all duration-200 block`}
                  >
                    <div className="flex items-center gap-1.5 mb-1">
                      <span className={`w-1.5 h-1.5 rounded-full ${item.dotColor}`} />
                      <p className="text-xs font-semibold text-white group-hover:text-white transition-colors">
                        {item.label}
                      </p>
                    </div>
                    <p className="text-[11px] text-zinc-500 leading-tight">
                      {item.desc}
                    </p>
                  </a>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Subtle executive footer watermark */}
        <p className="mt-4 text-center text-[10px] text-zinc-600 tracking-wider">
          nitrostack.ai · Digital Business Card
        </p>
      </motion.div>
    </div>
  );
}
