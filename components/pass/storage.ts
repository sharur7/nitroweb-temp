import {
  DEFAULT_FORM,
  PASS_STORAGE_KEY,
  type PersistedPassState,
  type PassFlowStep,
  type QuestionStep,
  type PassFormState,
  type PassProfile,
} from './types';

export function loadPassState(): PersistedPassState | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(PASS_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as PersistedPassState;
  } catch {
    return null;
  }
}

export function savePassState(state: PersistedPassState): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(PASS_STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* quota or private mode */
  }
}

export function clearPassState(): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem(PASS_STORAGE_KEY);
  } catch {
    /* ignore */
  }
}

export function buildDefaultPersisted(): PersistedPassState {
  return {
    step: 'leaderboard',
    questionStep: 1,
    form: { ...DEFAULT_FORM },
    profile: null,
    showMoreIdeas: false,
  };
}

export function snapshot(
  step: PassFlowStep,
  questionStep: QuestionStep,
  form: PassFormState,
  profile: PassProfile | null,
  showMoreIdeas: boolean,
): PersistedPassState {
  return { step, questionStep, form, profile, showMoreIdeas };
}
