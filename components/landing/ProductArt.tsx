import React from 'react';

export type ArtKind =
  | 'sdk' | 'studio' | 'cloud' | 'chat' | 'workflow'
  | 'enterprise' | 'usecases' | 'startups' | 'compare' | 'poc'
  | 'docs' | 'templates' | 'blog' | 'events' | 'community';

type Hue = { base: string; light: string; dark: string; tint: string };

/*
 * One line-art style for every menu and page illustration: blue outlines on
 * pale faces. Colours come from CSS variables so light and dark mode match.
 */
const INK = 'var(--art-ink)';
const LINE: Hue = { light: 'var(--art-top)', base: 'var(--art-left)', dark: 'var(--art-right)', tint: 'var(--art-bg)' };

const ART_VARS =
  '[--art-ink:#187CF4] [--art-bg:oklch(0.985_0.006_250)] [--art-top:#ffffff] [--art-left:oklch(0.955_0.022_250)] [--art-right:oklch(0.915_0.035_250)] ' +
  'dark:[--art-ink:#6FB2FF] dark:[--art-bg:oklch(0.235_0.014_262)] dark:[--art-top:oklch(0.31_0.03_258)] dark:[--art-left:oklch(0.265_0.028_258)] dark:[--art-right:oklch(0.225_0.022_258)]';

/** One isometric cube, centred on (x, y), edge length s. */
function Cube({ x, y, s, hue, children }: { x: number; y: number; s: number; hue: Hue; children?: React.ReactNode }) {
  const w = s * 0.866;
  const h = s / 2;
  return (
    <g>
      <polygon points={`${x},${y - s} ${x + w},${y - h} ${x},${y} ${x - w},${y - h}`} fill={hue.light} />
      <polygon points={`${x - w},${y - h} ${x},${y} ${x},${y + s} ${x - w},${y + h}`} fill={hue.base} />
      <polygon points={`${x},${y} ${x + w},${y - h} ${x + w},${y + h} ${x},${y + s}`} fill={hue.dark} />
      {children}
    </g>
  );
}

/** Isometric box: top rhombus of edge s, side height t, top centred on (x, y). */
function Slab({ x, y, s, t, hue, top }: { x: number; y: number; s: number; t: number; hue: Hue; top?: string }) {
  const w = s * 0.866;
  const h = s / 2;
  return (
    <g>
      <polygon points={`${x},${y - h} ${x + w},${y} ${x},${y + h} ${x - w},${y}`} fill={top ?? hue.light} />
      <polygon points={`${x - w},${y} ${x},${y + h} ${x},${y + h + t} ${x - w},${y + t}`} fill={hue.base} />
      <polygon points={`${x},${y + h} ${x + w},${y} ${x + w},${y + t} ${x},${y + h + t}`} fill={hue.dark} />
    </g>
  );
}

/** Text lines lying flat on an isometric page whose top is centred on (cx, cy). */
function PageLines({ cx, cy, s, rows = 3 }: { cx: number; cy: number; s: number; hue?: Hue; rows?: number }) {
  const w = s * 0.866;
  const h = s / 2;
  return (
    <g stroke={INK} strokeOpacity="0.7" strokeWidth="1.6" strokeLinecap="round">
      {Array.from({ length: rows }, (_, i) => {
        const t = 0.25 + (i * 0.5) / Math.max(1, rows - 1);
        // start on the left-top edge, run parallel to the top-right edge
        const x0 = cx - w + w * t + 7;
        const y0 = cy - h * t + 4;
        const len = (i === rows - 1 ? 0.45 : 0.62) * w;
        return <line key={i} x1={x0} y1={y0} x2={x0 + len} y2={y0 + len * 0.577} />;
      })}
    </g>
  );
}

/**
 * Small line illustration for a card: an isometric object on a pale dotted
 * tile, drawn in the same blue line style for every item.
 */
