"use client";

import { useEffect, useState } from "react";
import { type Repository } from "@/lib/github";
import { Switch } from "@/components/ui/switch";
import { Loader2, Star, Eye, EyeOff } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { toast } from "sonner";

interface RepoConfig {
    repoId: number;
    isVisible: boolean;
    isFeatured: boolean;
}

export function RepoManager({ initialRepos }: { initialRepos: Repository[] }) {
    const [configs, setConfigs] = useState<Record<number, RepoConfig>>({});
    const [loading, setLoading] = useState(true);
    const [updating, setUpdating] = useState<number | null>(null);

    useEffect(() => {
        fetch("/api/admin/github-config")
            .then((res) => res.json())
            .then((data: RepoConfig[]) => {
                const configMap = data.reduce((acc, config) => {
                    acc[config.repoId] = config;
                    return acc;
                }, {} as Record<number, RepoConfig>);
                setConfigs(configMap);
                setLoading(false);
            })
            .catch((err) => {
                console.error("Failed to fetch configs", err);
                setLoading(false);
            });
    }, []);

    const toggleVisibility = async (repoId: number, currentVisible: boolean) => {
        setUpdating(repoId);
        try {
            const newVisible = !currentVisible;
            const res = await fetch("/api/admin/github-config", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ repoId, isVisible: newVisible }),
            });

            if (!res.ok) throw new Error("Failed to update");

            const updatedConfig = await res.json();
            setConfigs((prev) => ({ ...prev, [repoId]: updatedConfig }));
        } catch (error) {
            console.error(error);
            toast.error("Failed to update visibility");
        } finally {
            setUpdating(null);
        }
    };

    const toggleFeatured = async (repoId: number, currentFeatured: boolean) => {
        setUpdating(repoId);
        try {
            const newFeatured = !currentFeatured;
            const res = await fetch("/api/admin/github-config", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ repoId, isFeatured: newFeatured }),
            });

            if (!res.ok) throw new Error("Failed to update");

            const updatedConfig = await res.json();
            setConfigs((prev) => ({ ...prev, [repoId]: updatedConfig }));
        } catch (error) {
            console.error(error);
            toast.error("Failed to update featured status");
        } finally {
            setUpdating(null);
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center p-8">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
        );
    }

    return (
        <Card className="mt-8">
            <CardHeader>
                <CardTitle>GitHub Repository Visibility</CardTitle>
                <CardDescription>Control which repositories appear on your public portfolio.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {initialRepos.map((repo) => {
                        const config = configs[repo.id];
                        const isVisible = config?.isVisible ?? true;
                        const isFeatured = config?.isFeatured ?? false;

                        return (
                            <div key={repo.id} className={`p-4 rounded-lg border flex flex-col justify-between gap-4 transition-colors ${!isVisible ? 'opacity-60 bg-muted/50' : 'bg-card'}`}>
                                <div>
                                    <div className="flex justify-between items-start mb-2">
                                        <h3 className="font-semibold truncate pr-2" title={repo.name}>{repo.name}</h3>
                                        <div className="flex items-center gap-1 text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
                                            <Star className="w-3 h-3 fill-yellow-500 text-yellow-500" />
                                            {repo.stargazers_count}
                                        </div>
                                    </div>
                                    <p className="text-sm text-muted-foreground line-clamp-2 h-10">
                                        {repo.description || "No description provided."}
                                    </p>
                                </div>

                                <div className="flex items-center justify-between pt-2 border-t mt-auto">
                                    <div className="flex items-center gap-2">
                                        {updating === repo.id ? (
                                            <Loader2 className="w-4 h-4 animate-spin" />
                                        ) : (
                                            <button
                                                onClick={() => toggleVisibility(repo.id, isVisible)}
                                                className={`text-sm flex items-center gap-1.5 px-2 py-1 rounded-md transition-colors ${isVisible ? 'text-green-500 hover:bg-green-500/10' : 'text-muted-foreground hover:bg-muted'}`}
                                            >
                                                {isVisible ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                                                {isVisible ? "Visible" : "Hidden"}
                                            </button>
                                        )}
                                    </div>

                                    <button
                                        onClick={() => toggleFeatured(repo.id, isFeatured)}
                                        disabled={updating === repo.id}
                                        className={`p-1.5 rounded-md transition-colors ${isFeatured ? 'text-yellow-500 bg-yellow-500/10' : 'text-muted-foreground hover:bg-muted'}`}
                                        title="Toggle Featured"
                                    >
                                        <Star className={`w-4 h-4 ${isFeatured ? 'fill-current' : ''}`} />
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </CardContent>
        </Card>
    );
}
