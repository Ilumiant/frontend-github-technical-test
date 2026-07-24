export interface GithubProfile {
  login: string;
  name: string | null;
  bio: string | null;
  avatarUrl: string;
  htmlUrl: string;
  company: string | null;
  blog: string | null;
  location: string | null;
  twitterUsername: string | null;
  email: string | null;
  hireable: boolean | null;
  publicRepos: number;
  publicGists: number;
  followers: number;
  following: number;
  createdAt: string;
  updatedAt: string;
}

export interface GithubRepo {
  id: number;
  name: string;
  fullName: string;
  htmlUrl: string;
  description: string | null;
  language: string | null;
  stargazersCount: number;
  forksCount: number;
  watchersCount: number;
  openIssuesCount: number;
  fork: boolean;
  archived: boolean;
  topics: string[];
  homepage: string | null;
  updatedAt: string;
  pushedAt: string;
}

/** Error thrown when the backend responds with a non-OK status. */
export class GithubApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
    this.name = "GithubApiError";
  }
}

const DEFAULT_API_URL = "http://localhost:4000";
const DEFAULT_USERNAME = "Ilumiant";

export const defaultUsername = process.env.GITHUB_USERNAME ?? DEFAULT_USERNAME;

async function fetchFromApi<T>(path: string): Promise<T> {
  const apiUrl = process.env.API_URL ?? DEFAULT_API_URL;
  const url = `${apiUrl}${path}`;

  const res = await fetch(url, { cache: "no-store" });

  if (!res.ok) {
    throw new GithubApiError(
      `Request to ${url} failed with status ${res.status}`,
      res.status,
    );
  }

  return res.json() as Promise<T>;
}

export function getGithubProfile(
  username = defaultUsername,
): Promise<GithubProfile> {
  return fetchFromApi<GithubProfile>(`/user/${encodeURIComponent(username)}`);
}

export function getGithubRepos(username: string): Promise<GithubRepo[]> {
  return fetchFromApi<GithubRepo[]>(
    `/user/${encodeURIComponent(username)}/repos`,
  );
}
