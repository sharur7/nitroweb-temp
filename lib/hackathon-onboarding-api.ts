/**
 * NitroStack University Hackathon onboarding API client.
 * Covers team-member onboarding, judge verification, and the volunteer portal.
 * Scoped session tokens are stored in localStorage per entity.
 */

const DEFAULT_API_BASE = 'http://localhost:3001/api/v1';

export function getHackathonApiBase(): string {
  const base =
    process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, '') ?? DEFAULT_API_BASE;
  return `${base}/hackathon`;
}

interface ApiEnvelope<T> {
  success: boolean;
  message: string;
  data: T;
  timestamp: string;
}

export class HackathonApiError extends Error {
  readonly status: number;
  constructor(message: string, status: number) {
    super(message);
    this.name = 'HackathonApiError';
    this.status = status;
  }
}

async function parseJsonSafe(res: Response): Promise<unknown> {
  try {
    return await res.json();
  } catch {
    return null;
  }
}

async function request<T>(
  path: string,
  init?: RequestInit & { token?: string },
): Promise<T> {
  const { token, headers, ...rest } = init ?? {};
  const res = await fetch(`${getHackathonApiBase()}${path}`, {
    ...rest,
    headers: {
      Accept: 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(headers ?? {}),
    },
  });
  const body = (await parseJsonSafe(res)) as ApiEnvelope<T> | null;
  if (!res.ok || !body?.success) {
    throw new HackathonApiError(
      body?.message ?? `Request failed (${res.status})`,
      res.status,
    );
  }
  return body.data;
}

async function jsonRequest<T>(
  path: string,
  method: string,
  payload?: unknown,
  token?: string,
): Promise<T> {
  return request<T>(path, {
    method,
    token,
    headers: { 'Content-Type': 'application/json' },
    body: payload !== undefined ? JSON.stringify(payload) : undefined,
  });
}

async function uploadRequest<T>(
  path: string,
  file: Blob | File,
  token: string,
): Promise<T> {
  const form = new FormData();
  const filename = file instanceof File ? file.name : 'upload.jpg';
  form.set('file', file, filename);
  return request<T>(path, { method: 'POST', token, body: form });
}

type MemberUploadTarget = 'image' | 'studentId';

export type MemberUploadMethod = 'presigned' | 'server';

export interface MemberUploadResult {
  member: MemberState;
  method: MemberUploadMethod;
}

export interface MemberUploadOptions {
  /** Called when the upload path is chosen or switches to fallback. */
  onUploadMethod?: (method: MemberUploadMethod) => void;
}

/**
 * Upload a member asset straight to S3 via a presigned PUT URL, then confirm
 * with the API. This keeps large files off our own server.
 */
async function presignedUpload(
  target: MemberUploadTarget,
  file: Blob | File,
  token: string,
): Promise<MemberState> {
  const contentType = file.type || 'image/jpeg';
  const { uploadUrl, key } = await jsonRequest<{
    uploadUrl: string;
    key: string;
    fileUrl: string;
  }>('/member/upload-url', 'POST', { target, contentType }, token);

  let putRes: Response;
  try {
    putRes = await fetch(uploadUrl, {
      method: 'PUT',
      headers: { 'Content-Type': contentType },
      body: file,
    });
  } catch {
    throw new HackathonApiError('Could not reach storage to upload the file.', 0);
  }
  if (!putRes.ok) {
    throw new HackathonApiError(
      `Upload to storage failed (${putRes.status}).`,
      putRes.status,
    );
  }

  return jsonRequest<MemberState>(
    '/member/upload-confirm',
    'POST',
    { target, key },
    token,
  );
}

async function serverMemberUpload(
  target: MemberUploadTarget,
  file: Blob | File,
  token: string,
): Promise<MemberState> {
  const path = target === 'image' ? '/member/image' : '/member/student-id';
  return uploadRequest<MemberState>(path, file, token);
}

/**
 * Try presigned direct-to-S3 upload first; fall back to multipart server upload
 * when presign or the browser PUT fails (e.g. missing S3 CORS).
 */
async function uploadMemberAsset(
  target: MemberUploadTarget,
  file: Blob | File,
  token: string,
  options?: MemberUploadOptions,
): Promise<MemberUploadResult> {
  options?.onUploadMethod?.('presigned');
  try {
    const member = await presignedUpload(target, file, token);
    return { member, method: 'presigned' };
  } catch {
    options?.onUploadMethod?.('server');
    const member = await serverMemberUpload(target, file, token);
    return { member, method: 'server' };
  }
}

