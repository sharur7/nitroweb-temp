'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import LeaderboardLanding from './LeaderboardLanding';
import QuestionnaireWizard from './questionnaire/QuestionnaireWizard';
import PassGenerating from './PassGenerating';
import PassSuccess from './PassSuccess';
import { PassBrandProvider } from './PassBrandProvider';
import { PASS_BRANDS, type PassBrandKey, type PassBrand } from './brand';
import {
  buildDefaultPersisted,
  clearPassState,
  loadPassState,
  savePassState,
  snapshot,
} from './storage';
import type {
  BuildIdea,
  LeaderboardEntry,
  PassFlowStep,
  PassFormState,
  PassProfile,
  PassStats,
  QuestionStep,
  PersistedPassState,
} from './types';
import { DEFAULT_FORM } from './types';
import {
  CreatorsApiError,
  registerCreator,
  type CreatorRegistrationResult,
} from '@/lib/creators-api';
import { AVATARS } from '@/components/creator-pass/avatars';
import {
  avatarIdToDataUrl,
  avatarIdToPngBlob,
  pickRandomAvatarId,
} from '@/lib/pass-avatar-image';

const PAGE_ANIM = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
  },
  exit: { opacity: 0, transition: { duration: 0.22 } },
};

function hashName(name: string): number {
  const count = AVATARS.length;
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h + name.charCodeAt(i) * (i + 1)) % count;
  return (h % count) + 1;
}

function buildOptimisticProfile(form: PassFormState): PassProfile {
  const avatarId = pickRandomAvatarId();
  return {
    ...form,
    buildIdeaId: form.buildIdeaId!,
    shipModeId: form.shipModeId!,
    name: form.name.trim(),
    email: form.email.trim(),
    id: 'pending',
    referralId: 'pending',
    creatorId: 'pending',
    avatarId,
    avatarPreviewUrl: null,
    customPhotoUrl: form.customPhotoUrl,
    pictureUrl: null,
    rank: 'No Rank',
    status: 'Not started',
    appsBuilt: '0 Apps',
    referralInvites: 0,
    pendingTokenCredits: 0,
    creditsGranted: false,
  };
}

function buildProfileFromRegistration(
  form: PassFormState,
  result: CreatorRegistrationResult,
  avatarId: number,
  avatarPreviewUrl: string,
): PassProfile {
  return {
    ...form,
    buildIdeaId: form.buildIdeaId!,
    shipModeId: form.shipModeId!,
    id: result.id,
    referralId: result.referralId,
    creatorId: result.referralId,
    avatarId,
    customPhotoUrl: form.customPhotoUrl,
    avatarPreviewUrl,
    pictureUrl: result.pictureUrl ?? avatarPreviewUrl ?? form.customPhotoUrl,
    rank: 'No Rank',
    status: result.creditsGranted ? 'Active' : 'Not started',
    appsBuilt: '0 Apps',
    referralInvites: 0,
    pendingTokenCredits: result.pendingTokenCredits,
    creditsGranted: result.creditsGranted,
  };
}

/** Migrate profiles saved before API integration */
function normalizeProfile(raw: unknown): PassProfile | null {
  if (!raw || typeof raw !== 'object') return null;
  const p = raw as Record<string, unknown>;
  if (!p.name || !p.email) return null;

  const referralId =
    typeof p.referralId === 'string'
      ? p.referralId
      : typeof p.creatorId === 'string'
        ? p.creatorId
        : typeof p.uniqueId === 'string'
          ? p.uniqueId.replace(/^NS-/, '')
          : '';

  if (!referralId) return null;

  return {
    buildIdeaId: (p.buildIdeaId as string) ?? '',
    shipModeId: (p.shipModeId as PassProfile['shipModeId']) ?? 'god',
    name: String(p.name),
    email: String(p.email),
    id: typeof p.id === 'string' ? p.id : referralId,
    referralId,
    creatorId: referralId,
    avatarId: typeof p.avatarId === 'number' ? p.avatarId : hashName(String(p.name)),
    avatarPreviewUrl:
      typeof p.avatarPreviewUrl === 'string' ? p.avatarPreviewUrl : null,
    rank:
      typeof p.rank === 'string'
        ? p.rank === 'Pending'
          ? 'No Rank'
          : p.rank
        : 'No Rank',
    status:
      typeof p.status === 'string'
        ? p.status === 'Pending signup'
          ? 'Not started'
          : p.status
        : 'Not started',
    appsBuilt: typeof p.appsBuilt === 'string' ? p.appsBuilt : '0 Apps',
    referralInvites: typeof p.referralInvites === 'number' ? p.referralInvites : 0,
    pendingTokenCredits:
      typeof p.pendingTokenCredits === 'number' ? p.pendingTokenCredits : 4_000_000,
    creditsGranted: Boolean(p.creditsGranted),
    pictureUrl: typeof p.pictureUrl === 'string' ? p.pictureUrl : null,
    customPhotoUrl:
      typeof p.customPhotoUrl === 'string' ? p.customPhotoUrl : null,
  };
}

