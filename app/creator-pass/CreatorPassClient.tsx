'use client';

import React, { useCallback, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import ActivationHero from '@/components/creator-pass/ActivationHero';
import IdentityForm from '@/components/creator-pass/IdentityForm';
import GeneratingPass from '@/components/creator-pass/GeneratingPass';
import PassReveal from '@/components/creator-pass/PassReveal';
import {
  type PassProfile,
  CREATOR_TIER,
  getTierForInvites,
  type Tier,
} from '@/components/creator-pass/types';

type FlowStep = 'hero' | 'form' | 'generating' | 'reveal';

interface Testimonial {
  author: { name: string; handle: string; avatar: string };
  text: string;
  href?: string;
}

interface CreatorPassClientProps {
  testimonials?: Testimonial[];
}

function generateUniqueId(): string {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let s = '';
  for (let i = 0; i < 4; i++) s += alphabet[Math.floor(Math.random() * alphabet.length)];
  return `NS-${s}-${Math.floor(1000 + Math.random() * 9000)}`;
}

const PAGE_ANIM = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
  },
  exit: { opacity: 0, transition: { duration: 0.25 } },
};

export default function CreatorPassClient({ testimonials }: CreatorPassClientProps) {
  const [step, setStep] = useState<FlowStep>('hero');
  const [profile, setProfile] = useState<PassProfile | null>(null);

  const goToForm = useCallback(() => {
    window.scrollTo(0, 0);
    setStep('form');
  }, []);

  const handleFormSubmit = useCallback(
    (data: { name: string; email: string; avatarId: number; photoDataUrl: string | null }) => {
      setProfile({
        name: data.name,
        email: data.email,
        avatarId: data.photoDataUrl ? null : data.avatarId,
        photoDataUrl: data.photoDataUrl,
        uniqueId: generateUniqueId(),
        tier: CREATOR_TIER,
        invites: 0,
      });
      window.scrollTo(0, 0);
      setStep('generating');
    },
    [],
  );

  const handleTierChange = useCallback((tier: Tier, invites: number) => {
    setProfile((prev) => (prev ? { ...prev, tier, invites } : prev));
  }, []);

  return (
    <div className="relative bg-[#06070A] text-white antialiased">
      <AnimatePresence mode="wait" initial={false}>
        {step === 'hero' && (
          <motion.div key="hero" {...PAGE_ANIM}>
            <ActivationHero onUnlock={goToForm} testimonials={testimonials} />
          </motion.div>
        )}

        {step === 'form' && (
          <motion.div key="form" {...PAGE_ANIM}>
            <IdentityForm onSubmit={handleFormSubmit} />
          </motion.div>
        )}

        {step === 'generating' && profile && (
          <motion.div key="generating" {...PAGE_ANIM}>
            <GeneratingPass
              name={profile.name}
              uniqueId={profile.uniqueId}
              onComplete={() => {
                window.scrollTo(0, 0);
                setStep('reveal');
              }}
            />
          </motion.div>
        )}

        {step === 'reveal' && profile && (
          <motion.div key="reveal" {...PAGE_ANIM}>
            <PassReveal
              profile={{ ...profile, tier: getTierForInvites(profile.invites) }}
              onTierChange={handleTierChange}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
