/**
 * Public, SEO-facing hackathon submissions API client.
 *
 * These endpoints are unauthenticated and expose only publicly-safe fields so
 * the marketing site can render fully-indexable project showcase pages.
 */

const DEFAULT_API_BASE = 'http://localhost:3001/api/v1';

export function getSubmissionsApiBase(): string {
  const base = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, '') ?? DEFAULT_API_BASE;
  return `${base}/hackathon/submission`;
}

export interface ShowcaseUniversity {
  id: string;
  name: string;
  hackathonDates: string;
  logo: string | null;
  hackathonClosed: boolean;
}

export interface SubmissionOtherLink {
  label?: string | null;
  url: string;
}

export interface SubmissionListItem {
  id: string;
  teamName: string;
  trackName: string | null;
  ideaTitle: string | null;
  ideaDescription: string | null;
  appName: string | null;
  mcpUrl: string | null;
  githubUrl: string | null;
  redditUrl: string | null;
  otherLinks: SubmissionOtherLink[];
  submittedAt: string | null;
  videoUrl?: string | null;
}

export interface SubmissionMember {
  name: string;
  imageUrl: string | null;
  isLeader: boolean;
  githubUrl: string | null;
  xUrl: string | null;
  linkedinUrl: string | null;
  instagramUrl: string | null;
}

export interface SubmissionDetail extends SubmissionListItem {
  trackDescription: string | null;
  videoUrl: string | null;
  hasVideo: boolean;
  members: SubmissionMember[];
}

export interface UniversitySubmissions {
  university: ShowcaseUniversity | null;
  submissions: SubmissionListItem[];
}

export interface UniversitySubmissionDetail {
  university: ShowcaseUniversity | null;
  submission: SubmissionDetail | null;
}

interface ApiEnvelope<T> {
  success: boolean;
  message: string;
  data: T;
}

// Revalidate hourly: keeps pages static/fast for crawlers while staying fresh.
const FETCH_OPTIONS = { next: { revalidate: 3600 } } as const;

export async function listUniversitySubmissions(
  universityId: string,
): Promise<UniversitySubmissions> {
  try {
    const res = await fetch(
      `${getSubmissionsApiBase()}/showcase/${universityId}`,
      FETCH_OPTIONS,
    );
    if (!res.ok) return { university: null, submissions: [] };
    const body = (await res.json()) as ApiEnvelope<UniversitySubmissions>;
    if (body?.success && body.data) return body.data;
  } catch (error) {
    console.error('Error fetching university submissions:', error);
  }
  return { university: null, submissions: [] };
}

export async function getUniversitySubmission(
  universityId: string,
  submissionId: string,
): Promise<UniversitySubmissionDetail> {
  try {
    const res = await fetch(
      `${getSubmissionsApiBase()}/showcase/${universityId}/${submissionId}`,
      FETCH_OPTIONS,
    );
    if (!res.ok) return { university: null, submission: null };
    const body = (await res.json()) as ApiEnvelope<UniversitySubmissionDetail>;
    if (body?.success && body.data) return body.data;
  } catch (error) {
    console.error('Error fetching university submission:', error);
  }
  return { university: null, submission: null };
}

export interface ShowcaseUniversityListItem {
  id: string;
  name: string;
  logo?: string | null;
  date?: string | null;
}

/** Used by the sitemap to enumerate university URLs. */
export async function listAllUniversities(): Promise<ShowcaseUniversityListItem[]> {
  try {
    const base = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, '') ?? DEFAULT_API_BASE;
    const res = await fetch(`${base}/hackathon/universities`, FETCH_OPTIONS);
    if (!res.ok) return [];
    const body = (await res.json()) as ApiEnvelope<ShowcaseUniversityListItem[]>;
    if (body?.success && Array.isArray(body.data)) return body.data;
  } catch (error) {
    console.error('Error listing universities:', error);
  }
  return [];
}
