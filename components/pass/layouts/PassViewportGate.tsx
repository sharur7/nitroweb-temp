'use client';

import type { ReactNode } from 'react';
import { usePassViewport } from '@/lib/use-pass-viewport';

interface PassViewportGateProps {
  mobile: ReactNode;
  desktop: ReactNode;
}

/** Renders one of two layout trees — mobile-first until viewport is known. */
export default function PassViewportGate({ mobile, desktop }: PassViewportGateProps) {
  const { isDesktop, ready } = usePassViewport();

  if (!ready) return <>{mobile}</>;

  return <>{isDesktop ? desktop : mobile}</>;
}
