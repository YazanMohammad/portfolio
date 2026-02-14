"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface Skill {
    name: string;
    category?: string | null;
}

interface SkillLevel {
    skill: string;
    level: number;
}

export function TechStackViz({ skills }: { skills: Skill[] }) {
    const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

    // Group skills by category and assign proficiency levels
    const categories = skills.reduce((acc, skill) => {
        const category = skill.category || "Other";
        if (!acc[category]) acc[category] = [];
        acc[category].push(skill.name);
        return acc;
    }, {} as Record<string, string[]>);

    // For visualization, create a skill tree layout
    const categoryColors: Record<string, string> = {
        "Frontend": "from-blue-500 to-cyan-500",
        "Backend": "from-purple-500 to-pink-500",
        "Database": "from-green-500 to-emerald-500",
        "DevOps": "from-orange-500 to-amber-500",
        "General": "from-slate-500 to-slate-400",
        "Other": "from-slate-500 to-slate-400"
    };

    return (
        <div className="my-12">
            <h3 className="text-2xl font-bold text-center mb-8">
                Tech Stack <span className="text-gradient-blue">Breakdown</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {Object.entries(categories).map(([category, categorySkills], index) => (
                    <motion.div
                        key={category}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: index * 0.1 }}
                        className="relative group"
                    >
                        {/* Glow */}
                        <div className={`absolute inset-0 bg-gradient-to-r ${categoryColors[category] || categoryColors.Other} rounded-2xl opacity-0 group-hover:opacity-20 blur-xl transition-opacity`} />

                        {/* Card */}
                        <div className="relative bg-card/50 backdrop-blur-sm border border-white/10 rounded-2xl p-6 h-full group-hover:border-white/20 transition-all">
                            {/* Header */}
                            <div className="flex items-center gap-3 mb-4">
                                <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${categoryColors[category] || categoryColors.Other}`} />
                                <h4 className="font-bold text-lg">{category}</h4>
                                <span className="ml-auto text-sm text-muted-foreground">
                                    {categorySkills.length}
                                </span>
                            </div>

                            {/* Skills Tree */}
                            <div className="space-y-2">
                                {categorySkills.map((skill, skillIndex) => {
                                    const level = Math.min(90, 60 + Math.random() * 30); // Random level for demo
                                    return (
                                        <motion.div
                                            key={skill}
                                            initial={{ opacity: 0, x: -10 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: index * 0.1 + skillIndex * 0.05 }}
                                            onHoverStart={() => setHoveredSkill(skill)}
                                            onHoverEnd={() => setHoveredSkill(null)}
                                            className="relative"
                                        >
                                            <div className="flex items-center justify-between text-sm mb-1">
                                                <span className={hoveredSkill === skill ? "text-foreground" : "text-muted-foreground"}>
                                                    {skill}
                                                </span>
                                                <span className="text-xs text-muted-foreground">
                                                    {Math.round(level)}%
                                                </span>
                                            </div>
                                            {/* Progress Bar */}
                                            <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                                                <motion.div
                                                    initial={{ width: 0 }}
                                                    whileInView={{ width: `${level}%` }}
                                                    viewport={{ once: true }}
                                                    transition={{ duration: 1, delay: index * 0.1 + skillIndex * 0.05 }}
                                                    className={`h-full bg-gradient-to-r ${categoryColors[category] || categoryColors.Other}`}
                                                />
                                            </div>
                                        </motion.div>
                                    );
                                })}
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