// ─── Types ───

export interface MemberUniversity {
  id: string;
  name: string;
  discordInviteUrl?: string;
  starRepo?: string;
  kind?: 'university' | 'community';
  participationMode?: 'team' | 'individual';
  requireStudentId?: boolean;
}

export interface MemberState {
  id: string;
  email: string;
  isLeader: boolean;
  emailVerified: boolean;
  fullName?: string | null;
  imageUrl?: string | null;
  githubUrl?: string | null;
  xUrl?: string | null;
  linkedinUrl?: string | null;
  instagramUrl?: string | null;
  discordJoined: boolean;
  xFollowed: boolean;
  githubUsername?: string | null;
  starred: boolean;
  forked?: boolean;
  starVerificationFailures?: number;
  starSkipped?: boolean;
  canSkipStar?: boolean;
  studentIdUrl?: string | null;
  status: 'invited' | 'verified' | 'in_progress' | 'submitted';
  reviewStatus: 'pending' | 'passed' | 'rejected' | 'resubmit';
  reviewReason?: string | null;
  team?: { id: string; teamName: string } | null;
  university?: MemberUniversity | null;
}

export interface GeneralInfoInput {
  fullName: string;
  githubUrl?: string;
  xUrl?: string;
  linkedinUrl?: string;
  instagramUrl?: string;
}

export interface JudgeInfo {
  id: string;
  email: string;
  name?: string | null;
  verified: boolean;
  judgeType?: 'all' | 'industry' | 'technical';
  track?: { id?: string; name?: string | null; description?: string | null } | null;
  university?: {
    id: string;
    name: string;
    hackathonClosed?: boolean;
    kind?: 'university' | 'community';
    winnerMode?: 'tracks' | 'overall';
    requirePublicSharing?: boolean;
  } | null;
  pairedJudge?: { id: string; name?: string | null; email: string } | null;
}

export interface VolunteerInfo {
  id: string;
  email: string;
  name?: string | null;
  imageUrl?: string | null;
  verified: boolean;
  university?: {
    id: string;
    name: string;
    hackathonClosed?: boolean;
    hackathonDates?: string;
  } | null;
}

export interface SocialUserInfo {
  id: string;
  email: string;
  name?: string | null;
  imageUrl?: string | null;
  verified: boolean;
  university?: {
    id: string;
    name: string;
    hackathonClosed?: boolean;
  } | null;
}

export interface SocialProjectMember {
  id: string;
  fullName?: string | null;
  email: string;
  imageUrl?: string | null;
  githubUrl?: string | null;
  xUrl?: string | null;
  linkedinUrl?: string | null;
  instagramUrl?: string | null;
  isLeader: boolean;
}

export interface SocialProject {
  id: string;
  teamId: string;
  teamName: string;
  ideaTitle: string;
  ideaDescription: string;
  trackId?: string | null;
  trackName?: string | null;
  githubUrl?: string | null;
  mcpUrl?: string | null;
  videoUrl?: string | null;
  members: SocialProjectMember[];
  submittedAt: string;
  averageScore?: number;
  judgeCount?: number;
  trackRank?: number | null;
}

export interface UniversityAdminInfo {
  id: string;
  email: string;
  name?: string | null;
  verified: boolean;
  university?: { id: string; name: string } | null;
}

export interface UniversityAdminTeam {
  id: string;
  teamName: string;
  teamLeaderName: string;
  teamLeaderEmail: string;
  participantCount: number;
  submittedCount: number;
  verifiedCount: number;
  fullyOnboarded: boolean;
  reviewStatus: 'pending' | 'passed' | 'rejected' | 'resubmit';
  createdAt: string;
  members?: { fullName: string; email: string; isLeader: boolean }[];
}

export interface UniversityAdminTeamMember {
  id: string;
  email: string;
  isLeader: boolean;
  emailVerified: boolean;
  fullName?: string | null;
  imageUrl?: string | null;
  githubUsername?: string | null;
  status: string;
  reviewStatus: 'pending' | 'passed' | 'rejected' | 'resubmit';
}

export interface UniversityAdminTeamDetail {
  id: string;
  teamName: string;
  teamLeaderName: string;
  teamLeaderEmail: string;
  reviewStatus: 'pending' | 'passed' | 'rejected' | 'resubmit';
  createdAt: string;
  members: UniversityAdminTeamMember[];
}

