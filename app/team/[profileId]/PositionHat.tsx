'use client';

import { motion } from 'framer-motion';

export type RoleCategory =
  | 'ceo'
  | 'founder'
  | 'cto'
  | 'engineer'
  | 'designer'
  | 'growth'
  | 'default';

export function getRoleCategory(role?: string): { category: RoleCategory; badgeText: string; title: string } {
  if (!role) {
    return { category: 'ceo', badgeText: 'CEO', title: 'Leader' };
  }
  const r = role.toLowerCase();

  // CEO has highest precedence
  if (r.includes('ceo') || r.includes('chief executive')) {
    return { category: 'ceo', badgeText: 'CEO', title: 'Chief Executive Officer' };
  }

  // Founder / Co-Founder
  if (r.includes('founder') || r.includes('co-founder') || r.includes('cofounder')) {
    return { category: 'founder', badgeText: 'FOUNDER', title: 'Founder' };
  }

  // CTO / VP Engineering / Architect
  if (r.includes('cto') || r.includes('chief technology') || r.includes('architect')) {
    return { category: 'cto', badgeText: 'CTO', title: 'Chief Technology Officer' };
  }

  // Engineering / Developer
  if (
    r.includes('engineer') ||
    r.includes('developer') ||
    r.includes('frontend') ||
    r.includes('backend') ||
    r.includes('fullstack') ||
    r.includes('full stack') ||
    r.includes('devops') ||
    r.includes('software') ||
    r.includes('tech lead')
  ) {
    return { category: 'engineer', badgeText: '<DEV/>', title: 'Software Engineer' };
  }

  // Design / Creative
  if (
    r.includes('designer') ||
    r.includes('design') ||
    r.includes('creative') ||
    r.includes('ui') ||
    r.includes('ux') ||
    r.includes('art')
  ) {
    return { category: 'designer', badgeText: 'DESIGN', title: 'Product Designer' };
  }

  // Growth / Sales / Marketing / BizDev
  if (
    r.includes('growth') ||
    r.includes('marketing') ||
    r.includes('sales') ||
    r.includes('business dev') ||
    r.includes('partnerships') ||
    r.includes('revenue') ||
    r.includes('cro')
  ) {
    return { category: 'growth', badgeText: 'GROWTH', title: 'Growth & Business' };
  }

  return { category: 'ceo', badgeText: 'CEO', title: 'NitroStack Team' };
}

/* ------------------------------------------------------------------ */
/*  Bespoke SVG Hats with Integrated Badges (No Floating Box)        */
/* ------------------------------------------------------------------ */

/**
 * 1. CEO Imperial Monarch Crown — 3D faceted gold crown with ruby & diamond jewels
 * and bold embossed "CEO" golden plaque integrated directly on the front headband.
 */
