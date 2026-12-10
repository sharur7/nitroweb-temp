/**
 * Stable distinct_id for marketing leads from email (no NitroCloud user id yet).
 * Uses a short deterministic hash so distinct_id is not the raw email string.
 */
export function leadDistinctIdFromEmail(email: string): string {
  const normalized = email.trim().toLowerCase();
  let hash = 0;
  for (let i = 0; i < normalized.length; i += 1) {
    hash = (Math.imul(31, hash) + normalized.charCodeAt(i)) | 0;
  }
  const unsigned = hash >>> 0;
  return `web_lead_${unsigned.toString(16).padStart(8, '0')}`;
}
