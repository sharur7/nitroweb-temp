/** Toggle build-type picker in questionnaire step 1 (backend still sends `customIdeaType`). */
export const SHOW_BUILD_TYPE_UI = false;

/**
 * Feature flag for extra Creator Program credits (referral / creator token rewards).
 *
 * When `false`, the pass + moonpack flows stop advertising extra token rewards and
 * instead tell creators they can still download NitroStack Studio from their email
 * and build with their default NitroStack credits.
 *
 * Toggle via env `NEXT_PUBLIC_CREATOR_EXTRA_CREDITS_ENABLED` (default: enabled).
 * Set to `false` to pause. Keep this in sync with the backend
 * `CREATOR_EXTRA_CREDITS_ENABLED` flag.
 */
export const CREATOR_EXTRA_CREDITS_ENABLED =
  process.env.NEXT_PUBLIC_CREATOR_EXTRA_CREDITS_ENABLED !== 'false';
