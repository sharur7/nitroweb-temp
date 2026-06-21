'use client';

import { Pencil } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import Image from 'next/image';
import { getAvatarById } from '@/components/creator-pass/avatars';
import { useInteractiveCardTilt } from '@/components/ui/card-7';
import { useDeviceMotion } from '@/lib/use-device-motion';
import PixelGateReveal from './PixelGateReveal';
import { usePassBrand } from './PassBrandProvider';
import type { PassProfile } from './types';

interface PassCreatorBadgeCardProps {
  profile: PassProfile;
  revealOnMount?: boolean;
  onEditAvatar?: () => void;
  isAvatarUpdating?: boolean;
}

function FieldRow({
  label,
  value,
  muted,
}: {
  label: string;
  value: string;
  muted?: boolean;
}) {
  return (
    <div
      className={`flex min-h-[58px] flex-col justify-center gap-1.5 rounded-2xl border px-3.5 py-3 font-poppins sm:min-h-[62px] sm:px-4 sm:py-3.5 ${
        muted ? 'border-white/[0.06] bg-black/25' : 'border-white/[0.1] bg-white/[0.04]'
      }`}
    >
      <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-white/45 sm:text-[11px]">
        {label}
      </span>
      <span
        className={`break-all text-[14px] font-semibold leading-tight sm:text-[15px] ${
          muted ? 'text-white/40' : 'text-white'
        }`}
      >
        {value}
      </span>
    </div>
  );
}

