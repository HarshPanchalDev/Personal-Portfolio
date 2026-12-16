import "server-only";
import { PROFILE } from "@/lib/constants";

export interface GitHubRepo {
  name: string;
  description: string | null;
  url: string;
  homepage: string | null;
  language: string | null;
  stars: number;
  updatedAt: string;
}

export interface GitHubSnapshot {
  profile: {
    login: string;
    name: string | null;
    avatarUrl: string;
    url: string;
    publicRepos: number;
    followers: number;
  };
  /** Repositories highlighted in the section (curated names, live data). */
  repos: GitHubRepo[];
  /** Primary languages across non-fork public repos: [language, repoCount]. */
  languages: [string, number][];
  /** Contribution calendar; only available when GITHUB_TOKEN is configured. */
  contributions: { total: number; weeks: { date: string; count: number; level: number }[][] } | null;
}

/** Real repositories worth surfacing that are not in the featured project grid. */
export const HIGHLIGHTED_REPOS = [
  "The-wild-oasis-Hotel-management",
  "Youtube-clone",
  "Backend-ShoppyGlobe-E-commerce",
  "Library-React-Application",
  "Frontend-Machine-Coding",
  "RESTful-API-using-Node.js-and-Express",
];

const API = "https://api.github.com";
const REVALIDATE_SECONDS = 60 * 60 * 6; // refresh at most every 6 hours

function headers(): HeadersInit {
  const h: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "portfolio-site",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  if (process.env.GITHUB_TOKEN) h.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  return h;
}

async function getJSON<T>(url: string): Promise<T> {
  const res = await fetch(url, {
    headers: headers(),
    next: { revalidate: REVALIDATE_SECONDS, tags: ["github"] },
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`GitHub ${res.status} for ${url}`);
  return res.json() as Promise<T>;
}

type ApiUser = { login: string; name: string | null; avatar_url: string; html_url: string; public_repos: number; followers: number };
type ApiRepo = {
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  pushed_at: string;
  fork: boolean;
};

const LEVELS: Record<string, number> = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
};

async function getContributions(login: string): Promise<GitHubSnapshot["contributions"]> {
  if (!process.env.GITHUB_TOKEN) return null;
  try {
    const res = await fetch(`${API}/graphql`, {
      method: "POST",
      headers: { ...headers(), "Content-Type": "application/json" },
      body: JSON.stringify({
        query: `query($login:String!){user(login:$login){contributionsCollection{contributionCalendar{totalContributions weeks{contributionDays{date contributionCount contributionLevel}}}}}}`,
        variables: { login },
      }),
      next: { revalidate: REVALIDATE_SECONDS, tags: ["github"] },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return null;
    const json = await res.json();
    const cal = json?.data?.user?.contributionsCollection?.contributionCalendar;
    if (!cal) return null;
    return {
      total: cal.totalContributions as number,
      weeks: (cal.weeks as { contributionDays: { date: string; contributionCount: number; contributionLevel: string }[] }[]).map((w) =>
        w.contributionDays.map((d) => ({ date: d.date, count: d.contributionCount, level: LEVELS[d.contributionLevel] ?? 0 })),
      ),
    };
  } catch {
    return null;
  }
}

/** Returns live GitHub data, or null when the API is unreachable (UI shows a fallback). */
export async function getGitHubSnapshot(): Promise<GitHubSnapshot | null> {
  const login = PROFILE.githubUsername;
  try {
    const [user, repos, contributions] = await Promise.all([
      getJSON<ApiUser>(`${API}/users/${login}`),
      getJSON<ApiRepo[]>(`${API}/users/${login}/repos?per_page=100&sort=pushed`),
      getContributions(login),
    ]);

    const own = repos.filter((r) => !r.fork);
    const langCount = new Map<string, number>();
    for (const r of own) if (r.language) langCount.set(r.language, (langCount.get(r.language) ?? 0) + 1);

    const byName = new Map(own.map((r) => [r.name, r]));
    const highlighted = HIGHLIGHTED_REPOS.map((n) => byName.get(n)).filter((r): r is ApiRepo => Boolean(r));

    return {
      profile: {
        login: user.login,
        name: user.name,
        avatarUrl: user.avatar_url,
        url: user.html_url,
        publicRepos: user.public_repos,
        followers: user.followers,
      },
      repos: highlighted.map((r) => ({
        name: r.name,
        description: r.description,
        url: r.html_url,
        homepage: r.homepage || null,
        language: r.language,
        stars: r.stargazers_count,
        updatedAt: r.pushed_at,
      })),
      languages: [...langCount.entries()].sort((a, b) => b[1] - a[1]).slice(0, 6),
      contributions,
    };
  } catch (err) {
    console.warn("[github] falling back to static content:", (err as Error).message);
    return null;
  }
}