function CeoMonarchCrown({ size = 96 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="filter drop-shadow-[0_10px_20px_rgba(245,158,11,0.45)] drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]"
    >
      <defs>
        {/* Rich Gold Gradient */}
        <linearGradient id="ceoGoldMain" x1="15" y1="18" x2="85" y2="78" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fffbeb" />
          <stop offset="20%" stopColor="#fde047" />
          <stop offset="50%" stopColor="#f59e0b" />
          <stop offset="85%" stopColor="#d97706" />
          <stop offset="100%" stopColor="#92400e" />
        </linearGradient>

        {/* Crown Rim Highlight */}
        <linearGradient id="ceoRimLight" x1="20" y1="65" x2="80" y2="75" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#78350f" />
          <stop offset="35%" stopColor="#fde047" />
          <stop offset="65%" stopColor="#ffffff" />
          <stop offset="85%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#78350f" />
        </linearGradient>

        {/* Ruby Gradient */}
        <radialGradient id="ceoRuby" cx="40%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#fca5a5" />
          <stop offset="40%" stopColor="#ef4444" />
          <stop offset="100%" stopColor="#7f1d1d" />
        </radialGradient>

        {/* Diamond Glint */}
        <radialGradient id="ceoDiamond" cx="30%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="60%" stopColor="#7dd3fc" />
          <stop offset="100%" stopColor="#0284c7" />
        </radialGradient>
      </defs>

      {/* Royal Velvet Inner Dome */}
      <path
        d="M 28 66 C 26 40 74 40 72 66 Z"
        fill="#581c87"
        stroke="#3b0764"
        strokeWidth="1"
      />

      {/* 5 Regal Crown Spikes / Peaks with faceted 3D planes */}
      <path
        d="M 18 68 L 21 34 L 35 48 L 50 18 L 65 48 L 79 34 L 82 68 Z"
        fill="url(#ceoGoldMain)"
        stroke="#78350f"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />

      {/* Center Spike 3D facet shadow */}
      <polygon points="50,18 50,68 65,48" fill="rgba(0,0,0,0.18)" />
      <polygon points="21,34 35,48 26,68" fill="rgba(0,0,0,0.12)" />
      <polygon points="79,34 65,48 74,68" fill="rgba(0,0,0,0.22)" />

      {/* Crown Tip Jewels */}
      {/* Center Giant Diamond */}
      <circle cx="50" cy="18" r="4.5" fill="url(#ceoDiamond)" stroke="#f59e0b" strokeWidth="1" />
      <polygon points="50,14.5 52,18 50,21.5 48,18" fill="#ffffff" />

      {/* Flanking Rubies & Pearls */}
      <circle cx="21" cy="33" r="3.2" fill="url(#ceoRuby)" stroke="#f59e0b" strokeWidth="0.8" />
      <circle cx="35" cy="46" r="2.8" fill="url(#ceoDiamond)" stroke="#f59e0b" strokeWidth="0.8" />
      <circle cx="65" cy="46" r="2.8" fill="url(#ceoDiamond)" stroke="#f59e0b" strokeWidth="0.8" />
      <circle cx="79" cy="33" r="3.2" fill="url(#ceoRuby)" stroke="#f59e0b" strokeWidth="0.8" />

      {/* Lower Solid Golden Headband */}
      <rect
        x="16"
        y="65"
        width="68"
        height="13"
        rx="3"
        fill="url(#ceoRimLight)"
        stroke="#451a03"
        strokeWidth="1"
      />

      {/* INTEGRATED "CEO" EMBOSSED GOLD PLAQUE (Part of the hat, blocks 0% photo) */}
      <rect
        x="33"
        y="66.5"
        width="34"
        height="10"
        rx="2"
        fill="#120c02"
        stroke="#fbbf24"
        strokeWidth="0.9"
      />
      <text
        x="50"
        y="74"
        fill="#fef08a"
        fontSize="7.5"
        fontFamily="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
        fontWeight="900"
        letterSpacing="1.8"
        textAnchor="middle"
      >
        CEO
      </text>

      {/* Little flanking gems on the band */}
      <circle cx="24" cy="71.5" r="2.2" fill="url(#ceoRuby)" stroke="#451a03" strokeWidth="0.5" />
      <circle cx="76" cy="71.5" r="2.2" fill="url(#ceoRuby)" stroke="#451a03" strokeWidth="0.5" />

      {/* Floating Sparkle Stars around crown */}
      <g transform="translate(10, 16) scale(0.65)">
        <polygon points="10,2 12,8 18,10 12,12 10,18 8,12 2,10 8,8" fill="#ffffff" />
      </g>
      <g transform="translate(76, 12) scale(0.55)">
        <polygon points="10,2 12,8 18,10 12,12 10,18 8,12 2,10 8,8" fill="#fde047" />
      </g>
    </svg>
  );
}

/**
 * 2. Founder Imperial Crown with integrated "FOUNDER" plaque
 */
