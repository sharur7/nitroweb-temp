'use client';

import { AnimatePresence, motion } from 'framer-motion';
import PassTopBar from '../PassTopBar';
import type { PassFormState, QuestionStep } from '../types';
import type { ShipModeId } from '../types';
import ProgressBar from './ProgressBar';
import QuestionBuild from './QuestionBuild';
import QuestionShipSpeed from './QuestionShipSpeed';
import QuestionName from './QuestionName';
import QuestionEmail from './QuestionEmail';

const SLIDE = {
  initial: { opacity: 0, x: 24 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -24 },
  transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
};

interface QuestionnaireWizardProps {
  questionStep: QuestionStep;
  form: PassFormState;
  showMoreIdeas: boolean;
  onFormChange: (patch: Partial<PassFormState>) => void;
  onQuestionStep: (step: QuestionStep) => void;
  onToggleMore: () => void;
  onComplete: () => void;
  onBack?: () => void;
}

export default function QuestionnaireWizard({
  questionStep,
  form,
  showMoreIdeas,
  onFormChange,
  onQuestionStep,
  onToggleMore,
  onComplete,
  onBack,
}: QuestionnaireWizardProps) {
  const goNext = () => onQuestionStep(Math.min(4, questionStep + 1) as QuestionStep);

  return (
    <div className="flex min-h-[100svh] flex-col bg-[#06070A]">
      <PassTopBar />
      {questionStep > 1 && onBack && (
        <div className="px-4 pb-1 sm:px-5">
          <button
            type="button"
            onClick={onBack}
            className="min-h-[40px] rounded-lg px-1 text-[13px] font-medium text-white/50 transition-colors hover:text-white"
            aria-label="Go back"
          >
            ← Back
          </button>
        </div>
      )}

      <ProgressBar step={questionStep} />

      <AnimatePresence mode="wait">
        <motion.div key={questionStep} className="flex flex-1 flex-col" {...SLIDE}>
          {questionStep === 1 && (
            <QuestionBuild
              selectedId={form.buildIdeaId}
              showMore={showMoreIdeas}
              onSelect={(id) => onFormChange({ buildIdeaId: id })}
              onToggleMore={onToggleMore}
              onNext={goNext}
            />
          )}
          {questionStep === 2 && (
            <QuestionShipSpeed
              selectedId={form.shipModeId}
              onSelect={(id: ShipModeId) => onFormChange({ shipModeId: id })}
              onNext={goNext}
            />
          )}
          {questionStep === 3 && (
            <QuestionName
              name={form.name}
              shipModeId={form.shipModeId}
              onChange={(name) => onFormChange({ name })}
              onNext={goNext}
            />
          )}
          {questionStep === 4 && (
            <QuestionEmail
              email={form.email}
              onChange={(email) => onFormChange({ email })}
              onSubmit={onComplete}
            />
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
