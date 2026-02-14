import { prisma } from "@/lib/db";
import { getRepositories, type Repository } from "@/lib/github";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { PlusCircle } from "lucide-react";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";

export const revalidate = 0; // Always fresh for admin

export default async function AdminDashboard() {
    const username = process.env.GITHUB_USERNAME || "yazan-username";

    // Fetch all data in parallel
    const [customProjectsCount, repos, skills, experience, education, messages] = await Promise.all([
        prisma.customProject.count(),
        getRepositories(username),
        prisma.skill.findMany({ orderBy: { order: "asc" } }),
        prisma.experience.findMany({ orderBy: { startDate: "desc" } }),
        prisma.education.findMany({ orderBy: { startDate: "desc" } }),
        prisma.contactMessage.findMany({ orderBy: { createdAt: "desc" } }),
    ]);

    const totalStars = repos.reduce((acc: number, repo: Repository) => acc + (repo.stargazers_count || 0), 0);

    const stats = {
        customProjectsCount,
        reposLength: repos.length,
        totalStars,
    };

    const data = {
        repos,
        skills,
        experience,
        education,
        messages: messages.map(m => ({ ...m, createdAt: m.createdAt.toISOString() })),
    };

    return (
        <div className="space-y-8">
            {/* Header section */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 p-6 rounded-2xl bg-gradient-to-r from-slate-900/80 to-slate-800/50 border border-cyan-500/10 backdrop-blur-sm">
                <div className="flex items-center gap-4">
                    <div className="p-3 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-500/30">
                        <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400">
                            Admin Dashboard
                        </h1>
                        <p className="text-slate-400 mt-1 flex items-center gap-2">
                            <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                            System Online — Manage your portfolio content
                        </p>
                    </div>
                </div>
                <Button asChild className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 border border-cyan-400/30 shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:shadow-[0_0_30px_rgba(6,182,212,0.5)] transition-all">
                    <Link href="/admin/projects/new">
                        <PlusCircle className="mr-2 h-4 w-4" />
                        New Project
                    </Link>
                </Button>
            </div>

            <AdminDashboardClient stats={stats} data={data} />
        </div>
    );
}
