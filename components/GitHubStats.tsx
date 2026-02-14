"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { GitBranch, Star, GitFork, Users, TrendingUp } from "lucide-react";

interface GitHubStats {
    totalStars: number;
    totalForks: number;
    followers: number;
    publicRepos: number;
    contributions?: number;
}

export function GitHubStats({ username = "yazanmohammad" }: { username?: string }) {
    const [stats, setStats] = useState<GitHubStats | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchStats() {
            try {
                const userResponse = await fetch(`https://api.github.com/users/${username}`);
                const userData = await userResponse.json();

                const reposResponse = await fetch(`https://api.github.com/users/${username}/repos?per_page=100`);
                const reposData = await reposResponse.json();

                const totalStars = reposData.reduce((acc: number, repo: any) => acc + repo.stargazers_count, 0);
                const totalForks = reposData.reduce((acc: number, repo: any) => acc + repo.forks_count, 0);

                setStats({
                    totalStars,
                    totalForks,
                    followers: userData.followers,
                    publicRepos: userData.public_repos,
                });
            } catch (error) {
                console.error("Failed to fetch GitHub stats:", error);
            } finally {
                setLoading(false);
            }
        }

        fetchStats();
    }, [username]);

    if (loading) {
        return (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {Array.from({ length: 4 }).map((_, i) => (
                    <div key={i} className="bg-card/30 backdrop-blur-sm rounded-xl h-24 animate-pulse" />
                ))}
            </div>
        );
    }

    if (!stats) return null;

    const statItems = [
        { icon: Star, label: "Total Stars", value: stats.totalStars, color: "from-yellow-500 to-orange-500" },
        { icon: GitFork, label: "Total Forks", value: stats.totalForks, color: "from-blue-500 to-cyan-500" },
        { icon: Users, label: "Followers", value: stats.followers, color: "from-purple-500 to-pink-500" },
        { icon: GitBranch, label: "Repositories", value: stats.publicRepos, color: "from-green-500 to-emerald-500" },
    ];

    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 my-8">
            {statItems.map((stat, index) => {
                const Icon = stat.icon;
                return (
                    <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                        whileHover={{ scale: 1.05, y: -2 }}
                        className="relative group"
                    >
                        {/* Glow */}
                        <div className={`absolute inset-0 bg-gradient-to-r ${stat.color} rounded-xl opacity-0 group-hover:opacity-20 blur-xl transition-opacity`} />

                        {/* Card */}
                        <div className="relative bg-card/50 backdrop-blur-sm border border-white/10 rounded-xl p-4 text-center group-hover:border-white/20 transition-all">
                            <div className={`inline-flex p-2 rounded-lg bg-gradient-to-r ${stat.color} mb-2`}>
                                <Icon className="w-4 h-4 text-white" />
                            </div>
                            <div className="text-2xl font-bold mb-1">{stat.value}</div>
                            <div className="text-xs text-muted-foreground">{stat.label}</div>
                        </div>
                    </motion.div>
                );
            })}
        </div>
    );
}
