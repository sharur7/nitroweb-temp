'use client';

import React, { useRef, useState } from 'react';
import { motion, useReducedMotion, useInView } from 'framer-motion';
import AvatarPicker from './AvatarPicker';
import { Magnetic, EASE_OUT_EXPO } from './motion-primitives';
import { useDeviceMotion } from '@/lib/use-device-motion';
import NitroLogo from './NitroLogo';

interface IdentityFormProps {
  onSubmit: (data: {
    name: string;
    email: string;
    avatarId: number;
    photoDataUrl: string | null;
  }) => void;
}

const EMAIL_RX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/* ── Input field ── */
function Field({
  label,
  type,
  placeholder,
  value,
  onChange,
  error,
  autoComplete,
  delay,
}: {
  label: string;
  type: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  autoComplete: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay, ease: EASE_OUT_EXPO }}
    >
      <label className="group block">
        <div className="mb-1.5 flex items-center justify-between">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-white/45">
            {label}
          </span>
          {error && (
            <motion.span
              initial={{ opacity: 0, x: 4 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-[10px] font-medium text-white/65"
            >
              {error}
            </motion.span>
          )}
        </div>
        <div className="relative">
          {/* Focus border */}
          <span
            aria-hidden
            className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-300 group-focus-within:opacity-100"
            style={{
              background:
                'linear-gradient(90deg, rgba(5,163,253,0.8), rgba(24,124,244,0.5), rgba(5,163,253,0.8))',
              padding: 1,
              WebkitMask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
              WebkitMaskComposite: 'xor',
              maskComposite: 'exclude',
            }}
          />
          <input
            type={type}
            autoComplete={autoComplete}
            placeholder={placeholder}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3.5 text-[15px] text-white placeholder:text-white/25 focus:border-transparent focus:bg-white/[0.07] focus:outline-none"
          />
        </div>
      </label>
    </motion.div>
  );
}

