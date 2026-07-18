export const GITHUB_REPO = 'nitrocloudofficial/nitrostack';
export const GITHUB_REPO_URL = `https://github.com/${GITHUB_REPO}`;

export function formatStarCount(count: number): string {
  if (count >= 1_000_000) {
    const millions = count / 1_000_000;
    return `${millions >= 10 ? Math.round(millions) : millions.toFixed(1).replace(/\.0$/, '')}M`;
  }
  if (count >= 1000) {
    const thousands = count / 1000;
    return `${thousands >= 10 ? Math.round(thousands) : thousands.toFixed(1).replace(/\.0$/, '')}k`;
  }
  return count.toLocaleString();
}

async function fetchStarsFromBase(base: string): Promise<number | null> {
  try {
    const res = await fetch(`${base}/hackathon/github/stars`, {
      next: { revalidate: 300 },
    });
    if (!res.ok) return null;

    const body = (await res.json()) as { data?: { stars?: number | null } };
    return typeof body.data?.stars === 'number' ? body.data.stars : null;
  } catch {
    return null;
  }
}

async function fetchStarsFromBackend(): Promise<number | null> {
  const bases = [
    process.env.BACKEND_API_URL,
    process.env.NEXT_PUBLIC_API_URL,
    process.env.NODE_ENV === 'development' ? 'http://localhost:3001/api/v1' : null,
  ].filter((value): value is string => Boolean(value));

  for (const base of bases) {
    const stars = await fetchStarsFromBase(base);
    if (stars != null) return stars;
  }

  return null;
}

async function fetchStarsFromGitHub(): Promise<number | null> {
  try {
    const headers: Record<string, string> = {
      Accept: 'application/vnd.github+json',
      'User-Agent': 'NitroStack-Website/1.0',
    };
    const token = process.env.GITHUB_STAR_PAT;
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    const res = await fetch(`https://api.github.com/repos/${GITHUB_REPO}`, {
      headers,
      next: { revalidate: 300 },
    });

    if (!res.ok) return null;

    const data = (await res.json()) as { stargazers_count?: number };
    return typeof data.stargazers_count === 'number' ? data.stargazers_count : null;
  } catch {
    return null;
  }
}

export async function fetchGitHubRepoStars(): Promise<number | null> {
  return (await fetchStarsFromBackend()) ?? (await fetchStarsFromGitHub());
}