export type TeamReviewStatus = 'pending' | 'passed' | 'rejected' | 'resubmit';

export type TeamProvisioningStatus =
  | 'idle'
  | 'provisioning'
  | 'completed'
  | 'failed';

export interface VolunteerTeam {
  id: string;
  teamName: string;
  teamLeaderName: string;
  participantCount: number;
  submittedCount: number;
  verifiedCount: number;
  fullyOnboarded: boolean;
  reviewStatus: TeamReviewStatus;
  reviewReason?: string | null;
  provisioningStatus?: TeamProvisioningStatus;
  organizationId?: string | null;
  assignedToMe?: boolean;
  /** Team leader is on an admin-configured priority email domain. */
  isPriority?: boolean;
  /** Team onboarding link; only present once onboarding has started. */
  onboardingUrl?: string | null;
  createdAt: string;
}

export interface VolunteerTeamMember {
  id: string;
  email: string;
  isLeader: boolean;
  emailVerified: boolean;
  fullName?: string | null;
  imageUrl?: string | null;
  githubUrl?: string | null;
  xUrl?: string | null;
  linkedinUrl?: string | null;
  instagramUrl?: string | null;
  discordJoined: boolean;
  xFollowed: boolean;
  githubUsername?: string | null;
  starred: boolean;
  forked?: boolean;
  starSkipped?: boolean;
  studentIdUrl?: string | null;
  status: string;
  reviewStatus: 'pending' | 'passed' | 'rejected' | 'resubmit';
  reviewReason?: string | null;
}

export interface VolunteerTeamDetail {
  id: string;
  teamName: string;
  teamLeaderName: string;
  teamLeaderEmail: string;
  reviewStatus: TeamReviewStatus;
  reviewReason?: string | null;
  reviewedAt?: string | null;
  organizationId?: string | null;
  provisioningStatus?: TeamProvisioningStatus;
  provisioningError?: string | null;
  /** Team onboarding link; only present once onboarding has started. */
  onboardingUrl?: string | null;
  members: VolunteerTeamMember[];
}

export interface VolunteerVerification {
  id: string;
  email: string;
  fullName?: string | null;
  imageUrl?: string | null;
  isLeader: boolean;
  teamId: string;
  teamName: string;
  reviewStatus: 'passed';
  reviewedAt?: string | null;
}

export type ReviewDecision = 'pass' | 'reject' | 'resubmit';

// ─── Token storage ───

export function saveScopedToken(key: string, token: string): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem(`hackathon:${key}`, token);
  }
}
export function loadScopedToken(key: string): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem(`hackathon:${key}`);
}
export function clearScopedToken(key: string): void {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(`hackathon:${key}`);
  }
}

// ─── Member ───

export const memberApi = {
  requestOtp: (uid: string, tid: string, email: string) =>
    jsonRequest<{ sent: boolean }>(
      `/university/${uid}/team/${tid}/request-otp`,
      'POST',
      { email },
    ),
  verifyOtp: (uid: string, tid: string, email: string, otp: string) =>
    jsonRequest<{ token: string; member: MemberState }>(
      `/university/${uid}/team/${tid}/verify-otp`,
      'POST',
      { email, otp },
    ),
  me: (token: string) => request<MemberState>('/member/me', { token }),
  updateGeneral: (token: string, dto: GeneralInfoInput) =>
    jsonRequest<MemberState>('/member/general', 'PATCH', dto, token),
  uploadImage: (token: string, file: Blob | File, options?: MemberUploadOptions) =>
    uploadMemberAsset('image', file, token, options),
  uploadStudentId: (token: string, file: Blob | File, options?: MemberUploadOptions) =>
    uploadMemberAsset('studentId', file, token, options),
  markDiscordJoined: (token: string) =>
    jsonRequest<MemberState>('/member/discord-joined', 'POST', undefined, token),
  markXFollowed: (token: string, profile: string) =>
    jsonRequest<MemberState>('/member/x-followed', 'POST', { profile }, token),
  verifyStar: (token: string, githubUsername: string) =>
    jsonRequest<MemberState>(
      '/member/verify-star',
      'POST',
      { githubUsername },
      token,
    ),
  skipStar: (token: string) =>
    jsonRequest<MemberState>('/member/skip-star', 'POST', undefined, token),
  submit: (token: string) =>
    jsonRequest<MemberState>('/member/submit', 'POST', undefined, token),
};