export default function IdentityForm({ onSubmit }: IdentityFormProps) {
  const reduce = useReducedMotion();
  const { preferLightMotion } = useDeviceMotion();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [avatarId, setAvatarId] = useState(1);
  const [photo, setPhoto] = useState<string | null>(null);
  const [touched, setTouched] = useState(false);
  const formRef = useRef<HTMLDivElement>(null);
  const formInView = useInView(formRef, { once: true, margin: '-40px' });

  const nameOk = name.trim().length >= 2;
  const emailOk = EMAIL_RX.test(email.trim());
  const valid = nameOk && emailOk;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched(true);
    if (!valid) return;
    onSubmit({ name: name.trim(), email: email.trim(), avatarId, photoDataUrl: photo });
  };

  return (
    <div className="relative flex min-h-[100svh] w-full flex-col items-center justify-start overflow-x-hidden bg-[#06070A] pb-16 pt-10">
      {/* Background */}
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)',
            backgroundSize: '64px 64px',
            maskImage: 'radial-gradient(ellipse 70% 70% at 50% 30%, black 20%, transparent 80%)',
            WebkitMaskImage: 'radial-gradient(ellipse 70% 70% at 50% 30%, black 20%, transparent 80%)',
          }}
        />
        <div
          className="absolute left-1/2 top-0 h-[50vh] w-[80vw] -translate-x-1/2"
          style={{ background: 'radial-gradient(50% 60% at 50% 0%, rgba(24,124,244,0.15) 0%, transparent 70%)' }}
        />
      </div>

      <div className="relative z-10 flex w-full max-w-md flex-col items-center gap-6 px-5">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
        >
          <NitroLogo size={26} withText />
        </motion.div>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.08, ease: EASE_OUT_EXPO }}
          className="text-center"
        >
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#05A3FD]">
            Step 1 of 1
          </span>
          <h1 className="mt-2 font-heading text-[clamp(1.75rem,8vw,2.5rem)] font-bold leading-[1.05] tracking-[-0.025em] text-white">
            Create Your<br />Creator Identity
          </h1>
          <p className="mt-2 text-[13px] text-white/45">
            Your pass will be linked to this identity.
          </p>
        </motion.div>

        {/* Form card */}
        <motion.div
          ref={formRef}
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          animate={formInView ? { opacity: 1, y: 0, scale: 1 } : undefined}
          transition={{ duration: 0.75, ease: EASE_OUT_EXPO }}
          className="relative w-full"
        >
          {/* Animated border */}
          {!reduce && !preferLightMotion && (
            <motion.div
              aria-hidden
              className="pointer-events-none absolute -inset-px rounded-3xl"
              style={{
                background:
                  'conic-gradient(from 0deg, rgba(5,163,253,0.5), rgba(24,124,244,0.25), rgba(42,181,165,0.3), rgba(5,163,253,0.5))',
                padding: 1,
                WebkitMask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
                WebkitMaskComposite: 'xor',
                maskComposite: 'exclude',
              }}
              animate={{ rotate: 360 }}
              transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
            />
          )}

          <form
            onSubmit={handleSubmit}
            className="relative overflow-hidden rounded-3xl border border-white/[0.07] bg-white/[0.03] p-6 backdrop-blur-xl sm:p-8"
          >
            {/* Top accent */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 top-0 h-px"
              style={{ background: 'linear-gradient(90deg, transparent, rgba(5,163,253,0.8), transparent)' }}
            />

            <div className="flex flex-col gap-6">
              {/* Avatar */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.28, ease: EASE_OUT_EXPO }}
              >
                <p className="mb-3 text-center font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-white/35">
                  Choose Your Avatar
                </p>
                <AvatarPicker
                  selectedId={avatarId}
                  onSelect={setAvatarId}
                  photoDataUrl={photo}
                  onPhoto={setPhoto}
                />
              </motion.div>

              {/* Divider */}
              <div className="flex items-center gap-3">
                <div className="flex-1 border-t border-white/[0.07]" />
                <span className="text-[10px] text-white/25">your details</span>
                <div className="flex-1 border-t border-white/[0.07]" />
              </div>

              {/* Fields */}
              <div className="flex flex-col gap-4">
                <Field
                  label="Name"
                  type="text"
                  placeholder="Ada Lovelace"
                  value={name}
                  onChange={setName}
                  error={touched && !nameOk ? 'Min 2 chars' : undefined}
                  autoComplete="given-name"
                  delay={0.35}
                />
                <Field
                  label="Email"
                  type="email"
                  placeholder="you@domain.com"
                  value={email}
                  onChange={setEmail}
                  error={touched && !emailOk ? 'Invalid email' : undefined}
                  autoComplete="email"
                  delay={0.42}
                />
              </div>

              {/* Submit */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.5, ease: EASE_OUT_EXPO }}
              >
                <Magnetic strength={preferLightMotion ? 0 : 0.18} className="w-full">
                  <motion.button
                    type="submit"
                    whileTap={{ scale: 0.97 }}
                    className="group relative inline-flex min-h-[52px] w-full items-center justify-center gap-3 overflow-hidden rounded-full bg-white font-heading text-[15px] font-semibold text-[#07080C] shadow-[0_16px_48px_-10px_rgba(5,163,253,0.6)]"
                  >
                    <span
                      aria-hidden
                      className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-black/10 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                    />
                    <span className="relative z-10">Generate My Pass</span>
                    <span className="relative z-10 flex h-8 w-8 items-center justify-center rounded-full bg-[#07080C] text-white">
                      <svg width="12" height="12" viewBox="0 0 13 13" fill="none" aria-hidden>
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
              </motion.div>

              {/* Privacy */}
              <p className="flex items-center justify-center gap-1.5 text-[11px] text-white/30">
                <svg width="10" height="10" viewBox="0 0 12 12" fill="none" aria-hidden>
                  <rect x="3" y="5" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1" />
                  <path d="M4 5V3.5a2 2 0 014 0V5" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
                </svg>
                We never share your details
              </p>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
