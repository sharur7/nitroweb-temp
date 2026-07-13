'use client';

import { AnimatePresence, motion } from 'framer-motion';
import PassTopBar from '../PassTopBar';
import type { BuildIdea, PassFormState, QuestionStep } from '../types';
import type { ShipModeId } from '../types';
import ProgressBar from './ProgressBar';
import QuestionBuild from './QuestionBuild';
import QuestionShipSpeed from './QuestionShipSpeed';
import QuestionName from './QuestionName';
import QuestionEmail from './QuestionEmail';
import { CREATOR_EXTRA_CREDITS_ENABLED } from '../pass-config';

const SLIDE = {
  initial: { opacity: 0, x: 24 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -24 },
  transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
};

const TOTAL_STEPS = 4;

export interface QuestionnaireWizardCoreProps {
  questionStep: QuestionStep;
  form: PassFormState;
  ideas: BuildIdea[];
  referralCode?: string;
  isSubmitting?: boolean;
  submitError?: string | null;
  onFormChange: (patch: Partial<PassFormState>) => void;
  onQuestionStep: (step: QuestionStep) => void;
  onIdeaCreated: (idea: BuildIdea) => void;
  onComplete: () => void | Promise<void>;
  onBack?: () => void;
}

export default function QuestionnaireWizardCore({
  questionStep,
  form,
  ideas,
  referralCode,
  isSubmitting = false,
  submitError = null,
  onFormChange,
  onQuestionStep,
  onIdeaCreated,
  onComplete,
  onBack,
}: QuestionnaireWizardCoreProps) {
  const goNext = () =>
    onQuestionStep(Math.min(TOTAL_STEPS, questionStep + 1) as QuestionStep);

  return (
    <>
      <PassTopBar minimal />
      <div className="flex min-h-0 flex-1 flex-col">
        {referralCode && questionStep === 1 && (
          <p className="pass-mono mx-4 mb-1 text-center text-[11px] text-[#9BD0FF]/80 sm:mx-5">
            Referred by <span className="text-[#9BD0FF]">{referralCode}</span>
            {CREATOR_EXTRA_CREDITS_ENABLED ? ", you'll get 5M tokens" : ''}
          </p>
        )}

        <ProgressBar step={questionStep} total={TOTAL_STEPS} onBack={onBack} />

        <AnimatePresence mode="wait">
          <motion.div key={questionStep} className="flex min-h-0 flex-1 flex-col" {...SLIDE}>
            {questionStep === 1 && (
              <QuestionBuild
                ideas={ideas}
                selectedId={form.buildIdeaId}
                onSelect={(id) => onFormChange({ buildIdeaId: id })}
                onIdeaCreated={onIdeaCreated}
                onNext={goNext}
              />
            )}
            {questionStep === 2 && (
              <QuestionShipSpeed
                selectedId={form.shipModeId}
                onSelect={(id: ShipModeId) => {
                  onFormChange({ shipModeId: id });
                  goNext();
                }}
              />
            )}
            {questionStep === 3 && (
              <QuestionName
                name={form.name}
                onChange={(name) => onFormChange({ name })}
                onNext={goNext}
              />
            )}
            {questionStep === 4 && (
              <QuestionEmail
                email={form.email}
                isSubmitting={isSubmitting}
                error={submitError}
                onChange={(email) => onFormChange({ email })}
                onSubmit={onComplete}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </>
  );
}
