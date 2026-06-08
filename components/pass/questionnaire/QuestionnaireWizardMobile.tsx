'use client';

import type { ComponentProps } from 'react';
import QuestionnaireWizardCore from './QuestionnaireWizardCore';

export default function QuestionnaireWizardMobile(
  props: ComponentProps<typeof QuestionnaireWizardCore>,
) {
  return (
    <div className="flex min-h-[100svh] flex-col bg-[#06070A]">
      <div className="pass-page-shell-narrow flex min-h-0 flex-1 flex-col">
        <QuestionnaireWizardCore {...props} />
      </div>
    </div>
  );
}
