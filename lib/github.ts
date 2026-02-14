import { Octokit } from "@octokit/rest";
import { unstable_cache } from "next/cache";

const octokit = new Octokit({
    auth: process.env.GITHUB_TOKEN,
});

export interface Repository {
    id: number;
    name: string;
    description: string | null;
    html_url: string;
    stargazers_count: number;
    forks_count: number;
    language: string | null;
    topics: string[];
    updated_at: string;
    homepage: string | null;
    open_issues_count: number;
}

// Cache key for repos
const REPO_CACHE_TAG = "github-repos";

export const getRepositories = unstable_cache(
    async (username: string): Promise<Repository[]> => {
        try {
            if (!username) return [];

            console.log(`Fetching repos for ${username}`);
            const { data } = await octokit.rest.repos.listForUser({
                username,
                sort: "updated",
                per_page: 100, // Fetch up to 100
                type: "owner", // Only repos owned by user
            });

            // Filter and map
            return data
                .filter((repo) => !repo.fork && !repo.archived) // Exclude forks and archived
                .map((repo) => ({
                    id: repo.id,
                    name: repo.name,
                    description: repo.description,
                    html_url: repo.html_url,
                    stargazers_count: repo.stargazers_count ?? 0,
                    forks_count: repo.forks_count ?? 0,
                    language: repo.language ?? null,
                    topics: repo.topics ?? [],
                    updated_at: repo.updated_at ?? new Date().toISOString(),
                    homepage: repo.homepage ?? null,
                    open_issues_count: repo.open_issues_count ?? 0,
                }));
        } catch (error) {
            console.error("Error fetching GitHub repos:", error);
            return [];
        }
    },
    [REPO_CACHE_TAG], // Key parts
    {
        revalidate: 3600, // 1 hour
        tags: [REPO_CACHE_TAG],
    }
);
