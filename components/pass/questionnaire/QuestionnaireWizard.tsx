'use client';

import PassViewportGate from '../layouts/PassViewportGate';
import QuestionnaireWizardDesktop from './QuestionnaireWizardDesktop';
import QuestionnaireWizardMobile from './QuestionnaireWizardMobile';
import type { QuestionnaireWizardCoreProps } from './QuestionnaireWizardCore';

export default function QuestionnaireWizard(props: QuestionnaireWizardCoreProps) {
  return (
    <PassViewportGate
      mobile={<QuestionnaireWizardMobile {...props} />}
      desktop={<QuestionnaireWizardDesktop {...props} />}
    />
  );
}
