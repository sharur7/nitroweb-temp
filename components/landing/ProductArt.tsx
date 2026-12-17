import React from 'react';

export type ArtKind =
  | 'sdk' | 'studio' | 'cloud' | 'chat' | 'workflow'
  | 'enterprise' | 'usecases' | 'startups' | 'compare' | 'poc'
  | 'docs' | 'templates' | 'blog' | 'events' | 'community';

/*
 * One isometric style for every menu and page illustration: solid blocks in
 * three shades of NitroStack blue (light top, mid left, deep right) with thin
 * light edges, on a soft blue tile. Colours come from CSS variables so light
 * and dark mode both read well.
 */
const ART_VARS =
  '[--art-bg-a:oklch(0.975_0.014_245)] [--art-bg-b:oklch(0.925_0.045_248)] [--art-dot:#187CF4] ' +
  '[--art-top:oklch(0.9_0.06_245)] [--art-left:oklch(0.72_0.13_250)] [--art-right:#187CF4] [--art-edge:rgba(255,255,255,0.75)] ' +
  '[--art-ink:#1366D6] [--art-on:#ffffff] [--art-soft:oklch(0.95_0.03_245)] ' +
  'dark:[--art-bg-a:oklch(0.25_0.03_258)] dark:[--art-bg-b:oklch(0.3_0.07_256)] dark:[--art-dot:#7FB8FF] ' +
  'dark:[--art-top:oklch(0.62_0.13_250)] dark:[--art-left:oklch(0.48_0.15_254)] dark:[--art-right:oklch(0.38_0.13_258)] dark:[--art-edge:rgba(255,255,255,0.18)] ' +
  'dark:[--art-ink:#9BD0FF] dark:[--art-on:#ffffff] dark:[--art-soft:oklch(0.4_0.08_255)]';

const TOP = 'var(--art-top)';
const LEFT = 'var(--art-left)';
const RIGHT = 'var(--art-right)';
const EDGE = 'var(--art-edge)';
const INK = 'var(--art-ink)';
const ON = 'var(--art-on)';
const SOFT = 'var(--art-soft)';

const C = 0.866;

/**
 * Per-illustration fit: moves (and if needed shrinks) each drawing so its
 * bounds sit centred in the 200×120 tile with even breathing room. Measured
 * from each drawing's bounding box.
 */
const FIT: Record<ArtKind, string> = {
  sdk: 'translate(100 60) scale(1.111) translate(-100.0 -58.0)',
  studio: 'translate(100 60) scale(1.111) translate(-100.0 -58.0)',
  cloud: 'translate(100 60) scale(1.034) translate(-110.2 -54.3)',
  chat: 'translate(100 60) scale(1.026) translate(-110.2 -55.0)',
  workflow: 'translate(100 60) scale(1.072) translate(-100.0 -60.0)',
  enterprise: 'translate(100 60) scale(0.769) translate(-105.5 -70.0)',
  usecases: 'translate(100 60) scale(1.026) translate(-100.0 -73.0)',
  startups: 'translate(100 60) scale(0.800) translate(-106.7 -64.0)',
  compare: 'translate(100 60) scale(0.762) translate(-104.1 -67.5)',
  poc: 'translate(100 60) scale(1.067) translate(-108.7 -54.5)',
  docs: 'translate(100 60) scale(0.879) translate(-100.0 -69.5)',
  templates: 'translate(100 60) scale(1.120) translate(-101.7 -63.0)',
  blog: 'translate(100 60) scale(1.081) translate(-101.3 -59.0)',
  events: 'translate(100 60) scale(1.120) translate(-100.0 -69.0)',
  community: 'translate(100 60) scale(0.994) translate(-113.0 -51.8)',
};

/* Transforms that map a unit square onto each visible face of a cube whose
 * front-top vertex is (x, y) and edge is s. Draw face content in 0..s units. */
const leftFace = (x: number, y: number, s: number) => `matrix(${C} 0.5 0 1 ${x - s * C} ${y - s / 2})`;
const rightFace = (x: number, y: number) => `matrix(${C} -0.5 0 1 ${x} ${y})`;

