"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Terminal, Code2, Database, Sparkles, Zap, Rocket } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { AvailabilityBadge } from "@/components/AvailabilityBadge";
import { StatsCounter } from "@/components/StatsCounter";
<<<<<<< HEAD
import { getResumeUrl } from "@/actions/resume";
=======
>>>>>>> acb41f1a2fe62e56e6277d4bc54e1b361bb8efad

interface Skill {
    id: string;
    name: string;
}

interface Stats {
    yearsExperience: number;
    projectsCompleted: number;
    technologiesMastered: number;
    githubContributions: number;
}

export function Hero({ skills = [], stats }: { skills?: Skill[]; stats?: Stats }) {
    const [mounted, setMounted] = useState(false);
    const [typedText, setTypedText] = useState("");
<<<<<<< HEAD
    const [cvUrl, setCvUrl] = useState("/cv.pdf");
=======
>>>>>>> acb41f1a2fe62e56e6277d4bc54e1b361bb8efad
    const { t, locale } = useLanguage();
    const fullText = t("hero.title1");

    // Get top 4 skills names for the code snippet
    const skillNames = skills.slice(0, 4).map(s => `"${s.name}"`).join(", ");
    const displaySkills = skillNames ? `[${skillNames}]` : '["React", "Next.js", "C#", "Azure"]';

<<<<<<< HEAD
    // Fetch the dynamic CV URL from Supabase Storage
    useEffect(() => {
        getResumeUrl().then(url => {
            if (url) setCvUrl(url);
        });
    }, []);

=======
>>>>>>> acb41f1a2fe62e56e6277d4bc54e1b361bb8efad
    useEffect(() => {
        setMounted(true);
        let index = 0;
        const timer = setInterval(() => {
            if (index <= fullText.length) {
                setTypedText(fullText.slice(0, index));
                index++;
            } else {
                clearInterval(timer);
            }
        }, 100);
        return () => clearInterval(timer);
    }, [fullText]);

    if (!mounted) return null;

    return (
        <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
            {/* Premium Background Effects */}
            <div className="absolute inset-0 z-0">
                {/* Animated gradient orbs */}
                <motion.div
                    className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full opacity-30"
                    style={{
                        background: "radial-gradient(circle, rgba(59, 130, 246, 0.4) 0%, transparent 70%)",
                    }}
                    animate={{
                        scale: [1, 1.2, 1],
                        x: [0, 50, 0],
                        y: [0, -30, 0],
                    }}
                    transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.div
                    className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] rounded-full opacity-25"
                    style={{
                        background: "radial-gradient(circle, rgba(139, 92, 246, 0.4) 0%, transparent 70%)",
                    }}
                    animate={{
                        scale: [1.2, 1, 1.2],
                        x: [0, -40, 0],
                        y: [0, 40, 0],
                    }}
                    transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.div
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full opacity-10"
                    style={{
                        background: "radial-gradient(circle, rgba(6, 182, 212, 0.3) 0%, transparent 60%)",
                    }}
                    animate={{
                        scale: [1, 1.1, 1],
                        rotate: [0, 180, 360],
                    }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                />

                {/* Grid pattern */}
                <div className="absolute inset-0 bg-grid-pattern opacity-[0.02]" />

                {/* Noise texture */}
                <div className="absolute inset-0 noise-bg" />
            </div>

            {/* Floating Particles */}
            <div className="absolute inset-0 z-0 overflow-hidden">
                {[...Array(6)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute w-1 h-1 bg-primary/50 rounded-full"
                        style={{
                            left: `${20 + i * 15}%`,
                            top: `${30 + (i % 3) * 20}%`,
                        }}
                        animate={{
                            y: [0, -100, 0],
                            opacity: [0.2, 0.8, 0.2],
                        }}
                        transition={{
                            duration: 4 + i,
                            repeat: Infinity,
                            delay: i * 0.5,
                            ease: "easeInOut",
                        }}
                    />
                ))}
            </div>

            <div className="container-width relative z-10 grid lg:grid-cols-2 gap-16 items-center">
                {/* Text Content */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                    className="text-center lg:text-left space-y-8"
                >
                    {/* Status Badge */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 }}
                    >
                        <AvailabilityBadge />
                    </motion.div>

                    {/* Main Heading with Typewriter */}
                    <div className="space-y-2">
                        <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.1]">
                            <span className="text-foreground">{typedText}</span>
                            <motion.span
                                animate={{ opacity: [1, 0] }}
                                transition={{ duration: 0.5, repeat: Infinity }}
                                className="text-primary"
                            >|</motion.span>
                            <br />
                            <span className="text-gradient-blue relative inline-block mt-2">
                                {t("hero.title2")}
                                <motion.svg
                                    className="absolute w-full h-4 -bottom-2 left-0"
                                    viewBox="0 0 200 12"
                                    fill="none"
                                    initial={{ pathLength: 0, opacity: 0 }}
                                    animate={{ pathLength: 1, opacity: 1 }}
                                    transition={{ duration: 1.5, delay: 1.5 }}
                                >
                                    <motion.path
                                        d="M2 8C30 2 70 2 100 6C130 10 170 8 198 4"
                                        stroke="url(#gradient)"
                                        strokeWidth="3"
                                        strokeLinecap="round"
                                        initial={{ pathLength: 0 }}
                                        animate={{ pathLength: 1 }}
                                        transition={{ duration: 1.5, delay: 1.5 }}
                                    />
                                    <defs>
                                        <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                            <stop offset="0%" stopColor="#3b82f6" />
                                            <stop offset="50%" stopColor="#8b5cf6" />
                                            <stop offset="100%" stopColor="#06b6d4" />
                                        </linearGradient>
                                    </defs>
                                </motion.svg>
                            </span>
                        </h1>
                    </div>

                    {/* Description */}
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto lg:mx-0 leading-relaxed"
                    >
                        {t("hero.description")}{" "}
                        <span className="text-foreground font-medium">{t("hero.backend")}</span> {t("hero.and")}{" "}
                        <span className="text-foreground font-medium">{t("hero.frontend")}</span>{" "}
                        {t("hero.using")}
                    </motion.p>

                    {/* CTA Buttons */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2"
                    >
                        <Link
                            href="#projects"
                            className="group relative inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-semibold overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-primary/25"
                        >
                            <span className="absolute inset-0 bg-gradient-to-r from-secondary to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                            <span className="relative flex items-center gap-2">
                                <Rocket className="w-5 h-5" />
                                {t("hero.viewProjects")}
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </span>
                        </Link>
                        <Link
                            href="https://github.com/YazanMohammad"
                            target="_blank"
                            className="group inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white/5 border border-white/10 hover:border-primary/50 hover:bg-white/10 transition-all duration-300 font-medium"
                        >
                            {t("hero.github")}
                            <motion.span
                                animate={{ x: [0, 3, 0] }}
                                transition={{ duration: 1.5, repeat: Infinity }}
                            >
                                →
                            </motion.span>
                        </Link>
                        <Link
<<<<<<< HEAD
                            href={cvUrl}
=======
                            href="/cv.pdf"
>>>>>>> acb41f1a2fe62e56e6277d4bc54e1b361bb8efad
                            target="_blank"
                            download
                            className="group inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white/5 border border-white/10 hover:border-accent/50 hover:bg-white/10 transition-all duration-300 font-medium"
                        >
                            <Terminal className="w-4 h-4 text-accent" />
                            {t("hero.downloadCV")}
                        </Link>
                    </motion.div>

                    {/* Stats Counter */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                    >
                        <StatsCounter
                            yearsExperience={stats?.yearsExperience}
                            projectsCompleted={stats?.projectsCompleted}
                            technologiesMastered={stats?.technologiesMastered}
                            githubContributions={stats?.githubContributions}
                        />
                    </motion.div>
                </motion.div>

                {/* Visual/Code Element */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9, rotateY: -10 }}
                    animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="hidden lg:block relative perspective-1000"
                >
                    {/* Glow behind card */}
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-secondary/20 to-accent/20 rounded-2xl blur-3xl opacity-50" />

                    <div className="relative rounded-2xl overflow-hidden glass-card border border-white/10 shadow-2xl">
                        {/* Window Header */}
                        <div className="flex items-center gap-2 px-4 py-3 bg-gradient-to-r from-white/5 to-white/[0.02] border-b border-white/5">
                            <div className="flex gap-2">
                                <div className="w-3 h-3 rounded-full bg-red-500/80 hover:bg-red-400 transition-colors cursor-pointer" />
                                <div className="w-3 h-3 rounded-full bg-yellow-500/80 hover:bg-yellow-400 transition-colors cursor-pointer" />
                                <div className="w-3 h-3 rounded-full bg-green-500/80 hover:bg-green-400 transition-colors cursor-pointer" />
                            </div>
                            <div className="flex-1 flex justify-center">
                                <span className="text-xs text-muted-foreground/60 font-mono bg-white/5 px-3 py-1 rounded-md">
                                    developer.tsx
                                </span>
                            </div>
                        </div>

                        {/* Code Content */}
                        <div className="p-6 space-y-3 font-mono text-sm h-[420px] relative overflow-hidden">
                            {/* Line numbers */}
                            <div className="absolute left-4 top-6 text-muted-foreground/30 text-xs select-none">
                                {[...Array(12)].map((_, i) => (
                                    <div key={i} className="h-6">{i + 1}</div>
                                ))}
                            </div>

                            <div className="pl-8 space-y-1">
                                <motion.div
                                    className="flex gap-2"
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.5 }}
                                >
                                    <span className="text-pink-400">const</span>
                                    <span className="text-blue-400">developer</span>
                                    <span className="text-white">=</span>
                                    <span className="text-yellow-400">{"{"}</span>
                                </motion.div>

                                {[
                                    { key: "name", value: '"Yazan Mohammad"', color: "text-green-400" },
                                    { key: "role", value: '"Software Engineer"', color: "text-green-400" },
                                    { key: "skills", value: displaySkills, color: "text-yellow-400" },
                                    { key: "passionate", value: "true", color: "text-purple-400" },
                                    { key: "hardWorker", value: "true", color: "text-purple-400" },
                                    { key: "quickLearner", value: "true", color: "text-purple-400" },
                                    { key: "hobbies", value: '["Coding", "Gaming", "Coffee"]', color: "text-yellow-400" },
                                ].map((item, index) => (
                                    <motion.div
                                        key={item.key}
                                        className="pl-4"
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.6 + index * 0.1 }}
                                    >
                                        <span className="text-cyan-400">{item.key}:</span>{" "}
                                        <span className={item.color}>{item.value}</span>
                                        <span className="text-white">,</span>
                                    </motion.div>
                                ))}

                                <motion.div
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 1.3 }}
                                    className="text-yellow-400"
                                >
                                    {"}"}
                                </motion.div>

                                <motion.div
                                    className="pt-4 text-muted-foreground/50"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 1.5 }}
                                >
                                    <span className="text-slate-500">{"// Ready to build something amazing"}</span>
                                    <motion.span
                                        animate={{ opacity: [1, 0] }}
                                        transition={{ duration: 0.8, repeat: Infinity }}
                                        className="text-primary ml-1"
                                    >▋</motion.span>
                                </motion.div>
                            </div>

                            {/* Shimmer overlay */}
                            <div className="absolute inset-0 shimmer pointer-events-none" />
                        </div>
                    </div>

                    {/* Floating decorative elements */}
                    <motion.div
                        animate={{ y: [0, -15, 0], rotate: [0, 5, 0] }}
                        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute -top-8 -right-8 p-4 rounded-2xl glass border border-purple-500/30 shadow-lg shadow-purple-500/10"
                    >
                        <Database className="w-8 h-8 text-purple-400" />
                    </motion.div>

                    <motion.div
                        animate={{ y: [0, 12, 0], rotate: [0, -5, 0] }}
                        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                        className="absolute -bottom-6 -left-6 p-4 rounded-2xl glass border border-blue-500/30 shadow-lg shadow-blue-500/10"
                    >
                        <Code2 className="w-8 h-8 text-blue-400" />
                    </motion.div>

                    <motion.div
                        animate={{ y: [0, -10, 0], x: [0, 5, 0] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                        className="absolute top-1/2 -right-12 p-3 rounded-xl glass border border-accent/30 shadow-lg shadow-accent/10"
                    >
                        <Zap className="w-6 h-6 text-accent" />
                    </motion.div>
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                className="absolute bottom-8 left-1/2 -translate-x-1/2"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
            >
                <div className="w-6 h-10 rounded-full border-2 border-white/20 flex items-start justify-center p-2">
                    <motion.div
                        className="w-1.5 h-1.5 bg-primary rounded-full"
                        animate={{ y: [0, 16, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                    />
                </div>
            </motion.div>
        </section>
    );
}
