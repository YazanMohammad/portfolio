"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { BarChart3, Save } from "lucide-react";
import { toast } from "sonner";

interface StatsFormProps {
    initialStats: {
        yearsExperience: number;
        projectsCompleted: number;
        technologiesMastered: number;
        githubContributions: number;
    };
}

export function StatsForm({ initialStats }: StatsFormProps) {
    const [stats, setStats] = useState(initialStats);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const response = await fetch("/api/admin/stats", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(stats),
            });

            if (response.ok) {
                toast.success("Stats updated successfully!");
            } else {
                toast.error("Failed to update stats");
            }
        } catch (error) {
            toast.error("An error occurred");
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <Label htmlFor="yearsExperience" className="text-slate-300">Years of Experience</Label>
                    <Input
                        id="yearsExperience"
                        type="number"
                        value={stats.yearsExperience}
                        onChange={(e) => setStats({ ...stats, yearsExperience: parseInt(e.target.value) })}
                        className="bg-slate-800 border-cyan-500/20 text-slate-200"
                    />
                </div>

                <div className="space-y-2">
                    <Label htmlFor="projectsCompleted" className="text-slate-300">Projects Completed</Label>
                    <Input
                        id="projectsCompleted"
                        type="number"
                        value={stats.projectsCompleted}
                        onChange={(e) => setStats({ ...stats, projectsCompleted: parseInt(e.target.value) })}
                        className="bg-slate-800 border-cyan-500/20 text-slate-200"
                    />
                </div>

                <div className="space-y-2">
                    <Label htmlFor="technologiesMastered" className="text-slate-300">Technologies Mastered</Label>
                    <Input
                        id="technologiesMastered"
                        type="number"
                        value={stats.technologiesMastered}
                        onChange={(e) => setStats({ ...stats, technologiesMastered: parseInt(e.target.value) })}
                        className="bg-slate-800 border-cyan-500/20 text-slate-200"
                    />
                </div>

                <div className="space-y-2">
                    <Label htmlFor="githubContributions" className="text-slate-300">GitHub Contributions</Label>
                    <Input
                        id="githubContributions"
                        type="number"
                        value={stats.githubContributions}
                        onChange={(e) => setStats({ ...stats, githubContributions: parseInt(e.target.value) })}
                        className="bg-slate-800 border-cyan-500/20 text-slate-200"
                    />
                </div>
            </div>

            <Button
                type="submit"
                disabled={loading}
                className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500"
            >
                <Save className="mr-2 h-4 w-4" />
                {loading ? "Saving..." : "Save Stats"}
            </Button>
        </form>
    );
}
