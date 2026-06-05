export type PassFlowStep = 'leaderboard' | 'questionnaire' | 'generating' | 'success';

export type QuestionStep = 1 | 2 | 3 | 4;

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
}

export interface LeaderboardEntry {
  rank: number;
  name: string;
  avatar: string;
  /** What they're building */
  building: string;
}

export interface PassStats {
  builders: number;
  apps: number;
  deployments: number;
}

export interface PassFormState {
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
  creatorId: string;
  avatarId: number;
  rank: string;
  status: string;
  appsBuilt: string;
  referralInvites: number;
}

export const PASS_STORAGE_KEY = 'nitro-pass-flow-v2';

export interface PersistedPassState {
  step: PassFlowStep;
  questionStep: QuestionStep;
  form: PassFormState;
  profile: PassProfile | null;
  showMoreIdeas: boolean;
}

export const DEFAULT_FORM: PassFormState = {
  buildIdeaId: null,
  shipModeId: null,
  name: '',
  email: '',
  customPhotoUrl: null,
};
