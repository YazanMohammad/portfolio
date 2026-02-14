"use client";

import { useState } from "react";
import { Search, Filter, FolderGit2 } from "lucide-react";
import { Repository } from "@/lib/github";
import { CustomProject } from "@prisma/client";
import { ProjectCard } from "./ProjectCard";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/components/LanguageProvider";

interface ProjectGridProps {
    githubRepos: Repository[];
    customProjects: CustomProject[];
}

export function ProjectGrid({ githubRepos, customProjects }: ProjectGridProps) {
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState<"all" | "github" | "custom">("all");
    const { t } = useLanguage();

    const filterLabels: Record<string, string> = {
        all: t("projects.all"),
        github: t("projects.github"),
        custom: t("projects.custom"),
    };

    // Combine and sort by date
    const allProjects = [
        ...customProjects.map(p => ({ ...p, _type: "custom" as const })),
        ...githubRepos.map(r => ({ ...r, _type: "github" as const })),
    ].sort((a, b) => {
        const dateA = new Date(a._type === "custom" ? (a as CustomProject).createdAt : (a as Repository).updated_at);
        const dateB = new Date(b._type === "custom" ? (b as CustomProject).createdAt : (b as Repository).updated_at);
        return dateB.getTime() - dateA.getTime();
    });

    const filteredProjects = allProjects.filter(project => {
        const matchesSearch =
            (project._type === "github" ? (project as Repository).name : (project as CustomProject).title).toLowerCase().includes(search.toLowerCase()) ||
            (project._type === "github" ? (project as Repository).description : (project as CustomProject).description)?.toLowerCase().includes(search.toLowerCase());

        const matchesFilter = filter === "all" || project._type === filter;

        return matchesSearch && matchesFilter;
    });

    return (
        <section id="projects" className="py-24 relative">
            <div className="absolute inset-0 bg-grid-pattern opacity-[0.02]" />

            <div className="container-width relative z-10">
                <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="space-y-4"
                    >
                        <h2 className="text-3xl md:text-4xl font-bold flex items-center gap-3">
                            <div className="p-2 rounded-lg bg-primary/10">
                                <FolderGit2 className="w-8 h-8 text-primary" />
                            </div>
                            {t("projects.title")}
                        </h2>
                        <p className="text-muted-foreground max-w-xl text-lg">
                            {t("projects.description")}
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="flex flex-col sm:flex-row gap-4 w-full md:w-auto"
                    >
                        <div className="relative flex-grow sm:flex-grow-0 sm:w-64">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                            <input
                                type="text"
                                placeholder={t("projects.search")}
                                className="flex h-10 w-full rounded-lg border border-border bg-card ps-9 pe-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 transition-all font-mono"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>
                        <div className="flex bg-muted p-1 rounded-lg border border-border">
                            {["all", "github", "custom"].map((filterType) => (
                                <button
                                    key={filterType}
                                    onClick={() => setFilter(filterType as any)}
                                    className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all duration-200 ${filter === filterType
                                        ? "bg-primary text-primary-foreground shadow-sm"
                                        : "text-muted-foreground hover:text-foreground hover:bg-background/50"
                                        }`}
                                >
                                    {filterLabels[filterType]}
                                </button>
                            ))}
                        </div>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr">
                    <AnimatePresence mode="popLayout">
                        {filteredProjects.length === 0 ? (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="col-span-full py-24 text-center border border-dashed border-border rounded-xl bg-muted"
                            >
                                <Filter className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                                <p className="text-muted-foreground text-lg">No projects match your criteria.</p>
                                <button
                                    onClick={() => { setSearch(""); setFilter("all"); }}
                                    className="mt-4 text-primary hover:underline text-sm"
                                >
                                    Clear filters
                                </button>
                            </motion.div>
                        ) : (
                            filteredProjects.map((project: any) => (
                                <ProjectCard
                                    key={project.id}
                                    project={project}
                                    type={project._type}
                                />
                            ))
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
}
