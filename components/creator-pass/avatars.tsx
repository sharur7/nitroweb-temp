import React from 'react';

/**
 * Yubo-inspired Gen-Z pixel portraits — consistent grid, expressive faces,
 * vibrant hair, subtle SVG motion (shine sweep + eye blink).
 */

interface AvatarSvgProps {
  className?: string;
}

const PIXEL = 4;
const VIEW = 64;

type Cell = [number, number];

interface CharacterSpec {
  key: string;
  bgFrom: string;
  bgTo: string;
  skin: string;
  skinShadow: string;
  hair: string;
  hairBack: Cell[];
  hairFront: Cell[];
  face: Cell[];
  faceShadow: Cell[];
  eyeLeft: number;
  eyeRight: number;
  eyeY: number;
  pupil: string;
  blush?: Cell[];
  mouth: Cell[];
  mouthColor: string;
  extras?: React.ReactNode;
  winkRight?: boolean;
}

function GridPixels({
  cells,
  color,
  opacity = 1,
}: {
  cells: Cell[];
  color: string;
  opacity?: number;
}) {
  return (
    <g opacity={opacity}>
      {cells.map(([x, y], i) => (
        <rect
          key={`${x}-${y}-${i}`}
          x={x * PIXEL}
          y={y * PIXEL}
          width={PIXEL}
          height={PIXEL}
          fill={color}
          shapeRendering="crispEdges"
        />
      ))}
    </g>
  );
}

function Eyes({
  y,
  leftX,
  rightX,
  pupil,
  winkRight = false,
}: {
  y: number;
  leftX: number;
  rightX: number;
  pupil: string;
  winkRight?: boolean;
}) {
  const eye = (x: number) =>
    [
      [x, y],
      [x + 1, y],
      [x, y + 1],
      [x + 1, y + 1],
    ] as Cell[];

  const left = eye(leftX);
  const right = eye(rightX);

  return (
    <g>
      <g>
        <animate
          attributeName="opacity"
          values="1;1;0.12;1;1"
          keyTimes="0;0.88;0.92;0.96;1"
          dur="4.2s"
          repeatCount="indefinite"
        />
        <GridPixels cells={left} color="#ffffff" />
        {!winkRight ? <GridPixels cells={right} color="#ffffff" /> : null}
        <GridPixels cells={[[leftX + 1, y + 1]]} color={pupil} />
        {!winkRight ? <GridPixels cells={[[rightX + 1, y + 1]]} color={pupil} /> : null}
        <GridPixels cells={[[leftX, y]]} color="#ffffff" opacity={0.95} />
        {!winkRight ? (
          <GridPixels cells={[[rightX, y]]} color="#ffffff" opacity={0.95} />
        ) : (
          <GridPixels
            cells={[
              [rightX, y + 1],
              [rightX + 1, y + 1],
            ]}
            color="#0E0F14"
          />
        )}
      </g>
    </g>
  );
}

function Frame({
  id,
  bgFrom,
  bgTo,
  children,
  className,
}: {
  id: string;
  bgFrom: string;
  bgTo: string;
  children: React.ReactNode;
  className?: string;
}) {
  const gradId = `yubo-bg-${id}`;
  const glowId = `yubo-glow-${id}`;
  const shineId = `yubo-shine-${id}`;
  const clipId = `yubo-clip-${id}`;

  return (
    <svg
      viewBox={`0 0 ${VIEW} ${VIEW}`}
      xmlns="http://www.w3.org/2000/svg"
      className={`avatar-yubo ${className ?? ''}`.trim()}
      role="img"
      aria-label={`avatar-${id}`}
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={bgFrom} />
          <stop offset="100%" stopColor={bgTo} />
        </linearGradient>
        <radialGradient id={glowId} cx="50%" cy="28%" r="65%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={shineId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <clipPath id={clipId}>
          <rect width={VIEW} height={VIEW} rx="10" />
        </clipPath>
      </defs>

      <style>{`
        @media (prefers-reduced-motion: no-preference) {
          .avatar-yubo { animation: avatar-yubo-float 4.5s ease-in-out infinite; }
        }
        @keyframes avatar-yubo-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-1.5px); }
        }
      `}</style>

      <rect width={VIEW} height={VIEW} rx="10" fill={`url(#${gradId})`} />
      <rect width={VIEW} height={VIEW} rx="10" fill={`url(#${glowId})`} />

      <g opacity="0.06">
        {Array.from({ length: 16 }).map((_, i) => (
          <rect key={i} x="0" y={i * 4} width={VIEW} height="1" fill="#ffffff" />
        ))}
      </g>

      {children}

      <g clipPath={`url(#${clipId})`} opacity="0.22">
        <rect x="-16" y="0" width="14" height={VIEW} fill={`url(#${shineId})`}>
          <animate
            attributeName="x"
            from="-16"
            to={String(VIEW + 8)}
            dur="3.2s"
            repeatCount="indefinite"
          />
        </rect>
      </g>

      <g opacity="0.7">
        <rect x="50" y="8" width="3" height="3" fill="#ffffff">
          <animate
            attributeName="opacity"
            values="0.2;0.9;0.2"
            dur="2.4s"
            repeatCount="indefinite"
          />
        </rect>
        <rect x="10" y="48" width="2" height="2" fill="#ffffff">
          <animate
            attributeName="opacity"
            values="0.15;0.75;0.15"
            dur="3.1s"
            repeatCount="indefinite"
          />
        </rect>
      </g>
    </svg>
  );
}

