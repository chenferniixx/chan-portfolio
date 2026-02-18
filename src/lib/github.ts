import { cache } from "react";

const GITHUB_GRAPHQL = "https://api.github.com/graphql";
const USERNAME = "chenferniixx";

export type GitHubStats = {
  publicRepos: number;
  totalContributions: number;
};

const query = `
  query($login: String!) {
    user(login: $login) {
      repositories(first: 100, ownerAffiliations: OWNER, isFork: false) {
        totalCount
      }
      contributionsCollection {
        contributionCalendar {
          totalContributions
        }
      }
    }
  }
`;

export const fetchGitHubStats = cache(async (): Promise<GitHubStats | null> => {
  const token = process.env.GITHUB_TOKEN;
  const headers: HeadersInit = {
    "Content-Type": "application/json",
    ...(token && { Authorization: `Bearer ${token}` }),
  };

  try {
    const res = await fetch(GITHUB_GRAPHQL, {
      method: "POST",
      headers,
      body: JSON.stringify({ query, variables: { login: USERNAME } }),
      next: { revalidate: 3600 },
    });

    if (!res.ok) return null;

    const json = (await res.json()) as {
      data?: {
        user?: {
          repositories: { totalCount: number };
          contributionsCollection: {
            contributionCalendar: { totalContributions: number };
          };
        };
      };
      errors?: unknown[];
    };

    if (json.errors || !json.data?.user) return null;

    const { user } = json.data;
    return {
      publicRepos: user.repositories.totalCount,
      totalContributions:
        user.contributionsCollection.contributionCalendar.totalContributions,
    };
  } catch {
    return null;
  }
});
