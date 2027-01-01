// Public GitHub data for the home page. Answers are kept in localStorage for a
// while so visitors do not hit GitHub's rate limit, and every failure returns
// null so the page can say the data is unavailable.

async function cachedFetch<T>(key: string, url: string, maxAge: number): Promise<T | null> {
  const cacheKey = `github_${key}`;
  let cached: { data: T; savedAt: number } | null = null;

  try {
    cached = JSON.parse(localStorage.getItem(cacheKey) ?? "null");
  } catch {
    // Storage is blocked or damaged; fetch instead.
  }
  if (cached && Date.now() - cached.savedAt < maxAge) return cached.data;

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = (await response.json()) as T;
    try {
      localStorage.setItem(cacheKey, JSON.stringify({ data, savedAt: Date.now() }));
    } catch {
      // Not being able to save is fine.
    }
    return data;
  } catch {
    return cached?.data ?? null;
  }
}

const MINUTE = 60_000;

export type ContributionDay = { date: string; count: number; level: number };

export async function getContributions(username: string) {
  const data = await cachedFetch<{ contributions: ContributionDay[] }>(
    `contributions_${username}`,
    `https://github-contributions-api.jogruber.de/v4/${username}?y=last`,
    30 * MINUTE
  );
  return data?.contributions ?? null;
}

export type GithubEvent = {
  id: string;
  type: string;
  created_at: string;
  repo: { name: string };
  payload: { ref_type?: string; ref?: string | null; action?: string };
};

export const getEvents = (username: string) =>
  cachedFetch<GithubEvent[]>(
    `events_${username}`,
    `https://api.github.com/users/${username}/events/public?per_page=30`,
    5 * MINUTE
  );
