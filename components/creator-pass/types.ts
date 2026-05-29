export interface Tier {
  id: 'creator' | 'premium';
  name: string;
  shortName: string;
  /** Bottom bar token allowance text */
  tokensLabel: string;
  /** Card outer/inner gradient — kept brand blue, premium is brighter / more platinum */
  gradient: string;
  /** Glow color (for ambient halos behind the card) */
  glow: string;
  /** Accent for tier badge / status dot */
  accent: string;
  /** Border tint for the tier chip */
  border: string;
}

export const CREATOR_TIER: Tier = {
  id: 'creator',
  name: 'NitroStack Creator Pass',
  shortName: 'CREATOR',
  tokensLabel: '1M tokens / mo',
  gradient:
    'linear-gradient(155deg, #0d1230 0%, #0a1635 32%, #050918 70%, #03060f 100%)',
  glow: 'rgba(24,124,244,0.55)',
  accent: '#05A3FD',
  border: 'rgba(24,124,244,0.55)',
};

export const PREMIUM_TIER: Tier = {
  id: 'premium',
  name: 'NitroStack Premium Pass',
  shortName: 'PREMIUM',
  tokensLabel: '5M tokens / mo',
  gradient:
    'linear-gradient(155deg, #1a3a7c 0%, #0e2a66 30%, #0a1d4a 60%, #061232 100%)',
  glow: 'rgba(120,180,255,0.65)',
  accent: '#9BD0FF',
  border: 'rgba(155,208,255,0.7)',
};

export const INVITE_GOAL = 5;

export function getTierForInvites(invites: number): Tier {
  return invites >= INVITE_GOAL ? PREMIUM_TIER : CREATOR_TIER;
}

export interface PassProfile {
  name: string;
  email: string;
  avatarId: number | null;
  photoDataUrl: string | null;
  uniqueId: string;
  tier: Tier;
  invites: number;
}

export type FlowStep = 'hero' | 'form' | 'generating' | 'reveal';
