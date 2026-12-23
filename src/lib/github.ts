import { GITHUB_TOKEN, GITHUB_URL } from "astro:env/server";

export interface Repository {
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  pushed_at: string;
  fork: boolean;
  archived: boolean;
}

export const GITHUB_USER = new URL(GITHUB_URL).pathname.split("/").filter(Boolean)[0] ?? "";

// The profile README and this website are not projects to show
const HIDDEN = [GITHUB_USER.toLowerCase(), "portfolio"];

async function load(limit: number): Promise<Repository[]> {
  try {
    const response = await fetch(`https://api.github.com/users/${GITHUB_USER}/repos?sort=pushed&per_page=30`, {
      headers: {
        Accept: "application/vnd.github+json",
        ...(GITHUB_TOKEN && { Authorization: `Bearer ${GITHUB_TOKEN}` }),
      },
      signal: AbortSignal.timeout(15_000),
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const repositories = (await response.json()) as Repository[];
    return repositories
      .filter((r) => !r.fork && !r.archived && !HIDDEN.includes(r.name.toLowerCase()))
      .slice(0, limit);
  } catch (error) {
    console.warn(`[github] could not load repositories: ${error}`);
    return [];
  }
}

// One request per build, shared by the three languages
let cache: Promise<Repository[]> | undefined;
export const getRepositories = () => (cache ??= load(3));
