'use client';

import type { ComponentProps } from 'react';
import QuestionnaireWizardCore from './QuestionnaireWizardCore';

export default function QuestionnaireWizardDesktop(
  props: ComponentProps<typeof QuestionnaireWizardCore>,
) {
  return (
    <div className="flex min-h-[100svh] flex-col items-center justify-center bg-[#06070A] px-6 py-10">
      <div className="pass-questionnaire-desktop-panel pass-page-shell-narrow flex w-full min-h-[min(720px,85vh)] flex-col">
        <QuestionnaireWizardCore {...props} />
      </div>
    </div>
  );
}
