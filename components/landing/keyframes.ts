/** Keyframes shared by the landing visuals. Rendered once by LandingBackdrop. */
export const LANDING_KEYFRAMES = `
  /* Landing palette: pure white in light mode, a soft blue-charcoal (never jet black) in dark mode. */
  :root:root {
    --background: #ffffff;
    --card: #ffffff;
    --muted: oklch(0.975 0.004 255);
    --muted-foreground: oklch(0.49 0.025 260);
    --border: oklch(0.925 0.006 255);
    --l-raised: oklch(0.985 0.003 255);
    --l-code: oklch(0.2 0.02 262);
    --l-panel: oklch(0.955 0.02 245);
  }
  :root:root.dark {
    --background: oklch(0.185 0.012 262);
    --card: oklch(0.215 0.013 262);
    --muted: oklch(0.25 0.013 262);
    --muted-foreground: oklch(0.76 0.015 262);
    --border: oklch(0.3 0.013 262);
    --l-raised: oklch(0.215 0.013 262);
    --l-code: oklch(0.155 0.014 262);
    --l-panel: oklch(0.26 0.04 258);
  }
  html, body { background: var(--background); }
  /* Accessible blue text: darker on white, lighter on the dark background (WCAG AA). */
  .dark .text-\\[\\#1366D6\\] { color: #6FB2FF; }

  .landing-pulse { animation: landing-pulse 2.8s linear infinite; }
  @keyframes landing-pulse { from { stroke-dashoffset: 100; } to { stroke-dashoffset: 0; } }
  .landing-beam { animation: landing-beam var(--beam-dur, 9s) linear infinite; animation-delay: var(--beam-delay, 0s); }
  @keyframes landing-beam { from { background-position: 0 -700px; } to { background-position: 0 0; } }
  .landing-rim { animation: landing-rim 14s linear infinite; }
  @keyframes landing-rim { to { transform: rotate(360deg); } }
  .landing-caret { animation: landing-caret 1s steps(1) infinite; }
  @keyframes landing-caret { 50% { opacity: 0; } }
  .landing-marquee { animation: landing-marquee var(--marquee-dur, 40s) linear infinite; }
  .landing-marquee-wrap:hover .landing-marquee { animation-play-state: paused; }
  @keyframes landing-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
  @media (prefers-reduced-motion: reduce) {
    .landing-marquee { animation: none; }
    .landing-pulse { animation: none; opacity: 0; }
    .landing-beam, .landing-rim, .landing-caret { animation: none; }
  }
`;
