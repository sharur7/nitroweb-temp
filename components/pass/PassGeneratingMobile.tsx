'use client';

import type { ComponentProps } from 'react';
import PassGeneratingCore from './PassGeneratingCore';

export default function PassGeneratingMobile(props: ComponentProps<typeof PassGeneratingCore>) {
  return (
    <div className="flex min-h-[100svh] flex-col bg-[#06070A]">
      <PassGeneratingCore {...props} />
    </div>
  );
}
