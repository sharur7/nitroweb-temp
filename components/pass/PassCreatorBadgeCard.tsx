'use client';

import { useRef } from 'react';
import { PassCameraIcon } from './PassIcons';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import NitroLogo from '@/components/creator-pass/NitroLogo';
import { getAvatarById } from '@/components/creator-pass/avatars';
import { useDeviceMotion } from '@/lib/use-device-motion';
import PixelGateReveal from './PixelGateReveal';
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
      className={`flex min-h-[58px] flex-col justify-center gap-1.5 rounded-2xl border px-3.5 py-3 sm:min-h-[62px] sm:px-4 sm:py-3.5 ${
        muted ? 'border-white/[0.06] bg-black/25' : 'border-white/[0.1] bg-white/[0.04]'
      }`}
    >
      <span className="pass-mono text-white/45">
        {label}
      </span>
      <span
        className={`pass-display break-all text-[14px] leading-tight sm:text-[15px] ${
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
  const cardRef = useRef<HTMLDivElement>(null);
  const avatar = getAvatarById(profile.avatarId);

  const width = Math.min(ready ? passCardWidth : 300, 348);
  const enableTilt = !reduce && !preferLightMotion;

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), { stiffness: 200, damping: 24 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), { stiffness: 200, damping: 24 });

  const setPointer = (clientX: number, clientY: number) => {
    if (!cardRef.current || !enableTilt) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set((clientX - rect.left) / rect.width - 0.5);
    mouseY.set((clientY - rect.top) / rect.height - 0.5);
  };

  const reset = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const card = (
    <motion.div
      ref={cardRef}
      onPointerMove={(e) => setPointer(e.clientX, e.clientY)}
      onPointerLeave={reset}
      onPointerCancel={reset}
      style={{
        rotateX: enableTilt ? rotateX : 0,
        rotateY: enableTilt ? rotateY : 0,
        transformStyle: enableTilt ? 'preserve-3d' : undefined,
        perspective: 900,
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
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(110% 80% at 20% -10%, rgba(24,124,244,0.35) 0%, transparent 55%), radial-gradient(80% 60% at 100% 100%, rgba(5,163,253,0.22) 0%, transparent 60%)',
        }}
      />

      {!reduce && !preferLightMotion && (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute -inset-y-2 -left-1/3 w-1/4 rotate-[14deg] mix-blend-screen"
          style={{
            background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.18) 50%, transparent)',
          }}
          animate={{ x: ['-25%', '520%'] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', repeatDelay: 3 }}
        />
      )}

      <div className="relative z-10 flex flex-col px-5 pb-7 pt-5 sm:px-6 sm:pb-8 sm:pt-6">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 rounded-lg bg-white/95 px-2.5 py-1.5">
            <NitroLogo size={14} />
              <span className="pass-display text-[10px] text-[#0A0B10] sm:text-[11px]">
                Creator Pass
              </span>
            </div>
            <span className="pass-chip">Verified</span>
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
                className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#06070A] bg-[#05A3FD] text-[#07080C] shadow-[0_4px_12px_rgba(5,163,253,0.55)] transition-transform hover:scale-105 active:scale-95 disabled:opacity-60"
                aria-label="Change photo or character"
              >
                <PassCameraIcon size={16} />
              </button>
            )}
          </div>
            <h2 className="pass-display mt-5 max-w-full px-2 text-[clamp(1.35rem,5vw,1.6rem)] leading-tight text-white">
              {profile.name}
            </h2>
            <p className="pass-mono mt-2 text-[#9BD0FF]/85">NitroStack Creator</p>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:mt-6 sm:gap-3.5">
          <FieldRow label="Status" value={profile.status} muted />
          <FieldRow label="Apps Built" value={profile.appsBuilt} muted />
          <FieldRow label="Creator ID" value={profile.referralId} />
          <FieldRow label="Rank" value={profile.rank} />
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
                opacity: [0.45, 0.7, 0.45],
                scale: [0.92, 1, 0.92],
              }
        }
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        style={{ background: 'rgba(5,163,253,0.35)', transform: 'translateY(16px)' }}
      />

      <PixelGateReveal
        enabled={revealOnMount}
        maskColor="#06070A"
        borderRadius={30}
      >
        {card}
      </PixelGateReveal>
    </div>
  );
}