// ─── Judge ───

export interface JudgeCriterion {
  key: string;
  label: string;
  weight: number;
  description: string;
}

export interface JudgeRatingScores {
  technicalQuality?: number;
  innovationCreativity?: number;
  realWorldImpact?: number;
  demoPresentation?: number;
  completeness?: number;
  communityVisibility?: number;
  mcpBestPractices?: number;
}

export interface JudgeClaimInfo {
  judgeId: string;
  judgeName: string;
  isMe: boolean;
  isPartner: boolean;
}

export interface JudgeProjectSummary {
  id: string;
  teamName: string;
  ideaTitle?: string | null;
  ideaDescription?: string | null;
  trackName?: string | null;
  submittedAt?: string | null;
  ratedByMe: boolean;
  myScores?: JudgeRatingScores | null;
  myWeightedTotal?: number | null;
  myComment?: string | null;
  ratedAt?: string | null;
  claimedBy?: JudgeClaimInfo | null;
}

export interface JudgeProjectsBundle {
  criteria: JudgeCriterion[];
  projects: JudgeProjectSummary[];
  hackathonClosed?: boolean;
  pairedJudge?: { id: string; name?: string | null; email: string } | null;
}

export interface JudgeProjectDetail {
  criteria: JudgeCriterion[];
  hackathonClosed?: boolean;
  pairedJudge?: { id: string; name?: string | null; email: string } | null;
  project: {
    id: string;
    teamName: string;
    teamLeaderName?: string | null;
    trackName?: string | null;
    ideaTitle?: string | null;
    ideaDescription?: string | null;
    appName?: string | null;
    mcpUrl?: string | null;
    githubUrl?: string | null;
    redditUrl?: string | null;
    videoUrl?: string | null;
    hasVideo: boolean;
    otherLinks: { label?: string | null; url: string }[];
    xPostUrl?: string | null;
    youtubeUrl?: string | null;
    linkedinUrl?: string | null;
    submittedAt?: string | null;
    aiSummary?: string | null;
    claimedBy?: JudgeClaimInfo | null;
  };
  myRating: {
    scores: JudgeRatingScores;
    weightedTotal: number;
    comment?: string | null;
    ratedAt?: string | null;
  } | null;
}

export interface RateProjectInput extends JudgeRatingScores {
  comment?: string;
}

export const judgeApi = {
  verify: (judgeId: string, token: string) =>
    jsonRequest<{ token: string; judge: JudgeInfo }>(
      `/judge/${judgeId}/verify`,
      'POST',
      { token },
    ),
  me: (token: string) => request<JudgeInfo>('/judge/me', { token }),
  projects: (token: string) =>
    request<JudgeProjectsBundle>('/judge/projects', { token }),
  project: (token: string, submissionId: string) =>
    request<JudgeProjectDetail>(`/judge/project/${submissionId}`, { token }),
  rate: (token: string, submissionId: string, input: RateProjectInput) =>
    jsonRequest<{
      submissionId: string;
      weightedTotal: number;
      scores: JudgeRatingScores;
    }>(`/judge/project/${submissionId}/rate`, 'POST', input, token),
  claim: (token: string, submissionId: string) =>
    jsonRequest<{ success: boolean; claimedBy: JudgeClaimInfo }>(
      `/judge/project/${submissionId}/claim`,
      'POST',
      {},
      token,
    ),
  unclaim: (token: string, submissionId: string) =>
    request<{ success: boolean }>(`/judge/project/${submissionId}/claim`, {
      token,
      method: 'DELETE',
    }),
  analyze: (token: string, submissionId: string) =>
    jsonRequest<{ summary: string }>(
      `/judge/project/${submissionId}/analyze`,
      'POST',
      {},
      token,
    ),
};

// ─── Volunteer ───

