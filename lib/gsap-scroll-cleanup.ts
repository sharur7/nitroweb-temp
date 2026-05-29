'use client';

import { ScrollTrigger } from 'gsap/ScrollTrigger';

/** Kill ScrollTriggers that pin/reparent DOM nodes — call before React unmounts pinned sections. */
export function killCreatorPassScrollTriggers(): void {
  if (typeof window === 'undefined') return;
  ScrollTrigger.getAll().forEach((st) => st.kill(true));
}
