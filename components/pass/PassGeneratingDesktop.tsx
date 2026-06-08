'use client';

import type { ComponentProps } from 'react';
import PassGeneratingCore from './PassGeneratingCore';

export default function PassGeneratingDesktop(props: ComponentProps<typeof PassGeneratingCore>) {
  return (
    <div className="flex min-h-[100svh] flex-col items-center justify-center bg-[#06070A] px-6 py-12">
      <div className="pass-generating-desktop-panel w-full">
        <PassGeneratingCore {...props} />
      </div>
    </div>
  );
}
