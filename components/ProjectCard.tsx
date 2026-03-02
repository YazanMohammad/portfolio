<<<<<<< HEAD
import { useState } from "react";
=======
>>>>>>> acb41f1a2fe62e56e6277d4bc54e1b361bb8efad
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, GitFork, ExternalLink, Github, Sparkles, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Repository } from "@/lib/github";
import { CustomProject } from "@prisma/client";
import { motion } from "framer-motion";
import { useLanguage } from "@/components/LanguageProvider";

interface ProjectCardProps {
    project: Repository | CustomProject;
    type: "github" | "custom";
}

export function ProjectCard({ project, type }: ProjectCardProps) {
    const isGithub = type === "github";
    const { t } = useLanguage();
<<<<<<< HEAD
    const [imageError, setImageError] = useState(false);
    const [isImageLoaded, setIsImageLoaded] = useState(false);
=======
>>>>>>> acb41f1a2fe62e56e6277d4bc54e1b361bb8efad
    const repo = isGithub ? (project as Repository) : null;
    const custom = !isGithub ? (project as CustomProject) : null;

    const title = isGithub ? repo!.name : custom!.title;
    const description = isGithub ? repo!.description : custom!.description;
    const htmlUrl = isGithub ? repo!.html_url : custom!.githubUrl;
    const liveUrl = !isGithub ? custom!.liveUrl : repo!.homepage;
    const stars = isGithub ? repo!.stargazers_count : 0;
    const languages = isGithub
        ? (repo!.language ? [repo!.language] : [])
        : (custom!.technologies ? custom!.technologies.split(",").map(s => s.trim()) : []);

    const imageUrl = !isGithub ? custom!.imageUrl : null;

    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="h-full group"
        >
            <div className="relative h-full">
                {/* Gradient border effect */}
                <div className="absolute -inset-0.5 bg-gradient-to-r from-primary via-secondary to-accent rounded-2xl opacity-0 group-hover:opacity-75 blur transition-all duration-500" />

                <Card className="relative flex flex-col h-full bg-card/90 backdrop-blur-sm border-white/5 rounded-2xl overflow-hidden transition-all duration-300">
                    {/* Hover gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                    {/* Image Section */}
<<<<<<< HEAD
                    {(imageUrl && !imageError) ? (
                        <div className="relative w-full h-52 overflow-hidden bg-card/50">
=======
                    {imageUrl && (
                        <div className="relative w-full h-52 overflow-hidden">
>>>>>>> acb41f1a2fe62e56e6277d4bc54e1b361bb8efad
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src={imageUrl}
                                alt={title}
<<<<<<< HEAD
                                className={`w-full h-full object-cover transition-all duration-700 group-hover:scale-110 ${isImageLoaded ? 'opacity-100' : 'opacity-0'}`}
                                onLoad={() => setIsImageLoaded(true)}
                                onError={() => setImageError(true)}
=======
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
>>>>>>> acb41f1a2fe62e56e6277d4bc54e1b361bb8efad
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />

                            {/* Featured badge overlay */}
                            {!isGithub && (
                                <div className="absolute top-4 right-4">
                                    <Badge className="bg-gradient-to-r from-primary to-secondary text-white border-0 shadow-lg">
                                        <Sparkles className="w-3 h-3 me-1" />
                                        {t("projects.featured")}
                                    </Badge>
                                </div>
                            )}
                        </div>
<<<<<<< HEAD
                    ) : (
                        <div className="relative w-full h-52 overflow-hidden bg-gradient-to-br from-primary/20 via-card to-secondary/20 flex items-center justify-center">
                            <div className="absolute inset-0 bg-grid-pattern opacity-[0.05]" />
                            <GitFork className="w-16 h-16 text-muted-foreground/30" />
                            <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
                            {!isGithub && (
                                <div className="absolute top-4 right-4 z-10">
                                    <Badge className="bg-gradient-to-r from-primary to-secondary text-white border-0 shadow-lg">
                                        <Sparkles className="w-3 h-3 me-1" />
                                        {t("projects.featured")}
                                    </Badge>
                                </div>
                            )}
                        </div>
=======
>>>>>>> acb41f1a2fe62e56e6277d4bc54e1b361bb8efad
                    )}

                    <CardHeader className="relative z-10 space-y-3 pb-3">
                        <div className="flex justify-between items-start gap-4">
                            <CardTitle className="text-xl font-bold truncate group-hover:text-primary transition-colors duration-300">
                                {title}
                            </CardTitle>
<<<<<<< HEAD
                            {(!imageUrl || imageError) && (
=======
                            {!imageUrl && (
>>>>>>> acb41f1a2fe62e56e6277d4bc54e1b361bb8efad
                                <Badge
                                    variant={isGithub ? "secondary" : "default"}
                                    className={`shrink-0 ${isGithub ? 'bg-slate-800/50 hover:bg-slate-800 border-white/5' : 'bg-gradient-to-r from-primary/20 to-secondary/20 border-primary/20'} text-xs font-mono`}
                                >
                                    {isGithub ? t("projects.openSource") : (
                                        <>
                                            <Sparkles className="w-3 h-3 me-1" />
                                            {t("projects.featured")}
                                        </>
                                    )}
                                </Badge>
                            )}
                        </div>
                        <CardDescription className="line-clamp-3 text-muted-foreground/80 leading-relaxed min-h-[4.5rem]">
                            {description || t("projects.noDescription")}
                        </CardDescription>
                    </CardHeader>

                    <CardContent className="flex-grow relative z-10 pt-0">
                        <div className="flex flex-wrap gap-2 pt-2">
                            {languages.slice(0, 4).map((lang) => (
                                <Badge
                                    key={lang}
                                    variant="outline"
                                    className="text-xs py-1 px-3 bg-white/5 border-white/10 text-foreground/80 hover:bg-primary/10 hover:border-primary/30 transition-colors"
                                >
                                    {lang}
                                </Badge>
                            ))}
                            {languages.length > 4 && (
                                <Badge variant="outline" className="text-xs bg-slate-800/50 text-slate-400 border-transparent">
                                    +{languages.length - 4}
                                </Badge>
                            )}
                        </div>
                    </CardContent>

                    <CardFooter className="relative z-10 flex justify-between items-center pt-4 border-t border-white/5 bg-black/20 mt-auto">
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            {isGithub && stars > 0 && (
                                <div className="flex items-center gap-1.5 text-yellow-400">
                                    <Star className="w-4 h-4 fill-yellow-400/30" />
                                    <span className="font-mono font-medium">{stars}</span>
                                </div>
                            )}
                        </div>

                        <div className="flex gap-2">
                            {htmlUrl && (
                                <Link
                                    href={htmlUrl}
                                    target="_blank"
                                    className="p-2.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 text-muted-foreground hover:text-white transition-all duration-300 hover:scale-105"
                                    title="View Code"
                                >
                                    <Github className="w-4 h-4" />
                                </Link>
                            )}
                            {liveUrl && (
                                <Link
                                    href={liveUrl}
                                    target="_blank"
                                    className="p-2.5 rounded-xl bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20 hover:from-primary/20 hover:to-secondary/20 text-primary hover:text-white transition-all duration-300 hover:scale-105 flex items-center gap-1"
                                    title="View Live Demo"
                                >
                                    <span className="text-xs font-medium hidden sm:inline">{t("projects.live")}</span>
                                    <ArrowUpRight className="w-4 h-4" />
                                </Link>
                            )}
                        </div>
                    </CardFooter>
                </Card>
            </div>
        </motion.div>
    );
}
