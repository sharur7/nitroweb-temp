'use client';

import type { ReactNode } from 'react';
import ModalJourneyChain from './ModalJourneyChain';

export type JourneyIconId =
  | 'mobile'
  | 'mail'
  | 'desktop'
  | 'share'
  | 'users'
  | 'build'
  | 'tokens';

export interface JourneyStep {
  icon: JourneyIconId;
  label: string;
  hint: string;
}

export function ModalTopPill({ children }: { children: ReactNode }) {
  return (
    <div className="flex justify-center px-6 pb-1 pt-6 sm:px-8 sm:pt-7 sm:pb-2">
      <span className="inline-flex items-center rounded-full border border-white/12 bg-white/[0.05] px-4 py-[7px] font-poppins text-[13px] font-semibold uppercase tracking-[0.12em] text-white/80 sm:text-[14px]">
        {children}
      </span>
    </div>
  );
}

export function ModalContent({ children }: { children: ReactNode }) {
  return (
    <div className="px-6 pb-8 pt-8 text-center sm:px-8 sm:pb-9 sm:pt-9">
      {children}
    </div>
  );
}

const MODAL_COPY_WIDTH = 'max-w-[38ch]';

export function ModalHeadline({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2
      id={id}
      className={`mx-auto ${MODAL_COPY_WIDTH} font-poppins text-[clamp(1.35rem,5.5vw,1.65rem)] font-bold leading-[1.22] tracking-[-0.02em] text-white`}
    >
      {children}
    </h2>
  );
}

export function ModalLead({ children }: { children: ReactNode }) {
  return (
    <p
      className={`mx-auto mt-3.5 ${MODAL_COPY_WIDTH} font-poppins text-[15px] font-medium leading-[1.65] text-white/[0.62] sm:mt-4 sm:text-[16px] sm:leading-[1.68]`}
    >
      {children}
    </p>
  );
}

export function ModalDescription({ children }: { children: ReactNode }) {
  return (
    <p
      className={`mx-auto mt-5 ${MODAL_COPY_WIDTH} font-poppins text-[15px] font-medium leading-[1.72] text-white/[0.68] sm:text-[16px] sm:leading-[1.75]`}
    >
      {children}
    </p>
  );
}

export function ModalJourneyFlow({ steps }: { steps: JourneyStep[] }) {
  return <ModalJourneyChain steps={steps} />;
}