export default function PassCreatorBadgeCard({
  profile,
  revealOnMount = true,
  onEditAvatar,
  isAvatarUpdating = false,
}: PassCreatorBadgeCardProps) {
  const reduce = useReducedMotion();
  const { passCardWidth, ready, preferLightMotion } = useDeviceMotion();
  const avatar = getAvatarById(profile.avatarId);
  const brand = usePassBrand();

  const width = Math.min(ready ? passCardWidth : 300, 348);
  const enableTilt = !reduce;

  const { cardRef, style: tiltStyle, handlers } = useInteractiveCardTilt({
    enabled: enableTilt,
    maxRotate: preferLightMotion ? 6 : 8,
    scale: preferLightMotion ? 1.03 : 1.05,
  });

  const card = (
    <motion.div
      className="pass-creator-card-swing"
      animate={reduce ? undefined : { rotate: [-0.4, 0.4, -0.4] }}
      transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
    >
      <div
        ref={cardRef}
        {...handlers}
        style={{
          ...tiltStyle,
          touchAction: enableTilt ? 'none' : undefined,
        }}
        className="relative w-full overflow-hidden rounded-[30px] border border-white/20 shadow-[0_32px_80px_-20px_rgba(5,163,253,0.45),inset_0_0_0_1px_rgba(255,255,255,0.08)]"
      >
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(155deg, #0d1230 0%, #0a1635 32%, #050918 70%, #03060f 100%)',
          }}
        />

        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-0"
          animate={reduce ? undefined : { y: ['-5%', '8%', '-5%'] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            background:
              'radial-gradient(ellipse 90% 52% at 50% 22%, rgba(5,163,253,0.34) 0%, rgba(24,124,244,0.14) 45%, transparent 70%)',
          }}
        />

        <div
          aria-hidden
          className="absolute inset-0 z-0"
          style={{
            background:
              'radial-gradient(110% 80% at 20% -10%, rgba(24,124,244,0.28) 0%, transparent 55%), radial-gradient(80% 60% at 100% 100%, rgba(5,163,253,0.16) 0%, transparent 60%)',
          }}
        />

        {!reduce && !preferLightMotion && (
          <motion.div
            aria-hidden
            className="pointer-events-none absolute -inset-y-2 -left-1/3 z-[1] w-1/4 rotate-[14deg] mix-blend-screen"
            style={{
              background:
                'linear-gradient(90deg, transparent, rgba(255,255,255,0.18) 50%, transparent)',
            }}
            animate={{ x: ['-25%', '520%'] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', repeatDelay: 3 }}
          />
        )}

        <div className="relative z-10 flex flex-col px-5 pb-7 pt-5 font-poppins sm:px-6 sm:pb-8 sm:pt-6">
          <div className="flex items-center justify-between">
            {brand.partner ? (
              <span
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.06] px-2.5 py-1 text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#9BD0FF]/90 backdrop-blur-md"
                aria-label={`${brand.name} × ${brand.partner.name} edition`}
              >
                <span className="relative h-3 w-3 overflow-hidden rounded-full bg-black ring-1 ring-white/15">
                  <Image
                    src={brand.partner.logoUrl}
                    alt=""
                    fill
                    sizes="12px"
                    className="object-contain p-[1px]"
                    unoptimized={brand.partner.logoUrl.startsWith('http')}
                  />
                </span>
                <span>{brand.partner.name} edition</span>
              </span>
            ) : (
              <span />
            )}
            <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-black p-2.5 shadow-[0_4px_16px_rgba(0,0,0,0.35)] ring-1 ring-white/10">
              <span className="relative h-full w-full">
                <Image
                  src={brand.logoUrl}
                  alt={brand.name}
                  fill
                  sizes="24px"
                  className="object-contain"
                  unoptimized={brand.logoUrl.startsWith('http')}
                />
              </span>
            </span>
          </div>

          <div className="mt-6 flex flex-col items-center text-center sm:mt-7">
            <div className="relative">
              <div
                className="relative h-[88px] w-[88px] overflow-hidden rounded-2xl ring-2 ring-[#05A3FD]/40 sm:h-[96px] sm:w-[96px]"
                style={{
                  boxShadow:
                    '0 0 32px rgba(5,163,253,0.45), inset 0 0 0 1px rgba(255,255,255,0.15)',
                }}
              >
                {profile.customPhotoUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={profile.customPhotoUrl}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                ) : profile.avatarPreviewUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={profile.avatarPreviewUrl}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                ) : profile.pictureUrl &&
                  (profile.pictureUrl.startsWith('http://') ||
                    profile.pictureUrl.startsWith('https://')) ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={profile.pictureUrl}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                ) : (
                  avatar.render({ className: 'h-full w-full' })
                )}
                {isAvatarUpdating && (
                  <span className="absolute inset-0 flex items-center justify-center bg-black/50">
                    <span className="h-6 w-6 animate-spin rounded-full border-2 border-white/25 border-t-[#05A3FD]" />
                  </span>
                )}
              </div>
              {onEditAvatar && (
                <button
                  type="button"
                  onClick={onEditAvatar}
                  disabled={isAvatarUpdating}
                  className="group/edit absolute -bottom-1 -right-1 flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#06070A] bg-white text-[#06070A] shadow-[0_4px_16px_rgba(0,0,0,0.22)] transition-all hover:scale-110 hover:shadow-[0_6px_22px_rgba(0,0,0,0.28)] hover:ring-4 hover:ring-white/25 active:scale-95 disabled:opacity-60"
                  aria-label="Edit character or photo"
                >
                  <Pencil className="h-4 w-4 fill-current" strokeWidth={2} aria-hidden />
                  <span className="pointer-events-none absolute -bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-black/80 px-2 py-0.5 font-poppins text-[10px] font-semibold text-white opacity-0 transition-opacity group-hover/edit:opacity-100 group-focus-visible/edit:opacity-100">
                    Edit
                  </span>
                </button>
              )}
            </div>
            <h2 className="mt-5 max-w-full px-2 font-poppins text-[clamp(1.35rem,5vw,1.6rem)] font-bold leading-tight tracking-[-0.02em] text-white">
              {profile.name}
            </h2>
            <p className="pass-creator-card-subtitle mt-2.5">{brand.cardSubtitle}</p>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:mt-6 sm:gap-3.5">
            <FieldRow label="Status" value={profile.status} muted />
            <FieldRow label="Apps Built" value={profile.appsBuilt} muted />
            <FieldRow label="Creator ID" value={profile.referralId} />
            <FieldRow label="Rank" value={profile.rank} />
          </div>
        </div>
      </div>
    </motion.div>
  );

  return (
    <div className="relative mx-auto w-full" style={{ maxWidth: width }}>
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 rounded-[32px] blur-3xl"
        animate={
          reduce
            ? undefined
            : {
                opacity: [0.35, 0.55, 0.35],
                y: [14, -4, 14],
                scale: [0.95, 1.02, 0.95],
              }
        }
        transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
        style={{ background: 'rgba(5,163,253,0.32)' }}
      />

      <PixelGateReveal enabled={revealOnMount} maskColor="#06070A" borderRadius={30}>
        {card}
      </PixelGateReveal>
    </div>
  );
}