function YuboCharacter({ spec, className }: { spec: CharacterSpec; className?: string }) {
  return (
    <Frame id={spec.key} bgFrom={spec.bgFrom} bgTo={spec.bgTo} className={className}>
      <g>
        <GridPixels cells={spec.hairBack} color={spec.hair} />
        <GridPixels cells={spec.face} color={spec.skin} />
        <GridPixels cells={spec.faceShadow} color={spec.skinShadow} opacity={0.85} />
        <GridPixels cells={spec.hairFront} color={spec.hair} />
        {spec.blush ? <GridPixels cells={spec.blush} color="#FF8FAB" opacity={0.45} /> : null}
        <Eyes
          y={spec.eyeY}
          leftX={spec.eyeLeft}
          rightX={spec.eyeRight}
          pupil={spec.pupil}
          winkRight={spec.winkRight}
        />
        <GridPixels cells={spec.mouth} color={spec.mouthColor} />
        {spec.extras}
      </g>
    </Frame>
  );
}

const FACE: Cell[] = [
  [5, 6], [6, 6], [7, 6], [8, 6], [9, 6], [10, 6],
  [4, 7], [5, 7], [6, 7], [7, 7], [8, 7], [9, 7], [10, 7], [11, 7],
  [4, 8], [5, 8], [6, 8], [7, 8], [8, 8], [9, 8], [10, 8], [11, 8],
  [4, 9], [5, 9], [6, 9], [7, 9], [8, 9], [9, 9], [10, 9], [11, 9],
  [5, 10], [6, 10], [7, 10], [8, 10], [9, 10], [10, 10],
  [6, 11], [7, 11], [8, 11], [9, 11],
];

const FACE_SHADOW: Cell[] = [
  [5, 10], [10, 10], [6, 11], [9, 11], [7, 11], [8, 11],
];

