'use client';

import { motion } from 'framer-motion';
import { ArrowLeft, Mail, Calendar, ExternalLink, Download } from 'lucide-react';
import type { TeamProfile } from '@/lib/team-profiles-api';
import { PositionHat, getRoleCategory } from './PositionHat';

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

export interface PersonaSection {
  title: string;
  items: { icon: React.ReactNode; text: string }[];
}

export interface PersonaCTA {
  label: string;
  href: string;
  primary?: boolean;
  icon?: React.ReactNode;
}

export interface PersonaPageProps {
  profile: TeamProfile;
  persona: string;
  headline: string;
  subline: string;
  gradient: string;
  accentColor: string;
  sections: PersonaSection[];
  ctas: PersonaCTA[];
  stats?: { label: string; value: string }[];
}

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export function PersonaPage({
  profile,
  persona,
  headline,
  subline,
  accentColor,
  sections,
  ctas,
  stats,
}: PersonaPageProps) {
  const accentMap: Record<string, { bg: string; text: string; border: string; glow: string; dot: string }> = {
    amber: {
      bg: 'bg-amber-500/10',
      text: 'text-amber-300',
      border: 'border-amber-500/25',
      glow: 'from-amber-600/5',
      dot: 'bg-amber-400',
    },
    emerald: {
      bg: 'bg-emerald-500/10',
      text: 'text-emerald-300',
      border: 'border-emerald-500/25',
      glow: 'from-emerald-600/5',
      dot: 'bg-emerald-400',
    },
    cyan: {
      bg: 'bg-cyan-500/10',
      text: 'text-cyan-300',
      border: 'border-cyan-500/25',
      glow: 'from-cyan-600/5',
      dot: 'bg-cyan-400',
    },
    violet: {
      bg: 'bg-violet-500/10',
      text: 'text-violet-300',
      border: 'border-violet-500/25',
      glow: 'from-violet-600/5',
      dot: 'bg-violet-400',
    },
  };

  const accent = accentMap[accentColor] ?? accentMap.violet;
  const roleMeta = getRoleCategory(profile.role);

  return (
    <div className="min-h-screen bg-[#070709] text-zinc-100 flex items-center justify-center p-3 sm:p-4 py-8 relative overflow-y-auto">
      {/* High-end ambient lighting */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-gradient-to-b from-white/[0.04] via-transparent to-transparent rounded-full blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff04_1px,transparent_1px)] [background-size:20px_20px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-md my-auto"
      >
        <div className="rounded-3xl overflow-hidden border border-white/[0.1] bg-[#0c0d12]/95 backdrop-blur-2xl shadow-[0_24px_64px_rgba(0,0,0,0.85)]">
          {/* Header */}
          <div className="relative px-4 sm:px-6 pt-5 pb-5 sm:pb-6 bg-[#10121a] border-b border-white/[0.06]">
            {/* Top row: Back button + NitroStack Logo + Persona Badge */}
            <div className="flex items-center justify-between mb-5">
              <a
                href={`/team/${profile.profileId}`}
                className="flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Back
              </a>

              {/* Official NitroStack White Logo */}
              <a
                href="https://nitrostack.ai"
                target="_blank"
                rel="noopener noreferrer"
                className="opacity-90 hover:opacity-100 transition-opacity"
              >
                <img
                  src="/assets/white_logo.png"
                  alt="NitroStack"
                  className="h-4.5 w-auto object-contain"
                />
              </a>

              <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider ${accent.bg} ${accent.text} ${accent.border} border`}>
                {persona}
              </span>
            </div>

            {/* Team member mini-card with perched position hat */}
            <div className="flex items-center gap-3 mb-5 p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06]">
              <div className="relative flex-shrink-0">
                {/* Mini Position Hat — Tilted Slightly Left */}
                <div className="absolute -top-5 left-[42%] -translate-x-1/2 z-20 pointer-events-auto">
                  <PositionHat
                    role={profile.role}
                    size={44}
                  />
                </div>

                {profile.avatarUrl ? (
                  <img
                    src={profile.avatarUrl}
                    alt={profile.name}
                    className="w-11 h-11 rounded-full object-cover border-2 border-zinc-700 shadow-md"
                  />
                ) : (
                  <div className="w-11 h-11 rounded-full bg-zinc-800 border-2 border-zinc-700 flex items-center justify-center text-sm font-bold text-white shadow-md">
                    {profile.name.charAt(0).toUpperCase()}
                  </div>
                )}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-white leading-tight truncate">
                  {profile.name}
                </p>
                {profile.role && (
                  <p className="text-[11px] text-zinc-400 truncate mt-0.5">
                    {profile.role} · NitroStack
                  </p>
                )}
              </div>
            </div>

            {/* Headline */}
            <h1 className="text-lg sm:text-xl font-bold text-white tracking-tight leading-snug font-heading break-words">
              {headline}
            </h1>
            <p className="mt-2 text-xs text-zinc-400 leading-relaxed break-words">
              {subline}
            </p>
          </div>

          {/* Stats bar */}
          {stats && stats.length > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25, duration: 0.4 }}
              className="grid grid-cols-3 divide-x divide-white/[0.06] px-2 sm:px-4 py-3 border-b border-white/[0.06] bg-black/20 text-center"
            >
              {stats.map((stat, i) => (
                <div key={i} className="px-1 flex flex-col items-center justify-center min-w-0">
                  <p className={`text-sm sm:text-base font-bold font-heading tracking-tight ${accent.text} truncate max-w-full`}>
                    {stat.value}
                  </p>
                  <p className="text-[8.5px] sm:text-[10px] text-zinc-400 uppercase tracking-tight sm:tracking-wider mt-0.5 leading-tight text-center break-words max-w-full">
                    {stat.label}
                  </p>
                </div>
              ))}
            </motion.div>
          )}

          {/* Content sections */}
          <div className="px-4 sm:px-6 py-5 sm:py-6 space-y-4 sm:space-y-5">
            {sections.map((section, si) => (
              <motion.div
                key={si}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + si * 0.1, duration: 0.4 }}
              >
                <h2 className="text-[10px] font-semibold uppercase tracking-widest text-zinc-500 mb-2">
                  {section.title}
                </h2>
                <div className="space-y-2">
                  {section.items.map((item, ii) => (
                    <div
                      key={ii}
                      className="flex items-start gap-2.5 sm:gap-3 p-2.5 sm:p-3 rounded-xl bg-white/[0.02] border border-white/[0.05]"
                    >
                      <div className={`mt-0.5 flex-shrink-0 ${accent.text}`}>
                        {item.icon}
                      </div>
                      <p className="text-xs text-zinc-300 leading-relaxed break-words min-w-0">{item.text}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.4 }}
              className="space-y-2.5 pt-2"
            >
              {ctas.map((cta, i) => (
                <a
                  key={i}
                  href={cta.href}
                  {...(cta.href.startsWith('mailto:')
                    ? {}
                    : { target: '_blank', rel: 'noopener noreferrer' })}
                  className={
                    cta.primary
                      ? 'flex items-center justify-center gap-2 w-full px-4 sm:px-5 py-3 sm:py-3.5 rounded-xl bg-white text-zinc-950 text-xs sm:text-sm font-semibold hover:bg-zinc-200 transition-all duration-200 shadow-[0_4px_24px_rgba(255,255,255,0.12)] text-center'
                      : 'flex items-center justify-center gap-2 w-full px-4 sm:px-5 py-3 sm:py-3.5 rounded-xl bg-white/[0.04] border border-white/[0.08] text-zinc-300 text-xs sm:text-sm font-medium hover:bg-white/[0.08] hover:text-white transition-all duration-200 text-center'
                  }
                >
                  <span className="flex-shrink-0">{cta.icon}</span>
                  <span className="truncate">{cta.label}</span>
                </a>
              ))}
            </motion.div>

            {/* Direct Contact fallback */}
            {profile.email && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.65, duration: 0.3 }}
                className="pt-2 flex items-center justify-center gap-1.5 text-xs text-zinc-500 flex-wrap text-center"
              >
                <Mail className="w-3 h-3 text-zinc-600 flex-shrink-0" />
                <span className="flex-shrink-0">Direct email:</span>
                <a href={`mailto:${profile.email}`} className={`${accent.text} hover:underline truncate max-w-[200px] sm:max-w-none`}>
                  {profile.email}
                </a>
              </motion.div>
            )}
          </div>
        </div>

        {/* Executive watermark */}
        <p className="mt-4 text-center text-[10px] text-zinc-600 tracking-wider">
          nitrostack.ai · Digital Business Card
        </p>
      </motion.div>
    </div>
  );
}
