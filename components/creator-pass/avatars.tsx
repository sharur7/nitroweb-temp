import React from 'react';

/**
 * Six prebuilt, non-gendered, futuristic pixel/cyber developer avatars.
 * Rendered as scalable SVG so they stay crisp on every device.
 */

interface AvatarSvgProps {
  className?: string;
}

const BG_GRADIENTS: Array<{ from: string; to: string; key: string }> = [
  { key: 'a1', from: '#187CF4', to: '#7B61FF' },
  { key: 'a2', from: '#2AB5A5', to: '#187CF4' },
  { key: 'a3', from: '#7B61FF', to: '#EF4444' },
  { key: 'a4', from: '#F59E0B', to: '#EF4444' },
  { key: 'a5', from: '#05A3FD', to: '#2AB5A5' },
  { key: 'a6', from: '#0E0F14', to: '#7B61FF' },
];

const PIXEL = 4;

function GridPixels({
  cells,
  color,
  opacity = 1,
}: {
  cells: Array<[number, number]>;
  color: string;
  opacity?: number;
}) {
  return (
    <g opacity={opacity}>
      {cells.map(([x, y], i) => (
        <rect
          key={i}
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

function Frame({
  id,
  children,
  className,
}: {
  id: string;
  children: React.ReactNode;
  className?: string;
}) {
  const grad = BG_GRADIENTS.find((g) => g.key === id) ?? BG_GRADIENTS[0];
  const gradId = `bg-${id}`;
  const glowId = `glow-${id}`;
  return (
    <svg
      viewBox="0 0 64 64"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label={`avatar-${id}`}
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={grad.from} />
          <stop offset="100%" stopColor={grad.to} />
        </linearGradient>
        <radialGradient id={glowId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="64" height="64" rx="8" fill={`url(#${gradId})`} />
      <rect width="64" height="64" rx="8" fill={`url(#${glowId})`} />
      {/* subtle scanlines */}
      <g opacity="0.07">
        {Array.from({ length: 16 }).map((_, i) => (
          <rect key={i} x="0" y={i * 4} width="64" height="1" fill="#ffffff" />
        ))}
      </g>
      {children}
    </svg>
  );
}

const Avatar1: React.FC<AvatarSvgProps> = ({ className }) => (
  // Helmet visor
  <Frame id="a1" className={className}>
    {/* helmet body */}
    <GridPixels
      color="#0E0F14"
      cells={[
        [4, 4], [5, 4], [6, 4], [7, 4], [8, 4], [9, 4], [10, 4], [11, 4],
        [3, 5], [12, 5],
        [3, 6], [12, 6],
        [3, 7], [12, 7],
        [3, 8], [12, 8],
        [3, 9], [12, 9],
        [4, 10], [5, 10], [6, 10], [7, 10], [8, 10], [9, 10], [10, 10], [11, 10],
        [5, 11], [10, 11],
        [6, 12], [9, 12],
      ]}
    />
    {/* visor */}
    <GridPixels
      color="#05A3FD"
      cells={[
        [4, 6], [5, 6], [6, 6], [7, 6], [8, 6], [9, 6], [10, 6], [11, 6],
        [4, 7], [5, 7], [6, 7], [7, 7], [8, 7], [9, 7], [10, 7], [11, 7],
        [4, 8], [5, 8], [6, 8], [7, 8], [8, 8], [9, 8], [10, 8], [11, 8],
      ]}
    />
    {/* visor highlight */}
    <GridPixels color="#ffffff" cells={[[5, 6], [6, 6]]} opacity={0.85} />
  </Frame>
);

const Avatar2: React.FC<AvatarSvgProps> = ({ className }) => (
  // Single-eye cyclops bot
  <Frame id="a2" className={className}>
    {/* head */}
    <GridPixels
      color="#E9E9F0"
      cells={[
        [4, 5], [5, 5], [6, 5], [7, 5], [8, 5], [9, 5], [10, 5], [11, 5],
        [3, 6], [12, 6],
        [3, 7], [12, 7],
        [3, 8], [12, 8],
        [3, 9], [12, 9],
        [3, 10], [12, 10],
        [4, 11], [5, 11], [6, 11], [7, 11], [8, 11], [9, 11], [10, 11], [11, 11],
        [6, 12], [9, 12],
      ]}
    />
    {/* eye */}
    <GridPixels
      color="#0E0F14"
      cells={[
        [6, 7], [7, 7], [8, 7], [9, 7],
        [6, 8], [7, 8], [8, 8], [9, 8],
      ]}
    />
    <GridPixels color="#2AB5A5" cells={[[7, 7], [8, 7], [7, 8], [8, 8]]} />
    <GridPixels color="#ffffff" cells={[[7, 7]]} />
    {/* antenna */}
    <GridPixels color="#187CF4" cells={[[7, 3], [8, 3], [7, 4], [8, 4]]} />
  </Frame>
);

const Avatar3: React.FC<AvatarSvgProps> = ({ className }) => (
  // Hooded coder
  <Frame id="a3" className={className}>
    {/* hood */}
    <GridPixels
      color="#0E0F14"
      cells={[
        [4, 3], [5, 3], [6, 3], [7, 3], [8, 3], [9, 3], [10, 3], [11, 3],
        [3, 4], [12, 4],
        [3, 5], [12, 5],
        [3, 6], [12, 6],
        [3, 7], [12, 7],
        [3, 8], [12, 8],
        [3, 9], [12, 9],
        [3, 10], [12, 10],
        [3, 11], [12, 11],
        [3, 12], [4, 12], [11, 12], [12, 12],
      ]}
    />
    {/* face */}
    <GridPixels
      color="#7B61FF"
      cells={[
        [5, 6], [6, 6], [7, 6], [8, 6], [9, 6], [10, 6],
        [5, 7], [6, 7], [7, 7], [8, 7], [9, 7], [10, 7],
        [5, 8], [6, 8], [7, 8], [8, 8], [9, 8], [10, 8],
        [5, 9], [6, 9], [7, 9], [8, 9], [9, 9], [10, 9],
      ]}
    />
    {/* glowing eyes */}
    <GridPixels color="#ffffff" cells={[[6, 7], [9, 7]]} />
  </Frame>
);

const Avatar4: React.FC<AvatarSvgProps> = ({ className }) => (
  // Pixel skull builder
  <Frame id="a4" className={className}>
    <GridPixels
      color="#E9E9F0"
      cells={[
        [5, 4], [6, 4], [7, 4], [8, 4], [9, 4], [10, 4],
        [4, 5], [5, 5], [6, 5], [7, 5], [8, 5], [9, 5], [10, 5], [11, 5],
        [4, 6], [11, 6],
        [4, 7], [11, 7],
        [4, 8], [11, 8],
        [4, 9], [11, 9],
        [5, 10], [6, 10], [7, 10], [8, 10], [9, 10], [10, 10],
        [6, 11], [9, 11],
      ]}
    />
    {/* eye sockets */}
    <GridPixels
      color="#0E0F14"
      cells={[
        [5, 6], [6, 6], [9, 6], [10, 6],
        [5, 7], [6, 7], [9, 7], [10, 7],
      ]}
    />
    {/* glow inside eyes */}
    <GridPixels color="#F59E0B" cells={[[6, 6], [9, 6]]} />
    {/* teeth */}
    <GridPixels color="#0E0F14" cells={[[6, 9], [8, 9], [10, 9]]} />
  </Frame>
);

const Avatar5: React.FC<AvatarSvgProps> = ({ className }) => (
  // Astronaut bubble helmet
  <Frame id="a5" className={className}>
    {/* helmet */}
    <GridPixels
      color="#ffffff"
      cells={[
        [5, 3], [6, 3], [7, 3], [8, 3], [9, 3], [10, 3],
        [4, 4], [11, 4],
        [3, 5], [12, 5],
        [3, 6], [12, 6],
        [3, 7], [12, 7],
        [3, 8], [12, 8],
        [4, 9], [11, 9],
        [5, 10], [6, 10], [7, 10], [8, 10], [9, 10], [10, 10],
      ]}
      opacity={0.9}
    />
    {/* glass */}
    <GridPixels
      color="#05A3FD"
      cells={[
        [4, 5], [5, 5], [6, 5], [7, 5], [8, 5], [9, 5], [10, 5], [11, 5],
        [4, 6], [5, 6], [6, 6], [7, 6], [8, 6], [9, 6], [10, 6], [11, 6],
        [4, 7], [5, 7], [6, 7], [7, 7], [8, 7], [9, 7], [10, 7], [11, 7],
        [4, 8], [5, 8], [6, 8], [7, 8], [8, 8], [9, 8], [10, 8], [11, 8],
      ]}
      opacity={0.55}
    />
    {/* face */}
    <GridPixels
      color="#0E0F14"
      cells={[
        [6, 7], [9, 7],
        [7, 8], [8, 8],
      ]}
    />
    <GridPixels color="#ffffff" cells={[[5, 5], [6, 5]]} opacity={0.7} />
  </Frame>
);

const Avatar6: React.FC<AvatarSvgProps> = ({ className }) => (
  // Cyber ninja with band
  <Frame id="a6" className={className}>
    {/* head */}
    <GridPixels
      color="#E9E9F0"
      cells={[
        [4, 5], [5, 5], [6, 5], [7, 5], [8, 5], [9, 5], [10, 5], [11, 5],
        [3, 6], [12, 6],
        [3, 7], [12, 7],
        [3, 8], [12, 8],
        [3, 9], [12, 9],
        [3, 10], [12, 10],
        [4, 11], [5, 11], [6, 11], [7, 11], [8, 11], [9, 11], [10, 11], [11, 11],
      ]}
    />
    {/* headband */}
    <GridPixels
      color="#EF4444"
      cells={[
        [3, 6], [4, 6], [5, 6], [6, 6], [7, 6], [8, 6], [9, 6], [10, 6], [11, 6], [12, 6],
      ]}
    />
    <GridPixels color="#F59E0B" cells={[[7, 6], [8, 6]]} />
    {/* eyes - led slits */}
    <GridPixels color="#187CF4" cells={[[5, 8], [6, 8], [9, 8], [10, 8]]} />
    {/* mask */}
    <GridPixels
      color="#0E0F14"
      cells={[
        [4, 9], [5, 9], [6, 9], [7, 9], [8, 9], [9, 9], [10, 9], [11, 9],
        [4, 10], [5, 10], [6, 10], [7, 10], [8, 10], [9, 10], [10, 10], [11, 10],
      ]}
    />
  </Frame>
);

export interface AvatarMeta {
  id: number;
  name: string;
  render: (props: AvatarSvgProps) => React.ReactElement;
}

export const AVATARS: AvatarMeta[] = [
  { id: 1, name: 'Visor', render: (p) => <Avatar1 {...p} /> },
  { id: 2, name: 'Cycl', render: (p) => <Avatar2 {...p} /> },
  { id: 3, name: 'Hood', render: (p) => <Avatar3 {...p} /> },
  { id: 4, name: 'Skull', render: (p) => <Avatar4 {...p} /> },
  { id: 5, name: 'Astro', render: (p) => <Avatar5 {...p} /> },
  { id: 6, name: 'Ninja', render: (p) => <Avatar6 {...p} /> },
];

export function getAvatarById(id: number | null): AvatarMeta {
  return AVATARS.find((a) => a.id === id) ?? AVATARS[0];
}
