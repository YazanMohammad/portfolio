import { ProjectGrid } from "@/components/ProjectGrid";
import { prisma } from "@/lib/db";
import { getRepositories } from "@/lib/github";

export const revalidate = 0;

export default async function ProjectsPage() {
    const username = process.env.GITHUB_USERNAME || "yazan-username";
    const [repos, customProjects] = await Promise.all([
        getRepositories(username),
        prisma.customProject.findMany({ orderBy: { createdAt: "desc" } }),
    ]);

    return (
        <main className="container mx-auto px-4 py-8">
            <div className="mb-8">
                <h1 className="text-4xl font-bold mb-4">All Projects</h1>
                <p className="text-muted-foreground max-w-2xl">
                    A collection of my open source contributions, personal experiments, and client work.
                </p>
            </div>

            <ProjectGrid githubRepos={repos} customProjects={customProjects} />
        </main>
    );
}
