'use client';

import type { ReactNode, SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function Base({ size = 20, children, ...props }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      {...props}
    >
      {children}
    </svg>
  );
}

export function PassMenuIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M4 7h16M4 12h16M4 17h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </Base>
  );
}

export function PassCloseIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </Base>
  );
}

export function PassCameraIcon(props: IconProps) {
  return (
    <Base {...props}>
      <rect x="3" y="6" width="18" height="13" rx="2.5" stroke="currentColor" strokeWidth="1.75" />
      <circle cx="12" cy="12.5" r="3.25" stroke="currentColor" strokeWidth="1.75" />
      <path d="M8 6l1.5-2h5L16 6" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </Base>
  );
}

export function PassPenIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path
        d="M4 20h4l10-10-4-4L4 16v4z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path d="M13 7l4 4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </Base>
  );
}

export function PassArrowIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path
        d="M5 12h14M13 7l5 5-5 5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Base>
  );
}

export function PassExternalIcon(props: IconProps) {
  return (
    <Base size={14} {...props}>
      <path
        d="M10 4h10v10M20 4L9 15M14 4H4v10"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Base>
  );
}

export function PassCheckIcon({ size = 12, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" fill="none" aria-hidden {...props}>
      <path
        d="M2.5 6l2.2 2.2L9.5 3.8"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Social — minimal custom marks */
export function PassSocialX(props: IconProps) {
  return (
    <Base size={16} {...props}>
      <path d="M4 4l16 16M20 4L4 20" stroke="currentColor" strokeWidth="1.75" />
    </Base>
  );
}

export function PassSocialGithub(props: IconProps) {
  return (
    <Base size={16} {...props}>
      <path
        d="M8 20v-6.5c0-1 .5-2 2-2s2 1 2 2V20M6 9.5c0-2.5 2.7-4.5 6-4.5s6 2 6 4.5c0 5-2.5 8.5-6 10.5S6 14.5 6 9.5z"
        stroke="currentColor"
        strokeWidth="1.4"
      />
    </Base>
  );
}

export function PassSocialDiscord(props: IconProps) {
  return (
    <Base size={16} {...props}>
      <path
        d="M8 9.5c.6-.8 1.6-1.2 2.5-1.2M16 9.5c-.6-.8-1.6-1.2-2.5-1.2M6 8.5l-1.5 6c2 .8 4.2 1.2 7.5 1.2s5.5-.4 7.5-1.2L18 8.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </Base>
  );
}

export function PassSocialMail(props: IconProps) {
  return (
    <Base size={16} {...props}>
      <rect x="3" y="6" width="18" height="12" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M3 8l9 6 9-6" stroke="currentColor" strokeWidth="1.5" />
    </Base>
  );
}

export function PassSocialDocs(props: IconProps) {
  return (
    <Base size={16} {...props}>
      <path d="M8 4h8v16H8V4zM8 8h8M10 12h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </Base>
  );
}

export function PassIdeaIcon({ id, size = 22, ...props }: IconProps & { id: string }) {
  const stroke = '#05A3FD';
  const fill = 'rgba(5,163,253,0.15)';

  const shapes: Record<string, ReactNode> = {
    sales: (
      <>
        <path d="M12 3v4M8 7h8l-1 10H9L8 7z" stroke={stroke} strokeWidth="1.6" fill={fill} />
        <path d="M10 11h4" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" />
      </>
    ),
    crm: (
      <>
        <circle cx="9" cy="10" r="2.5" stroke={stroke} strokeWidth="1.5" fill={fill} />
        <circle cx="15" cy="10" r="2.5" stroke={stroke} strokeWidth="1.5" fill={fill} />
        <path d="M6 17c0-2 2.5-3 6-3s6 1 6 3" stroke={stroke} strokeWidth="1.5" />
      </>
    ),
    recruit: (
      <>
        <rect x="6" y="5" width="12" height="14" rx="2" stroke={stroke} strokeWidth="1.5" fill={fill} />
        <path d="M9 10h6M9 14h4" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" />
      </>
    ),
    notes: (
      <>
        <path d="M7 4h10v16H7V4z" stroke={stroke} strokeWidth="1.5" fill={fill} />
        <path d="M9 9h6M9 13h6M9 17h4" stroke={stroke} strokeWidth="1.3" strokeLinecap="round" />
      </>
    ),
    support: (
      <>
        <path d="M12 4a6 6 0 016 6v3a2 2 0 01-2 2h-1l-1 3-2-2H9l-1 2-2-2-1-3H5a2 2 0 01-2-2v-3a6 6 0 016-6z" stroke={stroke} strokeWidth="1.4" fill={fill} />
      </>
    ),
    research: (
      <>
        <circle cx="11" cy="11" r="5" stroke={stroke} strokeWidth="1.5" fill={fill} />
        <path d="M15 15l4 4" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" />
      </>
    ),
    marketing: (
      <>
        <path d="M5 12h3l2 5 2-10 2 7h5" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
    finance: (
      <>
        <path d="M5 18V8M10 18V5M15 18v-7M20 18V10" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" />
      </>
    ),
    personal: (
      <>
        <path d="M12 5l1.8 4.5L18 11l-4.2 1.5L12 17l-1.8-4.5L6 11l4.2-1.5L12 5z" stroke={stroke} strokeWidth="1.4" fill={fill} />
      </>
    ),
    youtube: (
      <>
        <rect x="4" y="7" width="16" height="10" rx="2" stroke={stroke} strokeWidth="1.5" fill={fill} />
        <path d="M11 10l5 3-5 3v-6z" fill={stroke} />
      </>
    ),
    docs: (
      <>
        <path d="M6 6h8l4 4v10H6V6z" stroke={stroke} strokeWidth="1.5" fill={fill} />
        <path d="M14 6v4h4" stroke={stroke} strokeWidth="1.4" />
      </>
    ),
    deploy: (
      <>
        <path d="M12 4v12M8 12l4 4 4-4" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M6 20h12" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
      </>
    ),
  };

  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
      {shapes[id] ?? shapes.deploy}
    </svg>
  );
}

export function ShipModeIcon({ id, size = 24, ...props }: IconProps & { id: string }) {
  const stroke = '#9BD0FF';
  const icons: Record<string, ReactNode> = {
    god: (
      <path
        d="M13 3L8 13h4l-1 8 7-11h-4l1-7z"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    ),
    legend: (
      <path
        d="M12 19V7M12 7l-4 4M12 7l4 4"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
    mediocre: (
      <>
        <path d="M6 15h12" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
        <path d="M8 11h8" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
        <path d="M10 7h4" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
      </>
    ),
    baby: <circle cx="12" cy="12" r="3.5" stroke={stroke} strokeWidth="1.5" />,
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
      {icons[id] ?? icons.baby}
    </svg>
  );
}