export function ProductArt({ kind }: { kind: ArtKind }) {
  const hue = LINE;
  const id = `menu-art-${kind}`;
  return (
    <svg viewBox="0 0 200 120" className={`h-full w-full ${ART_VARS}`} aria-hidden>
      <defs>
        <pattern id={`${id}-p`} width="12" height="12" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r="0.9" fill={INK} opacity="0.18" />
        </pattern>
      </defs>
      <rect width="200" height="120" fill={LINE.tint} />
      <rect width="200" height="120" fill={`url(#${id}-p)`} />
      <g stroke={INK} strokeWidth="1.1" strokeLinejoin="round">
      {kind === 'sdk' ? (
        <Cube x={100} y={58} s={34} hue={hue}>
          {/* code lines running along the left face */}
          {[9, 16, 23].map((k, i) => (
            <line key={k} x1={100 - 29.4 + 6} y1={58 - 17 + k + 3.5} x2={100 - 29.4 + 6 + [16, 11, 14][i]} y2={58 - 17 + k + 3.5 + [16, 11, 14][i] * 0.577} stroke={INK} strokeOpacity="0.85" strokeWidth="1.6" strokeLinecap="round" />
          ))}
        </Cube>
      ) : null}

      {kind === 'studio' ? (
        <g>
          <Cube x={100} y={60} s={32} hue={hue} />
          {/* floating screen with a play mark */}
          <g transform="translate(0 -4)">
            <polygon points="70,28 100,13 130,28 100,43" fill="var(--art-top)" opacity="0.92" />
            <polygon points="96,24 108,28 96,33" fill={INK} />
          </g>
        </g>
      ) : null}

      {kind === 'cloud' ? (
        <g>
          <Cube x={78} y={74} s={20} hue={hue} />
          <Cube x={122} y={74} s={20} hue={hue} />
          <Cube x={100} y={62} s={20} hue={hue} />
          <Cube x={100} y={40} s={20} hue={hue} />
        </g>
      ) : null}

      {kind === 'chat' ? (
        <g>
          <Cube x={100} y={60} s={32} hue={hue} />
          <g transform="translate(118 14)">
            <rect width="44" height="24" rx="12" fill="var(--art-top)" opacity="0.95" />
            <path d="M8 22 l-4 8 l10 -6 z" fill="var(--art-top)" opacity="0.95" />
            <circle cx="14" cy="12" r="2.4" fill={INK} />
            <circle cx="22" cy="12" r="2.4" fill={INK} />
            <circle cx="30" cy="12" r="2.4" fill={INK} />
          </g>
        </g>
      ) : null}

      {kind === 'workflow' ? (
        <g>
          <path d="M52 70 L100 46 L148 70" stroke={INK} strokeWidth="1.6" strokeDasharray="3 4" fill="none" />
          <Cube x={52} y={68} s={18} hue={hue} />
          <Cube x={100} y={46} s={18} hue={hue} />
          <Cube x={148} y={68} s={18} hue={hue} />
        </g>
      ) : null}
      {kind === 'enterprise' ? (
        <g>
          <Slab x={100} y={92} s={44} t={6} hue={hue} />
          <Cube x={100} y={82} s={22} hue={hue} />
          <Cube x={100} y={60} s={22} hue={hue} />
          <Cube x={100} y={38} s={22} hue={hue} />
          <path d="M134 22 l12 5 v9 c0 7 -5 11 -12 14 c-7 -3 -12 -7 -12 -14 v-9 z" fill="var(--art-top)" opacity="0.95" />
          <path d="M129 35 l4 4 l7 -8" stroke={INK} strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      ) : null}

      {kind === 'usecases' ? (
        <g>
          <Slab x={100} y={70} s={70} t={5} hue={hue} />
          <Cube x={100} y={58} s={15} hue={hue} />
          <Cube x={74} y={71} s={15} hue={hue} />
          <Cube x={126} y={71} s={15} hue={hue} />
          <Cube x={100} y={84} s={15} hue={hue} />
        </g>
      ) : null}

      {kind === 'startups' ? (
        <g>
          <path d="M100 100 L100 74" stroke={INK} strokeWidth="2" strokeDasharray="3 4" strokeLinecap="round" />
          <ellipse cx="100" cy="102" rx="18" ry="5" fill={INK} opacity="0.18" />
          <Cube x={100} y={46} s={26} hue={hue} />
          <path d="M100 8 l6 10 h-12 z" fill="var(--art-top)" opacity="0.95" />
        </g>
      ) : null}

      {kind === 'compare' ? (
        <g>
          <path d="M58 40 L142 40" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M100 40 L100 24" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <circle cx="100" cy="22" r="3.5" fill="var(--art-top)" />
          <Cube x={66} y={70} s={18} hue={hue} />
          <Cube x={134} y={66} s={26} hue={hue} />
        </g>
      ) : null}

      {kind === 'poc' ? (
        <g>
          <Cube x={92} y={62} s={30} hue={hue} />
          <circle cx="136" cy="28" r="13" fill="var(--art-top)" opacity="0.95" />
          <path d="M130 28 l4.5 4.5 l8 -9" stroke={INK} strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      ) : null}

      {kind === 'docs' ? (
        <g>
          <Slab x={100} y={78} s={54} t={7} hue={hue} />
          <Slab x={100} y={64} s={54} t={7} hue={hue} />
          <Slab x={100} y={50} s={54} t={7} hue={hue} top="var(--art-top)" />
          <PageLines cx={100} cy={50} s={54} hue={hue} />
        </g>
      ) : null}

      {kind === 'templates' ? (
        <g>
          <g fill="none" stroke={INK} strokeWidth="1.4" strokeDasharray="3 3">
            <polygon points="70,44 92,55 70,66 48,55" />
            <path d="M48 55 v26 l22 11 v-26 M92 55 v26 l-22 11" />
          </g>
          <Cube x={126} y={62} s={28} hue={hue} />
        </g>
      ) : null}

      {kind === 'blog' ? (
        <g>
          <ellipse cx="100" cy="96" rx="34" ry="7" fill={INK} opacity="0.16" />
          <Slab x={100} y={52} s={56} t={5} hue={hue} top="var(--art-top)" />
          <PageLines cx={100} cy={52} s={56} hue={hue} rows={4} />
        </g>
      ) : null}

      {kind === 'events' ? (
        <g>
          <Cube x={100} y={60} s={32} hue={hue}>
            <polygon points="100,28 127.7,44 100,60 72.3,44" fill="var(--art-top)" />
            <text x="100" y="49" textAnchor="middle" fontSize="13" fontWeight="600" fill={INK} fontFamily="Poppins, sans-serif" stroke="none">
              24
            </text>
          </Cube>
          <circle cx="86" cy="30" r="2.5" fill={INK} />
          <circle cx="114" cy="30" r="2.5" fill={INK} />
        </g>
      ) : null}

      {kind === 'community' ? (
        <g>
          <circle cx="146" cy="30" r="14" fill="var(--art-top)" opacity="0.95" />
          <circle cx="152" cy="25" r="12" fill={LINE.tint}  />
          <Cube x={72} y={72} s={18} hue={hue} />
          <Cube x={100} y={58} s={22} hue={hue} />
          <Cube x={128} y={76} s={16} hue={hue} />
        </g>
      ) : null}
      </g>
    </svg>
  );
}