const SPECS: CharacterSpec[] = [
  {
    key: 'a1',
    bgFrom: '#187CF4',
    bgTo: '#7B61FF',
    skin: '#FFD6B3',
    skinShadow: '#E8A87C',
    hair: '#22D3EE',
    hairBack: [
      [4, 2], [5, 2], [6, 2], [7, 2], [8, 2], [9, 2], [10, 2], [11, 2],
      [3, 3], [4, 3], [5, 3], [6, 3], [7, 3], [8, 3], [9, 3], [10, 3], [11, 3], [12, 3],
      [3, 4], [12, 4], [3, 5], [12, 5],
    ],
    hairFront: [[5, 5], [6, 5], [10, 5], [11, 5]],
    face: FACE,
    faceShadow: FACE_SHADOW,
    eyeLeft: 5,
    eyeRight: 9,
    eyeY: 7,
    pupil: '#0E7490',
    blush: [[4, 9], [11, 9]],
    mouth: [[7, 10], [8, 10]],
    mouthColor: '#FF6B9D',
    extras: (
      <GridPixels
        cells={[
          [12, 8],
          [12, 9],
        ]}
        color="#FDE047"
      />
    ),
  },
  {
    key: 'a2',
    bgFrom: '#EC4899',
    bgTo: '#7B61FF',
    skin: '#FFE0C2',
    skinShadow: '#DFA878',
    hair: '#F472B6',
    hairBack: [
      [3, 3], [4, 3], [5, 3], [6, 3], [7, 3], [8, 3], [9, 3], [10, 3], [11, 3], [12, 3],
      [3, 4], [12, 4], [3, 5], [12, 5], [4, 6], [11, 6],
    ],
    hairFront: [
      [4, 4], [5, 4], [6, 4], [9, 4], [10, 4], [11, 4],
      [5, 5], [10, 5],
    ],
    face: FACE,
    faceShadow: FACE_SHADOW,
    eyeLeft: 5,
    eyeRight: 9,
    eyeY: 7,
    pupil: '#BE185D',
    blush: [[4, 8], [11, 8], [4, 9], [11, 9]],
    mouth: [[6, 10], [7, 10], [8, 10], [9, 10]],
    mouthColor: '#FB7185',
  },
  {
    key: 'a3',
    bgFrom: '#10B981',
    bgTo: '#05A3FD',
    skin: '#C68642',
    skinShadow: '#8D5524',
    hair: '#34D399',
    hairBack: [
      [3, 4], [4, 4], [11, 4], [12, 4],
      [2, 5], [3, 5], [12, 5], [13, 5],
      [2, 6], [13, 6], [2, 7], [13, 7], [2, 8], [13, 8],
      [4, 2], [5, 2], [6, 2], [7, 2], [8, 2], [9, 2], [10, 2], [11, 2],
      [3, 3], [4, 3], [5, 3], [6, 3], [7, 3], [8, 3], [9, 3], [10, 3], [11, 3], [12, 3],
    ],
    hairFront: [[5, 5], [6, 5], [7, 5], [8, 5]],
    face: FACE,
    faceShadow: FACE_SHADOW,
    eyeLeft: 5,
    eyeRight: 9,
    eyeY: 7,
    pupil: '#065F46',
    mouth: [[7, 10], [8, 10]],
    mouthColor: '#0E0F14',
    extras: (
      <>
        <GridPixels
          cells={[
            [4, 7], [5, 7], [6, 7], [7, 7], [8, 7], [9, 7], [10, 7], [11, 7],
          ]}
          color="#0E0F14"
          opacity={0.85}
        />
        <GridPixels cells={[[6, 7], [9, 7]]} color="#ffffff" />
      </>
    ),
  },
  {
    key: 'a4',
    bgFrom: '#6366F1',
    bgTo: '#EC4899',
    skin: '#FFD6B3',
    skinShadow: '#E8A87C',
    hair: '#A78BFA',
    hairBack: [
      [3, 2], [4, 2], [5, 2], [6, 2], [7, 2], [8, 2], [9, 2], [10, 2], [11, 2], [12, 2],
      [2, 3], [3, 3], [4, 3], [10, 3], [11, 3], [12, 3], [13, 3],
      [2, 4], [13, 4], [3, 5], [12, 5],
    ],
    hairFront: [
      [5, 3], [6, 3], [7, 3], [8, 3], [9, 3],
      [4, 4], [5, 4], [10, 4], [11, 4],
    ],
    face: FACE,
    faceShadow: FACE_SHADOW,
    eyeLeft: 5,
    eyeRight: 9,
    eyeY: 7,
    pupil: '#5B21B6',
    blush: [[4, 9], [11, 9]],
    mouth: [[7, 10], [8, 10], [7, 11], [8, 11]],
    mouthColor: '#0E0F14',
  },
  {
    key: 'a5',
    bgFrom: '#F59E0B',
    bgTo: '#EF4444',
    skin: '#FFE8D1',
    skinShadow: '#E8B48C',
    hair: '#FDE68A',
    hairBack: [
      [5, 1], [6, 1], [7, 1], [8, 1], [9, 1], [10, 1],
      [4, 2], [5, 2], [6, 2], [9, 2], [10, 2], [11, 2],
      [3, 3], [4, 3], [11, 3], [12, 3],
      [3, 4], [12, 4],
    ],
    hairFront: [
      [5, 3], [6, 3], [7, 3], [8, 3], [9, 3], [10, 3],
      [6, 4], [9, 4],
    ],
    face: FACE,
    faceShadow: FACE_SHADOW,
    eyeLeft: 5,
    eyeRight: 9,
    eyeY: 7,
    pupil: '#CA8A04',
    mouth: [[8, 10], [9, 10]],
    mouthColor: '#FB7185',
    winkRight: true,
  },
  {
    key: 'a6',
    bgFrom: '#EF4444',
    bgTo: '#F59E0B',
    skin: '#8D5524',
    skinShadow: '#5C3A1E',
    hair: '#F87171',
    hairBack: [
      [2, 4], [3, 4], [12, 4], [13, 4],
      [2, 5], [3, 5], [12, 5], [13, 5],
      [2, 6], [13, 6],
      [4, 2], [5, 2], [6, 2], [9, 2], [10, 2], [11, 2],
      [3, 3], [4, 3], [5, 3], [10, 3], [11, 3], [12, 3],
    ],
    hairFront: [[6, 3], [7, 3], [8, 3], [9, 3]],
    face: FACE,
    faceShadow: FACE_SHADOW,
    eyeLeft: 5,
    eyeRight: 9,
    eyeY: 7,
    pupil: '#1E1B4B',
    blush: [[4, 8], [11, 8]],
    mouth: [[6, 10], [7, 10], [8, 10], [9, 10]],
    mouthColor: '#0E0F14',
    extras: (
      <>
        <GridPixels cells={[[3, 8], [12, 8]]} color="#FDE047" />
        <GridPixels cells={[[3, 9], [12, 9]]} color="#FDE047" opacity={0.7} />
      </>
    ),
  },
  {
    key: 'a7',
    bgFrom: '#05A3FD',
    bgTo: '#2AB5A5',
    skin: '#E8B48C',
    skinShadow: '#C68642',
    hair: '#2DD4BF',
    hairBack: [
      [4, 2], [5, 2], [6, 2], [7, 2], [8, 2], [9, 2], [10, 2], [11, 2],
      [3, 3], [12, 3], [3, 4], [12, 4],
      [2, 7], [2, 8], [13, 7], [13, 8],
    ],
    hairFront: [
      [7, 3], [8, 3],
      [6, 4], [7, 4], [8, 4], [9, 4],
      [10, 5], [11, 5],
    ],
    face: FACE,
    faceShadow: FACE_SHADOW,
    eyeLeft: 5,
    eyeRight: 9,
    eyeY: 7,
    pupil: '#0F766E',
    mouth: [[7, 10]],
    mouthColor: '#0E0F14',
  },
  {
    key: 'a8',
    bgFrom: '#F97316',
    bgTo: '#EC4899',
    skin: '#FFD6B3',
    skinShadow: '#E8A87C',
    hair: '#FB923C',
    hairBack: [
      [3, 3], [4, 3], [11, 3], [12, 3],
      [2, 4], [3, 4], [12, 4], [13, 4],
      [2, 5], [13, 5],
      [5, 2], [6, 2], [9, 2], [10, 2],
    ],
    hairFront: [[5, 3], [6, 3], [9, 3], [10, 3]],
    face: FACE,
    faceShadow: FACE_SHADOW,
    eyeLeft: 5,
    eyeRight: 9,
    eyeY: 7,
    pupil: '#C2410C',
    blush: [[4, 9], [11, 9]],
    mouth: [[7, 10], [8, 10]],
    mouthColor: '#FF6B9D',
    extras: (
      <GridPixels
        cells={[
          [5, 9], [10, 9],
          [6, 10], [9, 10],
        ]}
        color="#FDBA74"
        opacity={0.55}
      />
    ),
  },
  {
    key: 'a9',
    bgFrom: '#7B61FF',
    bgTo: '#187CF4',
    skin: '#FFE0C2',
    skinShadow: '#DFA878',
    hair: '#C4B5FD',
    hairBack: [
      [3, 3], [4, 3], [5, 3], [6, 3], [7, 3], [8, 3], [9, 3], [10, 3], [11, 3], [12, 3],
      [3, 4], [12, 4], [3, 5], [12, 5], [4, 6], [11, 6],
    ],
    hairFront: [
      [5, 4], [6, 4], [7, 4], [8, 4], [9, 4], [10, 4],
      [6, 5], [9, 5],
    ],
    face: FACE,
    faceShadow: FACE_SHADOW,
    eyeLeft: 5,
    eyeRight: 9,
    eyeY: 7,
    pupil: '#6D28D9',
    blush: [[4, 8], [11, 8]],
    mouth: [[7, 10], [8, 10]],
    mouthColor: '#FB7185',
    extras: (
      <GridPixels cells={[[11, 8], [11, 9]]} color="#22D3EE" opacity={0.9} />
    ),
  },
];

function CharacterAvatar({ index, className }: { index: number; className?: string }) {
  const spec = SPECS[index] ?? SPECS[0]!;
  return <YuboCharacter spec={spec} className={className} />;
}

export interface AvatarMeta {
  id: number;
  name: string;
  render: (props: AvatarSvgProps) => React.ReactElement;
}

const NAMES = ['Ziki', 'Pebbles', 'Moss', 'Violet', 'Blitz', 'Ember', 'Tide', 'Citrus', 'Haze'];

export const AVATARS: AvatarMeta[] = SPECS.map((spec, i) => ({
  id: i + 1,
  name: NAMES[i] ?? `Gen${i + 1}`,
  render: (p) => <CharacterAvatar index={i} {...p} />,
}));

export function getAvatarById(id: number | null): AvatarMeta {
  return AVATARS.find((a) => a.id === id) ?? AVATARS[0]!;
}
