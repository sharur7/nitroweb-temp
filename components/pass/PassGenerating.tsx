'use client';

import PassViewportGate from './layouts/PassViewportGate';
import PassGeneratingDesktop from './PassGeneratingDesktop';
import PassGeneratingMobile from './PassGeneratingMobile';
import type { PassGeneratingCoreProps } from './PassGeneratingCore';

export default function PassGenerating(props: PassGeneratingCoreProps) {
  return (
    <PassViewportGate
      mobile={<PassGeneratingMobile {...props} />}
      desktop={<PassGeneratingDesktop {...props} />}
    />
  );
}
