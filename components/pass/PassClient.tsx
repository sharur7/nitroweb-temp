'use client';

import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import LeaderboardLanding from './LeaderboardLanding';
import QuestionnaireWizard from './questionnaire/QuestionnaireWizard';
import PassGenerating from './PassGenerating';
import PassSuccess from './PassSuccess';
import {
  buildDefaultPersisted,
  clearPassState,
  loadPassState,
  savePassState,
  snapshot,
} from './storage';
import type {
  LeaderboardEntry,
  PassFlowStep,
  PassFormState,
  PassProfile,
  QuestionStep,
  PersistedPassState,
} from './types';
import { buildLeaderboardFromTestimonials } from './leaderboard-data';
import { DEFAULT_FORM } from './types';

const PAGE_ANIM = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
  },
  exit: { opacity: 0, transition: { duration: 0.22 } },
};

function generateCreatorId(): string {
  return `CR-${Math.floor(10000 + Math.random() * 90000)}`;
}

function generateRank(): string {
  return `#${140 + Math.floor(Math.random() * 25)}`;
}

function hashName(name: string): number {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h + name.charCodeAt(i) * (i + 1)) % 6;
  return (h % 6) + 1;
}

function buildProfile(form: PassFormState): PassProfile {
  return {
    ...form,
    buildIdeaId: form.buildIdeaId!,
    shipModeId: form.shipModeId!,
    creatorId: generateCreatorId(),
    avatarId: hashName(form.name),
    customPhotoUrl: form.customPhotoUrl,
    rank: generateRank(),
    status: 'Not Started',
    appsBuilt: '0 Apps',
    referralInvites: 0,
  };
}

/** Migrate profiles saved before creatorId field existed */
function normalizeProfile(raw: unknown): PassProfile | null {
  if (!raw || typeof raw !== 'object') return null;
  const p = raw as Record<string, unknown>;
  if (!p.name || !p.email) return null;

  const creatorId =
    typeof p.creatorId === 'string'
      ? p.creatorId
      : typeof p.uniqueId === 'string'
        ? p.uniqueId.replace(/^NS-/, 'CR-')
        : generateCreatorId();

  return {
    buildIdeaId: (p.buildIdeaId as string) ?? null,
    shipModeId: (p.shipModeId as PassProfile['shipModeId']) ?? 'god',
    name: String(p.name),
    email: String(p.email),
    creatorId,
    avatarId: typeof p.avatarId === 'number' ? p.avatarId : 1,
    rank: typeof p.rank === 'string' ? p.rank : generateRank(),
    status: 'Not Started',
    appsBuilt: '0 Apps',
    referralInvites: typeof p.referralInvites === 'number' ? p.referralInvites : 0,
    customPhotoUrl:
      typeof p.customPhotoUrl === 'string' ? p.customPhotoUrl : null,
  } as PassProfile;
}

function hydrateFromStorage(): PersistedPassState {
  const saved = loadPassState();
  if (!saved) return buildDefaultPersisted();
  return {
    ...saved,
    profile: saved.profile ? normalizeProfile(saved.profile) : null,
  };
}

interface PassClientProps {
  leaderboard: LeaderboardEntry[];
}

export default function PassClient({ leaderboard }: PassClientProps) {
  const leaderboardEntries =
    leaderboard.length > 0 ? leaderboard : buildLeaderboardFromTestimonials([]);
  const [hydrated, setHydrated] = useState(false);
  const [step, setStep] = useState<PassFlowStep>('leaderboard');
  const [questionStep, setQuestionStep] = useState<QuestionStep>(1);
  const [form, setForm] = useState<PassFormState>({ ...DEFAULT_FORM });
  const [profile, setProfile] = useState<PassProfile | null>(null);
  const [showMoreIdeas, setShowMoreIdeas] = useState(false);

  useEffect(() => {
    const data = hydrateFromStorage();
    let nextStep = data.step;
    let nextProfile = data.profile;

    if ((nextStep === 'generating' || nextStep === 'success') && !nextProfile) {
      nextStep = 'questionnaire';
      nextProfile = null;
    }
    if (nextStep === 'generating' && nextProfile && !data.form.email) {
      nextStep = 'questionnaire';
      nextProfile = null;
    }

    setStep(nextStep);
    setQuestionStep(data.questionStep);
    setForm({
      ...DEFAULT_FORM,
      ...data.form,
      customPhotoUrl: data.form.customPhotoUrl ?? null,
    });
    setProfile(nextProfile);
    setShowMoreIdeas(data.showMoreIdeas);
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
    persist(step, questionStep, form, profile, showMoreIdeas);
  }, [hydrated, step, questionStep, form, profile, showMoreIdeas, persist]);

  const scrollTop = () => {
    if (typeof window !== 'undefined') window.scrollTo(0, 0);
  };

  const startQuestionnaire = useCallback(() => {
    scrollTop();
    setStep('questionnaire');
    setQuestionStep(1);
  }, []);

  const handleFormChange = useCallback((patch: Partial<PassFormState>) => {
    setForm((prev) => ({ ...prev, ...patch }));
  }, []);

  const handleQuestionBack = useCallback(() => {
    setQuestionStep((s) => Math.max(1, s - 1) as QuestionStep);
  }, []);

  const handleQuestionnaireComplete = useCallback(() => {
    const nextProfile = buildProfile(form);
    setProfile(nextProfile);
    scrollTop();
    setStep('generating');
  }, [form]);

  const handleGeneratingComplete = useCallback(() => {
    scrollTop();
    setStep('success');
  }, []);

  const handleReferralInvite = useCallback(() => {
    setProfile((prev) => {
      if (!prev || prev.referralInvites >= 2) return prev;
      return { ...prev, referralInvites: prev.referralInvites + 1 };
    });
  }, []);

  const handlePhotoChange = useCallback((customPhotoUrl: string | null) => {
    setProfile((prev) => (prev ? { ...prev, customPhotoUrl } : prev));
    setForm((prev) => ({ ...prev, customPhotoUrl }));
  }, []);

  const handleRestart = useCallback(() => {
    clearPassState();
    setStep('leaderboard');
    setQuestionStep(1);
    setForm({ ...DEFAULT_FORM });
    setProfile(null);
    setShowMoreIdeas(false);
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
    <div className="relative bg-[#06070A] text-white antialiased">
      <AnimatePresence mode="wait" initial={false}>
        {step === 'leaderboard' && (
          <motion.div key="leaderboard" {...PAGE_ANIM}>
            <LeaderboardLanding entries={leaderboardEntries} onClaim={startQuestionnaire} />
          </motion.div>
        )}

        {step === 'questionnaire' && (
          <motion.div key="questionnaire" {...PAGE_ANIM}>
            <QuestionnaireWizard
              questionStep={questionStep}
              form={form}
              showMoreIdeas={showMoreIdeas}
              onFormChange={handleFormChange}
              onQuestionStep={setQuestionStep}
              onToggleMore={() => setShowMoreIdeas(true)}
              onComplete={handleQuestionnaireComplete}
              onBack={questionStep > 1 ? handleQuestionBack : undefined}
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
              onReferralInvite={handleReferralInvite}
              onPhotoChange={handlePhotoChange}
              onRestart={handleRestart}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