function FounderCrown({ size = 96 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="filter drop-shadow-[0_10px_20px_rgba(245,158,11,0.45)] drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]"
    >
      <defs>
        <linearGradient id="founderGold" x1="15" y1="20" x2="85" y2="75" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="30%" stopColor="#fbbf24" />
          <stop offset="70%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#92400e" />
        </linearGradient>
      </defs>

      <path d="M 28 66 C 26 40 74 40 72 66 Z" fill="#7f1d1d" stroke="#450a0a" strokeWidth="1" />
      <path
        d="M 18 68 L 21 34 L 35 48 L 50 18 L 65 48 L 79 34 L 82 68 Z"
        fill="url(#founderGold)"
        stroke="#78350f"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <circle cx="50" cy="18" r="4.5" fill="#ffffff" stroke="#f59e0b" strokeWidth="1.2" />
      <circle cx="21" cy="33" r="3" fill="#38bdf8" stroke="#0284c7" strokeWidth="0.8" />
      <circle cx="79" cy="33" r="3" fill="#38bdf8" stroke="#0284c7" strokeWidth="0.8" />

      {/* Lower Headband */}
      <rect x="16" y="65" width="68" height="13" rx="3" fill="#92400e" stroke="#451a03" strokeWidth="1" />

      {/* Integrated "FOUNDER" Plate */}
      <rect x="25" y="66.5" width="50" height="10" rx="2" fill="#1c0b02" stroke="#fbbf24" strokeWidth="0.9" />
      <text
        x="50"
        y="74"
        fill="#fde047"
        fontSize="6"
        fontFamily="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
        fontWeight="900"
        letterSpacing="1.2"
        textAnchor="middle"
      >
        FOUNDER
      </text>
    </svg>
  );
}

/**
 * 3. CTO Tech Wizard Hat with integrated "CTO" badge
 */
function CtoWizardHat({ size = 96 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="filter drop-shadow-[0_10px_20px_rgba(6,182,212,0.35)] drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]"
    >
      <defs>
        <linearGradient id="wizCone2" x1="30" y1="15" x2="70" y2="70" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1e1b4b" />
          <stop offset="50%" stopColor="#312e81" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
      </defs>

      <path
        d="M 54 13 C 50 9 40 18 42 24 L 27 64 Q 50 70 73 64 L 63 28 Z"
        fill="url(#wizCone2)"
        stroke="rgba(255,255,255,0.18)"
        strokeWidth="1.2"
      />
      <polygon points="48,34 50,39 55,40 51,43 52,48 48,45 44,48 45,43 41,40 46,39" fill="#38bdf8" />

      {/* Cyber Band */}
      <path d="M 27 58 Q 50 64 73 58 L 73 65 Q 50 71 27 65 Z" fill="#0891b2" />

      {/* Integrated "CTO" Plaque */}
      <rect x="37" y="58.5" width="26" height="9" rx="2" fill="#090d16" stroke="#38bdf8" strokeWidth="0.8" />
      <text
        x="50"
        y="65"
        fill="#67e8f9"
        fontSize="6.5"
        fontFamily="monospace"
        fontWeight="bold"
        letterSpacing="1.5"
        textAnchor="middle"
      >
        CTO
      </text>

      <ellipse cx="50" cy="68" rx="36" ry="8" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.2" />
    </svg>
  );
}

/**
 * 4. Dev Snapback Cap with integrated `<DEV/>`
 */
function DevCap({ size = 96 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="filter drop-shadow-[0_10px_20px_rgba(0,0,0,0.85)]"
    >
      <defs>
        <linearGradient id="devCapBody" x1="20" y1="30" x2="80" y2="70" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#27272a" />
          <stop offset="60%" stopColor="#18181b" />
          <stop offset="100%" stopColor="#09090b" />
        </linearGradient>
      </defs>

      <path d="M 24 64 C 24 38 76 38 76 64 Z" fill="url(#devCapBody)" stroke="rgba(255,255,255,0.15)" strokeWidth="1.2" />
      <path d="M 50 39 L 50 64" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
      <circle cx="50" cy="38" r="3" fill="#3f3f46" stroke="#18181b" strokeWidth="1" />

      {/* Visor */}
      <path d="M 16 62 Q 50 76 84 62 L 88 66 Q 50 82 12 66 Z" fill="#18181b" stroke="#3f3f46" strokeWidth="1" />

      {/* Integrated "<DEV/>" patch on front of cap */}
      <rect x="35" y="47" width="30" height="11" rx="2.5" fill="#09090b" stroke="#6366f1" strokeWidth="1" />
      <text x="50" y="55.5" fontSize="7" fill="#a5b4fc" fontFamily="monospace" fontWeight="bold" letterSpacing="0.8" textAnchor="middle">
        &lt;DEV/&gt;
      </text>
    </svg>
  );
}

