import type { IdeaCategoryId } from '@/lib/idea-categories';

export type PassFlowStep = 'leaderboard' | 'questionnaire' | 'generating' | 'success';

export type QuestionStep = 1 | 2 | 3 | 4;

export type IdeaPath = 'own' | 'explore';

export type ShipModeId = 'god' | 'legend' | 'mediocre' | 'baby';

export interface ShipMode {
  id: ShipModeId;
  time: string;
  mode: string;
  popularity: string;
  popularityNum: number;
}

export interface BuildIdea {
  id: string;
  title: string;
  desc: string;
  icon: string;
  domain: string;
  type: 'app' | 'server';
  category: IdeaCategoryId;
  categoryLabel: string;
}

export interface LeaderboardEntry {
  rank: number;
  name: string;
  /** @deprecated Prefer avatarId + imageUrl — kept for testimonial fallback data */
  avatar?: string;
  creatorId: string;
  avatarId: number;
  /** API pictureUrl — character avatar shown on load error */
  imageUrl: string | null;
  /** @deprecated Use ideaLabel */
  building?: string;
  fullName: string;
  buildId?: string | null;
  ideaLabel: string;
  ideaShort: string;
  ideaDetail: string;
  ideaCategory: IdeaCategoryId;
}

export interface PassStats {
  builders: number;
  apps: number;
  deployments: number;
}

export interface PassFormState {
  ideaPath: IdeaPath | null;
  buildIdeaId: string | null;
  shipModeId: ShipModeId | null;
  name: string;
  email: string;
  /** User-uploaded photo (data URL), optional */
  customPhotoUrl: string | null;
}

export interface PassProfile extends PassFormState {
  buildIdeaId: string;
  shipModeId: ShipModeId;
  /** Backend creator document id */
  id: string;
  /** Referral code shared with other creators */
  referralId: string;
  /** Display id on the pass card (alias of referralId) */
  creatorId: string;
  avatarId: number;
  rank: string;
  status: string;
  appsBuilt: string;
  referralInvites: number;
  pendingTokenCredits: number;
  creditsGranted: boolean;
  pictureUrl?: string | null;
  avatarPreviewUrl?: string | null;
}

export const PASS_STORAGE_KEY = 'nitro-pass-flow-v3';

export interface PersistedPassState {
  step: PassFlowStep;
  questionStep: QuestionStep;
  form: PassFormState;
  profile: PassProfile | null;
  showMoreIdeas: boolean;
}

export const DEFAULT_FORM: PassFormState = {
  ideaPath: null,
  buildIdeaId: null,
  shipModeId: null,
  name: '',
  email: '',
  customPhotoUrl: null,
};
