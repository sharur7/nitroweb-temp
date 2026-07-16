import { avatarIdForCreator } from '@/lib/creator-picture-url';
import { avatarIdToPngBlob } from '@/lib/pass-avatar-image';
import { memberApi, type MemberState } from '@/lib/hackathon-onboarding-api';

/** Stable character id for a team member when no photo is uploaded. */
export function avatarIdForMember(member: Pick<MemberState, 'id' | 'email' | 'fullName'>): number {
  return avatarIdForCreator(member.id, member.fullName?.trim() || member.email);
}

/** Upload a generated character portrait when the member skipped a photo. */
export async function ensureMemberProfilePhoto(
  token: string,
  member: MemberState,
): Promise<MemberState> {
  if (member.imageUrl) return member;
  const avatarId = avatarIdForMember(member);
  const blob = await avatarIdToPngBlob(avatarId);
  const file = new File([blob], `avatar-${avatarId}.png`, { type: 'image/png' });
  const { member: updated } = await memberApi.uploadImage(token, file);
  return updated;
}