/**
 * 5. Designer Beret with integrated "DESIGN"
 */
function DesignerBeret({ size = 96 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="filter drop-shadow-[0_10px_20px_rgba(0,0,0,0.85)]"
    >
      <path d="M 50 35 L 50 28" stroke="#71717a" strokeWidth="2" strokeLinecap="round" />
      <path
        d="M 18 56 C 16 38 64 32 84 46 C 88 54 82 66 66 68 C 42 70 20 68 18 56 Z"
        fill="#1f1f23"
        stroke="rgba(255,255,255,0.2)"
        strokeWidth="1"
      />
      <ellipse cx="46" cy="67" rx="24" ry="4" fill="#09090b" stroke="#27272a" strokeWidth="1" />

      {/* Integrated "DESIGN" Pin on Beret */}
      <rect x="52" y="48" width="26" height="8" rx="2" fill="#e11d48" stroke="#ffffff" strokeWidth="0.8" />
      <text x="65" y="54" fontSize="5.5" fill="#ffffff" fontWeight="bold" letterSpacing="0.8" textAnchor="middle">
        DESIGN
      </text>
    </svg>
  );
}

/**
 * 6. Growth Captain's Cap with integrated "GROWTH"
 */
function GrowthCaptainHat({ size = 96 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="filter drop-shadow-[0_10px_20px_rgba(0,0,0,0.85)]"
    >
      <path d="M 24 60 C 20 40 80 40 76 60 Z" fill="#0f172a" stroke="rgba(255,255,255,0.18)" strokeWidth="1" />

      {/* Integrated "GROWTH" crest */}
      <rect x="34" y="44" width="32" height="9" rx="2" fill="#020617" stroke="#facc15" strokeWidth="1" />
      <text x="50" y="50.8" fill="#fde047" fontSize="5.8" fontWeight="bold" letterSpacing="1" textAnchor="middle">
        GROWTH
      </text>

      {/* Gold cord */}
      <path d="M 23 60 Q 50 67 77 60" stroke="#facc15" strokeWidth="3" strokeDasharray="2.5 1.5" strokeLinecap="round" />
      <path d="M 18 63 Q 50 78 82 63 L 84 68 Q 50 84 16 68 Z" fill="#020617" stroke="#334155" strokeWidth="1" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  PositionHat Component (Tilted slightly to the left, no bottom box)*/
/* ------------------------------------------------------------------ */

interface PositionHatProps {
  role?: string;
  size?: number;
  className?: string;
}

export function PositionHat({
  role,
  size = 96,
  className = '',
}: PositionHatProps) {
  const { category, badgeText, title } = getRoleCategory(role);

  const renderHatSvg = () => {
    switch (category) {
      case 'ceo':
        return <CeoMonarchCrown size={size} />;
      case 'founder':
        return <FounderCrown size={size} />;
      case 'cto':
        return <CtoWizardHat size={size} />;
      case 'engineer':
        return <DevCap size={size} />;
      case 'designer':
        return <DesignerBeret size={size} />;
      case 'growth':
        return <GrowthCaptainHat size={size} />;
      default:
        return <CeoMonarchCrown size={size} />;
    }
  };

  return (
    <div className={`relative pointer-events-none select-none ${className}`}>
      {/* Animated Hat Container — Tilted slightly to the left with style */}
      <motion.div
        initial={{ y: -24, opacity: 0, rotate: -18, scale: 0.85 }}
        animate={{ y: 0, opacity: 1, rotate: -10, scale: 1 }}
        whileHover={{ rotate: -5, y: -4, scale: 1.05 }}
        transition={{
          type: 'spring',
          stiffness: 320,
          damping: 18,
          delay: 0.2,
        }}
        className="pointer-events-auto cursor-pointer"
        title={`${badgeText} — ${role || title}`}
      >
        {renderHatSvg()}
      </motion.div>
    </div>
  );
}
