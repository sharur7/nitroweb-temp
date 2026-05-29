'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'framer-motion';
import { useDeviceMotion } from '@/lib/use-device-motion';

interface TopBarProps {
  immersive?: boolean;
}

export default function TopBar({ immersive = false }: TopBarProps) {
  const reduce = useReducedMotion();
  const { preferLightMotion } = useDeviceMotion();
  const { scrollY } = useScroll();

  const padY = useTransform(scrollY, [0, 120], [14, 8]);
  const bgOpacity = useTransform(scrollY, [0, 120], [0, preferLightMotion ? 0.85 : 0.7]);
  const borderOpacity = useTransform(scrollY, [0, 120], [0, 0.08]);
  const blurAmount = useTransform(
    scrollY,
    [0, 120],
    ['blur(0px)', preferLightMotion ? 'blur(12px)' : 'blur(20px)'],
  );
  const logoScale = useTransform(scrollY, [0, 200], [1, 0.92]);

  return (
    <motion.div
      style={{
        paddingTop: padY,
        paddingBottom: padY,
      }}
      className={`fixed left-0 right-0 top-0 z-40 px-5 transition-opacity sm:px-8 ${
        immersive ? 'opacity-60 hover:opacity-100' : 'opacity-100'
      }`}
    >
      {/* Scroll-aware glass background */}
      <motion.div
        aria-hidden
        className="absolute inset-0 border-b"
        style={{
          backgroundColor: useTransform(bgOpacity, (o) => `rgba(0, 0, 0, ${o})`),
          backdropFilter: blurAmount,
          WebkitBackdropFilter: blurAmount,
          borderColor: useTransform(borderOpacity, (o) => `rgba(255, 255, 255, ${o})`),
        }}
      />

      <div className="relative mx-auto flex max-w-6xl items-center justify-between">
        <motion.div style={{ scale: logoScale }}>
          <Link
            href="/"
            className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 backdrop-blur-md transition hover:border-white/25 hover:bg-white/[0.08]"
            aria-label="NitroStack home"
          >
            <motion.span
              className="relative h-5 w-5 overflow-hidden rounded-md"
              animate={
                reduce ? undefined : { scale: [1, 1.06, 1] }
              }
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Image
                src="/logo.png"
                alt="NitroStack"
                fill
                sizes="20px"
                className="object-contain"
              />
            </motion.span>
            <span className="font-heading text-[12px] font-semibold tracking-wide text-white">
              NitroStack
            </span>
          </Link>
        </motion.div>

        <Link
          href="https://docs.nitrostack.ai"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-white/10 bg-white/[0.02] px-3 py-1.5 text-[11px] font-medium text-white/70 backdrop-blur-md transition hover:border-white/20 hover:text-white"
        >
          Docs
        </Link>
      </div>
    </motion.div>
  );
}