export const volunteerApi = {
  verify: (volunteerId: string, token: string) =>
    jsonRequest<{ token: string; volunteer: VolunteerInfo }>(
      `/volunteer/${volunteerId}/verify`,
      'POST',
      { token },
    ),
  me: (token: string) => request<VolunteerInfo>('/volunteer/me', { token }),
  updateProfile: (token: string, name: string) =>
    jsonRequest<VolunteerInfo>('/volunteer/profile', 'PATCH', { name }, token),
  uploadImage: (token: string, file: Blob | File) =>
    uploadRequest<VolunteerInfo>('/volunteer/image', file, token),
  listTeams: (token: string, search?: string) =>
    request<VolunteerTeam[]>(
      `/volunteer/teams${search ? `?search=${encodeURIComponent(search)}` : ''}`,
      { token },
    ),
  getTeam: (token: string, teamId: string) =>
    request<VolunteerTeamDetail>(`/volunteer/team/${teamId}`, { token }),
  myVerifications: (token: string) =>
    request<VolunteerVerification[]>('/volunteer/my-verifications', { token }),
  review: (
    token: string,
    memberId: string,
    decision: ReviewDecision,
    reason?: string,
  ) =>
    jsonRequest<{ id: string; reviewStatus: string; status: string }>(
      `/volunteer/member/${memberId}/review`,
      'POST',
      { decision, reason },
      token,
    ),
  reviewTeam: (
    token: string,
    teamId: string,
    decision: ReviewDecision,
    reason?: string,
    memberIds?: string[],
  ) =>
    jsonRequest<{
      id: string;
      reviewStatus: TeamReviewStatus;
      reviewReason: string | null;
      reviewedAt: string | null;
      organizationId?: string | null;
      provisioningStatus?: TeamProvisioningStatus;
      alreadyProcessed?: boolean;
    }>(
      `/volunteer/team/${teamId}/review`,
      'POST',
      { decision, reason, memberIds },
      token,
    ),
  chatMessages: (token: string, teamId: string, after?: string) =>
    request<{ messages: ChatMessage[]; teamName: string }>(
      `/chat/volunteer/team/${teamId}${
        after ? `?after=${encodeURIComponent(after)}` : ''
      }`,
      { token },
    ),
  chatSend: (token: string, teamId: string, body: string) =>
    jsonRequest<ChatMessage>(
      `/chat/volunteer/team/${teamId}`,
      'POST',
      { body },
      token,
    ),
  chatUnread: (token: string) =>
    request<Record<string, number>>('/chat/volunteer/unread', { token }),
  registerTeam: (
    token: string,
    input: {
      teamName: string;
      teamLeaderName: string;
      teamLeaderEmail: string;
      participants: string[];
    },
  ) =>
    jsonRequest<VolunteerTeamDetail>(
      '/volunteer/teams/register',
      'POST',
      input,
      token,
    ),
  resendOnboarding: (token: string, teamId: string) =>
    jsonRequest<{ sent: number }>(
      `/volunteer/team/${teamId}/resend-onboarding`,
      'POST',
      {},
      token,
    ),
  resendCredentials: (token: string, teamId: string) =>
    jsonRequest<{ sent: number }>(
      `/volunteer/team/${teamId}/resend-credentials`,
      'POST',
      {},
      token,
    ),
};

// ─── University Admin ───

export const universityAdminApi = {
  verify: (adminId: string, token: string) =>
    jsonRequest<{ token: string; admin: UniversityAdminInfo }>(
      `/university-admin/${adminId}/verify`,
      'POST',
      { token },
    ),
  me: (token: string) =>
    request<UniversityAdminInfo>('/university-admin/me', { token }),
  listTeams: (token: string, search?: string) =>
    request<UniversityAdminTeam[]>(
      `/university-admin/teams${
        search ? `?search=${encodeURIComponent(search)}` : ''
      }`,
      { token },
    ),
  getTeam: (token: string, teamId: string) =>
    request<UniversityAdminTeamDetail>(`/university-admin/team/${teamId}`, {
      token,
    }),
};

// ─── Social Portal ───

export const socialApi = {
  verify: (socialId: string, token: string) =>
    jsonRequest<{ token: string; socialUser: SocialUserInfo }>(
      `/social/${socialId}/verify`,
      'POST',
      { token },
    ),
  me: (token: string) => request<SocialUserInfo>('/social/me', { token }),
  projects: (token: string) => request<SocialProject[]>('/social/projects', { token }),
};

export interface ChatMessage {
  id: string;
  senderRole: 'volunteer' | 'member';
  senderId: string;
  senderName: string;
  body: string;
  createdAt: string;
}

export function dataUrlToBlob(dataUrl: string): Blob | null {
  const match = dataUrl.match(/^data:([^;]+);base64,(.+)$/);
  if (!match) return null;
  const mime = match[1];
  const binary = atob(match[2]);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return new Blob([bytes], { type: mime });
}
