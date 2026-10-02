const DEFAULT_API_BASE = 'http://localhost:3001/api/v1';

export interface TeamProfile {
  profileId: string;
  name: string;
  role: string;
  bio: string;
  avatarUrl: string;
  email: string;
  phone: string;
  website: string;
  socials: Record<string, string>;
}

interface ApiEnvelope<T> {
  success: boolean;
  data: T | null;
}

function getApiBase(): string {
  return process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, '') ?? DEFAULT_API_BASE;
}

export async function fetchTeamProfile(profileId: string): Promise<TeamProfile | null> {
  try {
    const res = await fetch(
      `${getApiBase()}/public/team/${encodeURIComponent(profileId)}`,
      { cache: 'no-store' },
    );
    if (!res.ok) return null;
    const body = (await res.json()) as ApiEnvelope<TeamProfile>;
    if (!body?.data?.name) return null;
    return body.data;
  } catch {
    return null;
  }
}
