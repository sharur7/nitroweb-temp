'use client';

import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import AvatarPicker from './AvatarPicker';
import { Magnetic, SplitText, EASE_OUT_EXPO } from './motion-primitives';
import { CreatorPassCard } from '@/components/ui/creator-pass-card';
import { CREATOR_TIER } from './types';
import { useDeviceMotion } from '@/lib/use-device-motion';

interface CreatePassFormProps {
  initialName?: string;
  initialEmail?: string;
  initialAvatarId?: number;
  initialPhoto?: string | null;
  onSubmit: (data: {
    name: string;
    email: string;
    avatarId: number;
    photoDataUrl: string | null;
  }) => void;
}

const EMAIL_RX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function CreatePassForm({
  initialName = '',
  initialEmail = '',
  initialAvatarId = 1,
  initialPhoto = null,
  onSubmit,
}: CreatePassFormProps) {
  const reduce = useReducedMotion();
  const { preferLightMotion, passCardWidth } = useDeviceMotion();
  const [name, setName] = useState(initialName);
  const [email, setEmail] = useState(initialEmail);
  const [avatarId, setAvatarId] = useState(initialAvatarId);
  const [photo, setPhoto] = useState<string | null>(initialPhoto);
  const [touched, setTouched] = useState(false);

  const nameOk = name.trim().length >= 2;
  const emailOk = EMAIL_RX.test(email.trim());
  const valid = nameOk && emailOk;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched(true);
    if (!valid) return;
    onSubmit({
      name: name.trim(),
      email: email.trim(),
      avatarId,
      photoDataUrl: photo,
    });
  };

  // Live preview pass card
  const previewName = name.trim().length >= 1 ? name.trim() : 'Future Builder';

  return (
    <section className="relative w-full overflow-hidden px-4 py-14 sm:px-8 sm:py-28">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="absolute left-1/2 top-1/3 h-[min(520px,90vw)] w-[min(520px,90vw)] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40 sm:opacity-50"
          style={{
            background:
              'radial-gradient(circle, rgba(5,163,253,0.35) 0%, transparent 65%)',
            filter: preferLightMotion ? 'blur(40px)' : 'blur(60px)',
          }}
        />
      </div>

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
        {/* Live preview — first on mobile */}
        <div className="order-1 lg:order-2 lg:col-span-5">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
            className="relative mx-auto flex w-full max-w-[min(100%,320px)] flex-col items-center gap-4"
          >
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#05A3FD]">
              Live preview
            </span>
            <CreatorPassCard
              tier={CREATOR_TIER}
              name={previewName}
              uniqueId="NS-XXXX-NEW"
              avatarId={avatarId}
              photoDataUrl={photo}
              sizePx={passCardWidth}
              interactive={!preferLightMotion}
            />
            <p className="text-center text-[12px] text-white/45">Updates as you type</p>
          </motion.div>
        </div>

        <div className="order-2 lg:order-1 lg:col-span-7">
          <div className="mb-10 text-center lg:text-left">
            <motion.span
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] font-medium text-white/70 backdrop-blur-md"
            >
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#05A3FD]" />
              Step 1 of 1
            </motion.span>
            <h2 className="font-heading text-[clamp(1.75rem,7vw,2.75rem)] font-semibold leading-[1.05] tracking-[-0.025em] text-white">
              <SplitText
                text="Set up your identity."
                as="span"
                by="word"
                stagger={0.07}
                delay={0.15}
              />
            </h2>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.7, ease: EASE_OUT_EXPO }}
              className="mt-3 text-[15px] text-white/55"
            >
              Two fields. One avatar. No passwords.
            </motion.p>
          </div>

          <motion.div
            initial={{
              opacity: 0,
              scale: 0.98,
              filter: preferLightMotion || reduce ? 'none' : 'blur(12px)',
            }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            transition={{ duration: 1, delay: 0.2, ease: EASE_OUT_EXPO }}
            className="relative"
          >
            {/* Animated conic gradient border */}
            {!reduce && !preferLightMotion && (
              <motion.div
                aria-hidden
                className="pointer-events-none absolute -inset-px rounded-3xl opacity-90"
                style={{
                  background:
                    'conic-gradient(from 0deg, rgba(5,163,253,0.55), rgba(24,124,244,0.35), rgba(5,163,253,0.55), rgba(42,181,165,0.3), rgba(5,163,253,0.55))',
                  padding: 1,
                  WebkitMask:
                    'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
                  WebkitMaskComposite: 'xor',
                  maskComposite: 'exclude',
                }}
                animate={{ rotate: 360 }}
                transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
              />
            )}

            <form
              onSubmit={handleSubmit}
              className="relative overflow-hidden rounded-3xl border border-white/[0.06] bg-gradient-to-b from-white/[0.05] to-white/[0.012] p-5 backdrop-blur-xl sm:p-10"
            >
              {/* Brand top-edge */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-0 h-px"
                style={{
                  background:
                    'linear-gradient(90deg, transparent, rgba(5,163,253,0.85), transparent)',
                }}
              />
              {/* Radial top glow */}
              <div
                aria-hidden
                className="pointer-events-none absolute -inset-px"
                style={{
                  background:
                    'radial-gradient(70% 45% at 50% 0%, rgba(24,124,244,0.22), transparent 65%)',
                }}
              />

              <div className="relative flex flex-col items-center gap-8">
                <AvatarPicker
                  selectedId={avatarId}
                  onSelect={setAvatarId}
                  photoDataUrl={photo}
                  onPhoto={setPhoto}
                />

                <div className="grid w-full grid-cols-1 gap-4">
                  <FieldShell
                    label="Name"
                    icon="user"
                    hint={touched && !nameOk ? 'Min 2 characters' : undefined}
                    index={0}
                    valid={nameOk}
                  >
                    <input
                      type="text"
                      autoComplete="given-name"
                      placeholder="Ada Lovelace"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-transparent text-[15px] text-white placeholder:text-white/30 focus:outline-none"
                    />
                  </FieldShell>

                  <FieldShell
                    label="Email"
                    icon="mail"
                    hint={touched && !emailOk ? 'Enter a valid email' : undefined}
                    index={1}
                    valid={emailOk}
                  >
                    <input
                      type="email"
                      autoComplete="email"
                      placeholder="you@domain.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-transparent text-[15px] text-white placeholder:text-white/30 focus:outline-none"
                    />
                  </FieldShell>
                </div>

                <Magnetic strength={preferLightMotion ? 0 : 0.2} className="w-full">
                  <motion.button
                    type="submit"
                    whileHover={
                      reduce || preferLightMotion || !valid ? undefined : { scale: 1.02 }
                    }
                    whileTap={{ scale: 0.98 }}
                    disabled={touched && !valid}
                    transition={{ type: 'spring', stiffness: 360, damping: 22 }}
                    className="group relative inline-flex h-14 w-full items-center justify-center gap-2.5 overflow-hidden rounded-full bg-white font-heading text-[15px] font-semibold text-[#0A0B10] shadow-[0_18px_50px_-10px_rgba(5,163,253,0.6)] disabled:opacity-60"
                  >
                    <span
                      aria-hidden
                      className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-black/10 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                    />
                    <span className="relative z-10">Generate my pass</span>
                    <span className="relative z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black text-white transition-transform duration-300 group-hover:translate-x-0.5">
                      <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden>
                        <path
                          d="M2.5 6.5h8m0 0L8 4m2.5 2.5L8 9"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  </motion.button>
                </Magnetic>

                <p className="flex items-center gap-1.5 text-[12px] text-white/45">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <rect
                      x="3"
                      y="5"
                      width="6"
                      height="6"
                      rx="1"
                      stroke="currentColor"
                      strokeWidth="1"
                    />
                    <path
                      d="M4 5V3.5a2 2 0 014 0V5"
                      stroke="currentColor"
                      strokeWidth="1"
                      strokeLinecap="round"
                    />
                  </svg>
                  We never share your details.
                </p>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function FieldIcon({ name }: { name: 'user' | 'mail' }) {
  if (name === 'user') {
    return (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
        <circle cx="8" cy="5.5" r="2.5" stroke="currentColor" strokeWidth="1.4" />
        <path
          d="M3 13.5c.7-2.6 2.7-4 5-4s4.3 1.4 5 4"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
      <rect x="2.5" y="4" width="11" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M3 4.5l5 4 5-4"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function FieldShell({
  label,
  hint,
  icon,
  children,
  index,
  valid,
}: {
  label: string;
  hint?: string;
  icon: 'user' | 'mail';
  children: React.ReactNode;
  index: number;
  valid: boolean;
}) {
  const reduce = useReducedMotion();
  const { preferLightMotion } = useDeviceMotion();
  return (
    <motion.label
      initial={{
        opacity: 0,
        y: 14,
        filter: preferLightMotion || reduce ? 'none' : 'blur(6px)',
      }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      transition={{ delay: 0.5 + index * 0.1, duration: 0.7, ease: EASE_OUT_EXPO }}
      className="group relative block"
    >
      {/* Focus-driven gradient outline */}
      {!reduce && (
        <span
          aria-hidden
          className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-300 group-focus-within:opacity-100"
          style={{
            background:
              'linear-gradient(90deg, rgba(5,163,253,0.85), rgba(24,124,244,0.55), rgba(5,163,253,0.85))',
            padding: 1,
            WebkitMask:
              'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
            WebkitMaskComposite: 'xor',
            maskComposite: 'exclude',
          }}
        />
      )}

      <div className="relative flex items-center gap-3 rounded-2xl border border-white/10 bg-black/35 px-4 py-3 transition-colors focus-within:bg-black/55">
        <span className="text-white/35 transition-colors group-focus-within:text-[#05A3FD]">
          <FieldIcon name={icon} />
        </span>

        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-white/45 transition-colors group-focus-within:text-[#05A3FD]">
              {label}
            </span>
            {hint ? (
              <motion.span
                initial={{ opacity: 0, x: 4 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-[10px] font-medium text-[#EF4444]"
              >
                {hint}
              </motion.span>
            ) : null}
          </div>
          {children}
        </div>

        {/* Valid checkmark */}
        {valid ? (
          <motion.span
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 420, damping: 22 }}
            className="flex h-5 w-5 items-center justify-center rounded-full bg-[#2AB5A5]/15 text-[#2AB5A5]"
          >
            <svg width="11" height="11" viewBox="0 0 11 11" fill="none" aria-hidden>
              <path
                d="M2.5 5.7l2.1 2.1L8.7 3.5"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </motion.span>
        ) : null}
      </div>
    </motion.label>
  );
}