/** Solid isometric cube. (x, y) is the front-top vertex; s is the edge. */
function Cube({ x, y, s, ghost, children }: { x: number; y: number; s: number; ghost?: boolean; children?: React.ReactNode }) {
  const w = s * C;
  const h = s / 2;
  return (
    <g opacity={ghost ? 0.45 : 1}>
      <polygon points={`${x},${y - s} ${x + w},${y - h} ${x},${y} ${x - w},${y - h}`} fill={TOP} />
      <polygon points={`${x - w},${y - h} ${x},${y} ${x},${y + s} ${x - w},${y + h}`} fill={LEFT} />
      <polygon points={`${x},${y} ${x + w},${y - h} ${x + w},${y + h} ${x},${y + s}`} fill={RIGHT} />
      {children}
    </g>
  );
}

/** Isometric slab: top rhombus of edge s centred on (x, y), thickness t. */
function Slab({ x, y, s, t, top = TOP, children }: { x: number; y: number; s: number; t: number; top?: string; children?: React.ReactNode }) {
  const w = s * C;
  const h = s / 2;
  return (
    <g>
      <polygon points={`${x},${y - h} ${x + w},${y} ${x},${y + h} ${x - w},${y}`} fill={top} />
      <polygon points={`${x - w},${y} ${x},${y + h} ${x},${y + h + t} ${x - w},${y + t}`} fill={LEFT} />
      <polygon points={`${x},${y + h} ${x + w},${y} ${x + w},${y + t} ${x},${y + h + t}`} fill={RIGHT} />
      {children}
    </g>
  );
}

/** Lines of text lying on a slab's top face (slab centred on (x, y), edge s). */
function SlabLines({ x, y, s, rows = 3 }: { x: number; y: number; s: number; rows?: number }) {
  // the slab's top face as a unit square: origin at its left corner
  const t = `matrix(${C} -0.5 ${C} 0.5 ${x - s * C} ${y})`;
  return (
    <g transform={t} stroke={INK} strokeWidth={2.2} strokeLinecap="round" opacity={0.8}>
      {Array.from({ length: rows }, (_, i) => {
        const v = s * (0.25 + (i * 0.5) / Math.max(1, rows - 1));
        return <line key={i} x1={s * 0.2} y1={v} x2={s * (i === rows - 1 ? 0.55 : 0.8)} y2={v} vectorEffect="non-scaling-stroke" />;
      })}
    </g>
  );
}

/**
 * Small illustration for a menu or product card: isometric blocks in blue on
 * a soft blue tile.
 */
