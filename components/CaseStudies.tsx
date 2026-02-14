"use client";

import { motion } from "framer-motion";
import { Briefcase, FileText, Award, Rocket } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface CaseStudy {
    id: string;
    title: string;
    slug: string;
    subtitle?: string | null;
    coverImage?: string | null;
    problem: string;
    solution: string;
    results: string;
    technologies: string; // JSON array
    metrics: string; // JSON object
}

export function CaseStudies({ caseStudies }: { caseStudies: CaseStudy[] }) {
    if (caseStudies.length === 0) return null;

    return (
        <section id="case-studies" className="py-28 relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute inset-0">
                <div className="absolute top-0 left-1/3 w-96 h-96 bg-secondary/10 rounded-full blur-[150px]" />
            </div>

            <div className="container-width relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6"
                    >
                        <Briefcase className="w-4 h-4" />
                        <span>Case Studies</span>
                    </motion.div>

                    <h2 className="text-4xl md:text-5xl font-bold mb-6">
                        Featured <span className="text-gradient-blue">Projects</span>
                    </h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
                        In-depth look at challenges solved and impact delivered
                    </p>
                </motion.div>

                {/* Case Studies List */}
                <div className="space-y-8">
                    {caseStudies.map((study, index) => {
                        let technologies: string[] = [];
                        let metrics: Record<string, string> = {};

                        try {
                            technologies = JSON.parse(study.technologies);
                        } catch {
                            technologies = [];
                        }

                        try {
                            metrics = JSON.parse(study.metrics);
                        } catch {
                            metrics = {};
                        }

                        return (
                            <motion.div
                                key={study.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="group relative"
                            >
                                {/* Glow effect */}
                                <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-3xl opacity-0 group-hover:opacity-100 blur-xl transition-opacity" />

                                {/* Card */}
                                <Link
                                    href={`/case-studies/${study.slug}`}
                                    className="relative block bg-card/50 backdrop-blur-sm border border-white/10 rounded-3xl overflow-hidden group-hover:border-white/20 transition-all"
                                >
                                    <div className="grid md:grid-cols-2 gap-8 p-8">
                                        {/* Left: Cover Image */}
                                        <div className="relative">
                                            {study.coverImage ? (
                                                <div className="relative h-64 md:h-full rounded-2xl overflow-hidden">
                                                    <Image
                                                        src={study.coverImage}
                                                        alt={study.title}
                                                        fill
                                                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                                                    />
                                                </div>
                                            ) : (
                                                <div className="h-64 md:h-full rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                                                    <Rocket className="w-24 h-24 text-primary/40" />
                                                </div>
                                            )}
                                        </div>

                                        {/* Right: Content */}
                                        <div className="flex flex-col justify-center">
                                            <h3 className="text-3xl font-bold mb-2 group-hover:text-primary transition-colors">
                                                {study.title}
                                            </h3>
                                            {study.subtitle && (
                                                <p className="text-muted-foreground mb-6">{study.subtitle}</p>
                                            )}

                                            {/* Problem → Solution → Results */}
                                            <div className="space-y-4 mb-6">
                                                <div>
                                                    <div className="flex items-center gap-2 mb-2">
                                                        <FileText className="w-4 h-4 text-red-400" />
                                                        <span className="text-sm font-semibold text-red-400">Problem</span>
                                                    </div>
                                                    <p className="text-sm text-muted-foreground line-clamp-2">
                                                        {study.problem}
                                                    </p>
                                                </div>

                                                <div>
                                                    <div className="flex items-center gap-2 mb-2">
                                                        <Rocket className="w-4 h-4 text-blue-400" />
                                                        <span className="text-sm font-semibold text-blue-400">Solution</span>
                                                    </div>
                                                    <p className="text-sm text-muted-foreground line-clamp-2">
                                                        {study.solution}
                                                    </p>
                                                </div>

                                                <div>
                                                    <div className="flex items-center gap-2 mb-2">
                                                        <Award className="w-4 h-4 text-green-400" />
                                                        <span className="text-sm font-semibold text-green-400">Results</span>
                                                    </div>
                                                    <p className="text-sm text-muted-foreground line-clamp-2">
                                                        {study.results}
                                                    </p>
                                                </div>
                                            </div>

                                            {/* Metrics */}
                                            {Object.keys(metrics).length > 0 && (
                                                <div className="grid grid-cols-2 gap-4 mb-6">
                                                    {Object.entries(metrics).slice(0, 4).map(([key, value]) => (
                                                        <div key={key} className="bg-white/5 rounded-lg p-3">
                                                            <div className="text-2xl font-bold text-primary">{value}</div>
                                                            <div className="text-xs text-muted-foreground">{key}</div>
                                                        </div>
                                                    ))}
                                                </div>
                                            )}

                                            {/* Technologies */}
                                            <div className="flex flex-wrap gap-2">
                                                {technologies.slice(0, 5).map((tech) => (
                                                    <span
                                                        key={tech}
                                                        className="px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full"
                                                    >
                                                        {tech}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
