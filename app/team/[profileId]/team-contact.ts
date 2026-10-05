import type { TeamProfile } from '@/lib/team-profiles-api';

export const TEAM_MEETING_URL =
  'https://calendly.com/accounts-nitrostack/30min?month=2026-10';

export function teamMailto(profile: Pick<TeamProfile, 'email' | 'name'>, subject: string): string {
  const address = profile.email?.trim() || 'contact@nitrostack.ai';
  const firstName = profile.name.split(' ')[0] || 'there';
  const body = `Hi ${firstName},\n\n`;
  return `mailto:${address}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