export function ProductArt({ kind }: { kind: ArtKind }) {
  const id = `menu-art-${kind}`;
  return (
    <svg viewBox="0 0 200 120" className={`h-full w-full ${ART_VARS}`} aria-hidden>
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--art-bg-a)" />
          <stop offset="1" stopColor="var(--art-bg-b)" />
        </linearGradient>
        <pattern id={`${id}-p`} width="12" height="12" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r="0.9" fill="var(--art-dot)" opacity="0.16" />
        </pattern>
        <radialGradient id={`${id}-glow`} cx="0.5" cy="0.62" r="0.45">
          <stop offset="0" stopColor="#187CF4" stopOpacity="0.28" />
          <stop offset="1" stopColor="#187CF4" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="200" height="120" fill={`url(#${id}-bg)`} />
      <rect width="200" height="120" fill={`url(#${id}-p)`} />
      <ellipse cx="100" cy="74" rx="80" ry="40" fill={`url(#${id}-glow)`} />

      <g className="ns-art-float">
      <g data-art-content stroke={EDGE} strokeWidth="0.8" strokeLinejoin="round" transform={FIT[kind]}>
        {kind === 'sdk' ? (
          <g>
            <Cube x={100} y={58} s={36}>
              {/* </> on the left face */}
              <g transform={leftFace(100, 58, 36)} stroke="none">
                <text x="18" y="23" textAnchor="middle" fontSize="13" fontWeight="600" fill={ON} fontFamily="ui-monospace, monospace">
                  {'</>'}
                </text>
              </g>
              {/* code lines on the right face */}
              <g transform={rightFace(100, 58)} stroke={ON} strokeOpacity="0.85" strokeWidth="2.4" strokeLinecap="round">
                <line x1="7" y1="10" x2="26" y2="10" vectorEffect="non-scaling-stroke" />
                <line x1="12" y1="18" x2="29" y2="18" vectorEffect="non-scaling-stroke" />
                <line x1="12" y1="26" x2="22" y2="26" vectorEffect="non-scaling-stroke" />
              </g>
            </Cube>
          </g>
        ) : null}

        {kind === 'studio' ? (
          <g>
            <Cube x={100} y={58} s={36}>
              {/* screen on the right face with a play button */}
              <g transform={rightFace(100, 58)}>
                <rect x="5" y="6" width="26" height="20" rx="2.5" fill={SOFT} stroke="none" />
                <polygon points="15,11 15,21 23,16" fill={INK} stroke="none" />
              </g>
              {/* form rows on the left face */}
              <g transform={leftFace(100, 58, 36)} stroke={ON} strokeOpacity="0.8" strokeWidth="2.4" strokeLinecap="round">
                <line x1="7" y1="11" x2="28" y2="11" vectorEffect="non-scaling-stroke" />
                <line x1="7" y1="19" x2="24" y2="19" vectorEffect="non-scaling-stroke" />
                <line x1="7" y1="27" x2="18" y2="27" vectorEffect="non-scaling-stroke" />
              </g>
            </Cube>
          </g>
        ) : null}

        {kind === 'cloud' ? (
          <g>
            {/* back, top, then the two front cubes so overlaps read correctly */}
            <Cube x={100} y={60} s={22} />
            <Cube x={100} y={38} s={22} />
            <Cube x={80.9} y={71} s={22} />
            <Cube x={119.1} y={71} s={22} />
            <path d="M132 22 a7 7 0 0 1 13 -3 a6 6 0 0 1 9 6 a5 5 0 0 1 -1 10 h-20 a6.5 6.5 0 0 1 -1 -13 z" fill={LEFT} />
          </g>
        ) : null}

        {kind === 'chat' ? (
          <g>
            <Cube x={88} y={62} s={32} />
            {/* no edge stroke here: it drew a seam where the tail meets the bubble */}
            <g transform="translate(112 16)" stroke="none">
              <rect width="48" height="26" rx="13" fill={RIGHT} />
              <path d="M10 24 l-4 9 l12 -7 z" fill={RIGHT} />
              <circle cx="15" cy="13" r="2.6" fill={ON} stroke="none" />
              <circle cx="24" cy="13" r="2.6" fill={ON} stroke="none" />
              <circle cx="33" cy="13" r="2.6" fill={ON} stroke="none" />
            </g>
          </g>
        ) : null}

        {kind === 'workflow' ? (
          <g>
            <g stroke={INK} strokeWidth="1.6" strokeDasharray="3 4" fill="none" strokeLinecap="round" opacity="0.75">
              <path d="M58 74 L94 54" />
              <path d="M106 54 L142 74" />
            </g>
            <Cube x={100} y={48} s={20} />
            <Cube x={52} y={72} s={20} />
            <Cube x={148} y={72} s={20} />
            <circle cx="76" cy="64" r="3" fill={INK} stroke="none" />
            <circle cx="124" cy="64" r="3" fill={INK} stroke="none" />
          </g>
        ) : null}

        {kind === 'enterprise' ? (
          <g>
            <Slab x={96} y={94} s={44} t={6} />
            <Cube x={96} y={84} s={22} />
            <Cube x={96} y={62} s={22} />
            <Cube x={96} y={40} s={22} />
            <path d="M140 20 l13 5 v10 c0 8 -6 12 -13 15 c-7 -3 -13 -7 -13 -15 v-10 z" fill={RIGHT} />
            <path d="M134.5 34 l4 4 l7.5 -8" stroke={ON} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        ) : null}

        {kind === 'usecases' ? (
          <g>
            <Slab x={100} y={70} s={72} t={6} />
            <Cube x={100} y={58} s={15} />
            <Cube x={74} y={71} s={15} />
            <Cube x={126} y={71} s={15} />
            <Cube x={100} y={84} s={15} />
          </g>
        ) : null}

        {kind === 'startups' ? (
          <g>
            <path d="M100 114 L100 94" stroke={INK} strokeWidth="2" strokeDasharray="3 4" strokeLinecap="round" opacity="0.7" />
            <path d="M93 80 q7 16 14 0 q-7 5 -14 0 z" fill="#05A3FD" stroke="none" />
            <Cube x={100} y={54} s={26} />
            {/* nose cone sitting on the cube's top face */}
            <polygon points="100,14 77.5,41 100,54" fill={LEFT} />
            <polygon points="100,14 100,54 122.5,41" fill={RIGHT} />
            <circle cx="62" cy="28" r="1.8" fill={INK} stroke="none" />
            <circle cx="146" cy="40" r="1.8" fill={INK} stroke="none" />
            <circle cx="152" cy="18" r="1.2" fill={INK} stroke="none" />
          </g>
        ) : null}

        {kind === 'compare' ? (
          <g>
            <Slab x={100} y={88} s={54} t={5} />
            {/* a short stack and a tall, highlighted one */}
            <Cube x={82} y={78} s={16} ghost />
            <Cube x={118} y={78} s={16} />
            <Cube x={118} y={62} s={16} />
            <Cube x={118} y={46} s={16} />
            <circle cx="146" cy="24" r="9" fill={RIGHT} />
            <path d="M141.5 24 l3.2 3.2 l5.8 -6.4" stroke={ON} strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        ) : null}

        {kind === 'poc' ? (
          <g>
            <Cube x={92} y={60} s={32} />
            <circle cx="140" cy="30" r="13" fill={RIGHT} />
            <path d="M134 30 l4.5 4.5 l8 -9" stroke={ON} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        ) : null}

        {kind === 'docs' ? (
          <g>
            <Slab x={100} y={80} s={56} t={7} />
            <Slab x={100} y={66} s={56} t={7} />
            <Slab x={100} y={52} s={56} t={7} top={SOFT}>
              <SlabLines x={100} y={52} s={56} />
            </Slab>
          </g>
        ) : null}

        {kind === 'templates' ? (
          <g>
            {/* one solid block and two lighter copies made from it */}
            <Cube x={60} y={70} s={22} ghost />
            <Cube x={100} y={52} s={22} ghost />
            <Cube x={140} y={70} s={26} />
            <g stroke={INK} strokeWidth="1.4" strokeDasharray="2 3" fill="none" opacity="0.6">
              <path d="M82 64 L92 59" />
              <path d="M116 58 L124 62" />
            </g>
          </g>
        ) : null}

        {kind === 'blog' ? (
          <g>
            <Slab x={100} y={58} s={64} t={6} top={SOFT}>
              <SlabLines x={100} y={58} s={64} rows={4} />
            </Slab>
            <Cube x={146} y={36} s={14} />
          </g>
        ) : null}

        {kind === 'events' ? (
          <g>
            <Slab x={100} y={64} s={60} t={10} top={SOFT}>
              {/* a small calendar grid on the top face, one day picked */}
              <g transform={`matrix(${C} -0.5 ${C} 0.5 ${100 - 60 * C} 64)`} stroke="none">
                {Array.from({ length: 12 }, (_, i) => {
                  const cx = 12 + (i % 4) * 12;
                  const cy = 14 + Math.floor(i / 4) * 14;
                  return <rect key={i} x={cx - 4} y={cy - 4} width="8" height="8" rx="2" fill={i === 6 ? RIGHT : INK} opacity={i === 6 ? 1 : 0.22} />;
                })}
              </g>
            </Slab>
          </g>
        ) : null}

        {kind === 'community' ? (
          <g>
            <circle cx="150" cy="30" r="15" fill={LEFT} />
            <circle cx="157" cy="24" r="12.5" fill={`url(#${id}-bg)`} stroke="none" />
            <Cube x={100} y={56} s={22} />
            <Cube x={72} y={72} s={18} />
            <Cube x={128} y={76} s={16} />
          </g>
        ) : null}
      </g>
      </g>
    </svg>
  );
}