function hydrateFromStorage(): PersistedPassState {
  const saved = loadPassState();
  if (!saved) return buildDefaultPersisted();

  const profile = saved.profile ? normalizeProfile(saved.profile) : null;

  if (profile && saved.step === 'success') {
    return {
      ...saved,
      profile,
      step: 'success',
    };
  }

  if (profile && saved.step === 'generating') {
    return {
      ...saved,
      profile,
      step: 'success',
    };
  }

  return buildDefaultPersisted();
}

interface PassClientProps {
  leaderboard: LeaderboardEntry[];
  ideas: BuildIdea[];
  stats: PassStats;
  initialReferralCode?: string;
  /** Brand skin for the flow (defaults to NitroStack). */
  brand?: PassBrandKey | PassBrand;
}

export default function PassClient({
  leaderboard,
  ideas: initialIdeas,
  stats,
  initialReferralCode,
  brand = 'nitrostack',
}: PassClientProps) {
  const resolvedBrand: PassBrand =
    typeof brand === 'string' ? PASS_BRANDS[brand] : brand;
  const searchParams = useSearchParams();

  const [ideas, setIdeas] = useState(initialIdeas);

  useEffect(() => {
    setIdeas(initialIdeas);
  }, [initialIdeas]);

  const [hydrated, setHydrated] = useState(false);
  const [step, setStep] = useState<PassFlowStep>('leaderboard');
  const [questionStep, setQuestionStep] = useState<QuestionStep>(1);
  const [form, setForm] = useState<PassFormState>({ ...DEFAULT_FORM });
  const [profile, setProfile] = useState<PassProfile | null>(null);
  const [showMoreIdeas, setShowMoreIdeas] = useState(false);
  const [referralCode, setReferralCode] = useState<string | undefined>();
  const [isRegistering, setIsRegistering] = useState(false);
  const [registerError, setRegisterError] = useState<string | null>(null);

  useEffect(() => {
    const fromQuery = searchParams.get('ref')?.trim();
    const code = initialReferralCode?.trim() || fromQuery;
    if (code) setReferralCode(code);
  }, [searchParams, initialReferralCode]);

  useEffect(() => {
    const data = hydrateFromStorage();

    setStep(data.step);
    setQuestionStep(1);
    setForm({
      ...DEFAULT_FORM,
      ...data.form,
      customPhotoUrl: data.form.customPhotoUrl ?? null,
    });
    setProfile(data.profile);
    setShowMoreIdeas(false);
    setHydrated(true);
  }, []);

  const persist = useCallback(
    (
      nextStep: PassFlowStep,
      nextQ: QuestionStep,
      nextForm: PassFormState,
      nextProfile: PassProfile | null,
      nextShowMore: boolean,
    ) => {
      savePassState(snapshot(nextStep, nextQ, nextForm, nextProfile, nextShowMore));
    },
    [],
  );

  useEffect(() => {
    if (!hydrated) return;
    if (step === 'success' && profile) {
      persist(step, questionStep, form, profile, showMoreIdeas);
      return;
    }
    if (step === 'leaderboard') {
      clearPassState();
    }
  }, [hydrated, step, questionStep, form, profile, showMoreIdeas, persist]);

  const scrollTop = () => {
    if (typeof window !== 'undefined') window.scrollTo(0, 0);
  };

  const startQuestionnaire = useCallback(() => {
    scrollTop();
    setRegisterError(null);
    setStep('questionnaire');
    setQuestionStep(1);
  }, []);

  const handleFormChange = useCallback((patch: Partial<PassFormState>) => {
    setForm((prev) => ({ ...prev, ...patch }));
    if (registerError) setRegisterError(null);
  }, [registerError]);

  const handleIdeaCreated = useCallback((idea: BuildIdea) => {
    setIdeas((prev) => [idea, ...prev.filter((entry) => entry.id !== idea.id)]);
    setForm((prev) => ({ ...prev, buildIdeaId: idea.id }));
    if (registerError) setRegisterError(null);
  }, [registerError]);

  const handleQuestionBack = useCallback(() => {
    if (questionStep === 1) {
      scrollTop();
      setStep('leaderboard');
      return;
    }
    setQuestionStep((s) => Math.max(1, s - 1) as QuestionStep);
  }, [questionStep]);

  const registrationRef = useRef<Promise<void> | null>(null);

  const handleQuestionnaireComplete = useCallback(() => {
    if (!form.buildIdeaId || !form.shipModeId || !form.name.trim() || !form.email.trim()) {
      setRegisterError('Please complete all steps before minting your pass.');
      return;
    }

    const selectedIdea = ideas.find((idea) => idea.id === form.buildIdeaId);
    if (!selectedIdea) {
      setRegisterError('Please select a build idea from the list.');
      return;
    }

    setRegisterError(null);
    setProfile(buildOptimisticProfile(form));
    scrollTop();
    setStep('generating');

    registrationRef.current = (async () => {
      setIsRegistering(true);
      try {
        const avatarId = pickRandomAvatarId();
        const [picture, avatarPreviewUrl] = await Promise.all([
          avatarIdToPngBlob(avatarId),
          avatarIdToDataUrl(avatarId),
        ]);

        const result = await registerCreator({
          name: form.name.trim(),
          email: form.email.trim(),
          referralId: referralCode,
          ideaId: selectedIdea.id,
          picture,
        });

        setProfile(
          buildProfileFromRegistration(form, result, avatarId, avatarPreviewUrl),
        );
      } catch (error) {
        if (error instanceof CreatorsApiError) {
          if (error.status === 409) {
            setRegisterError('This email is already registered. Check your inbox for your pass.');
          } else if (error.status === 400) {
            setRegisterError(
              error.message || 'Invalid registration details. Please review and try again.',
            );
          } else {
            setRegisterError(error.message || 'Registration failed. Please try again.');
          }
        } else {
          setRegisterError('Unable to reach the server. Please try again in a moment.');
        }
        setStep('questionnaire');
        setQuestionStep(4);
        throw error;
      } finally {
        setIsRegistering(false);
      }
    })();
  }, [form, ideas, referralCode]);

  const handleGeneratingComplete = useCallback(async () => {
    try {
      if (registrationRef.current) {
        await registrationRef.current;
      }
    } catch {
      return;
    }
    scrollTop();
    setStep('success');
  }, []);

  const handleAvatarUpdated = useCallback((update: {
    avatarId: number;
    avatarPreviewUrl: string | null;
    customPhotoUrl: string | null;
    pictureUrl: string;
  }) => {
    setProfile((prev) =>
      prev
        ? {
            ...prev,
            avatarId: update.avatarId,
            avatarPreviewUrl: update.avatarPreviewUrl,
            customPhotoUrl: update.customPhotoUrl,
            pictureUrl: update.pictureUrl,
          }
        : prev,
    );
    setForm((prev) => ({ ...prev, customPhotoUrl: update.customPhotoUrl }));
  }, []);

  const handleRestart = useCallback(() => {
    clearPassState();
    setStep('leaderboard');
    setQuestionStep(1);
    setForm({ ...DEFAULT_FORM });
    setProfile(null);
    setShowMoreIdeas(false);
    setRegisterError(null);
    scrollTop();
    savePassState(buildDefaultPersisted());
  }, []);

  if (!hydrated) {
    return (
      <div className="flex min-h-[100svh] items-center justify-center bg-[#06070A]">
        <div className="h-8 w-8 animate-pulse rounded-full bg-[#05A3FD]/30" aria-hidden />
        <span className="sr-only">Loading</span>
      </div>
    );
  }

  return (
    <PassBrandProvider brand={resolvedBrand}>
      <div className="relative bg-[#06070A] text-white antialiased">
        <AnimatePresence mode="wait" initial={false}>
          {step === 'leaderboard' && (
            <motion.div key="leaderboard" {...PAGE_ANIM}>
              <LeaderboardLanding
                entries={leaderboard}
                stats={stats}
                referralCode={referralCode}
                onClaim={startQuestionnaire}
              />
            </motion.div>
          )}

          {step === 'questionnaire' && (
            <motion.div key="questionnaire" {...PAGE_ANIM}>
              <QuestionnaireWizard
                questionStep={questionStep}
                form={form}
                ideas={ideas}
                referralCode={referralCode}
                isSubmitting={isRegistering}
                submitError={registerError}
                onFormChange={handleFormChange}
                onQuestionStep={setQuestionStep}
                onIdeaCreated={handleIdeaCreated}
                onComplete={handleQuestionnaireComplete}
                onBack={handleQuestionBack}
              />
            </motion.div>
          )}

          {step === 'generating' && profile && (
            <motion.div key="generating" {...PAGE_ANIM}>
              <PassGenerating name={profile.name} onComplete={handleGeneratingComplete} />
            </motion.div>
          )}

          {step === 'success' && profile && (
            <motion.div key="success" {...PAGE_ANIM}>
              <PassSuccess
                profile={profile}
                onAvatarUpdated={handleAvatarUpdated}
                onRestart={handleRestart}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </PassBrandProvider>
  );
}
