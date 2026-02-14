"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Code, Server, Database, Cloud, Palette } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";

interface Skill {
    id: string;
    name: string;
    // ... other props
}

// Map skills to categories and icons
const getSkillCategory = (skillName: string) => {
    const name = skillName.toLowerCase();
    if (name.includes('react') || name.includes('next') || name.includes('vue') || name.includes('angular') || name.includes('html') || name.includes('css') || name.includes('tailwind')) {
        return { category: 'Frontend', color: 'from-blue-500 to-cyan-500', icon: Palette };
    }
    if (name.includes('node') || name.includes('express') || name.includes('asp') || name.includes('c#') || name.includes('.net') || name.includes('python') || name.includes('java')) {
        return { category: 'Backend', color: 'from-purple-500 to-pink-500', icon: Server };
    }
    if (name.includes('sql') || name.includes('mongo') || name.includes('postgres') || name.includes('redis') || name.includes('prisma')) {
        return { category: 'Database', color: 'from-green-500 to-emerald-500', icon: Database };
    }
    if (name.includes('aws') || name.includes('azure') || name.includes('docker') || name.includes('kubernetes') || name.includes('git')) {
        return { category: 'DevOps', color: 'from-orange-500 to-amber-500', icon: Cloud };
    }
    return { category: 'Other', color: 'from-slate-500 to-slate-400', icon: Code };
};

export function Skills({ skills }: { skills: Skill[] }) {
    const { t } = useLanguage();

    return (
        <section id="skills" className="py-28 relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute inset-0">
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[150px]" />
                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-[150px]" />
            </div>

            {/* Angled background */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 -skew-y-2 transform origin-left" />

            <div className="container-width relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="mb-16 text-center"
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6"
                    >
                        <Sparkles className="w-4 h-4" />
                        <span>{t("skills.badge")}</span>
                    </motion.div>

                    <h2 className="text-4xl md:text-5xl font-bold mb-6">
                        {t("skills.title")} <span className="text-gradient-blue">{t("skills.titleHighlight")}</span>
                    </h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
                        {t("skills.description")}
                    </p>
                </motion.div>

                {/* Skills Grid */}
                <div className="flex flex-wrap gap-4 justify-center">
                    {skills.map((skill, index) => {
                        const { color, icon: Icon } = getSkillCategory(skill.name);

                        return (
                            <motion.div
                                key={skill.id}
                                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: index * 0.05 }}
                                whileHover={{ scale: 1.05, y: -2 }}
                                className="group relative"
                            >
                                {/* Gradient border on hover */}
                                <div className={`absolute inset-0 bg-gradient-to-r ${color} rounded-xl opacity-0 group-hover:opacity-100 blur-sm transition-opacity duration-300`} />

                                <div className="relative px-5 py-3 rounded-xl bg-card/80 backdrop-blur-sm border border-white/10 group-hover:border-transparent transition-all duration-300 flex items-center gap-3">
                                    <div className={`p-1.5 rounded-lg bg-gradient-to-r ${color} opacity-20 group-hover:opacity-100 transition-opacity`}>
                                        <Icon className="w-4 h-4 text-foreground" />
                                    </div>
                                    <span className="font-medium text-foreground/90 group-hover:text-foreground transition-colors">
                                        {skill.name}
                                    </span>
                                </div>
                            </motion.div>
                        );
                    })}
                    {skills.length === 0 && (
                        <p className="text-muted-foreground text-sm">No skills added yet.</p>
                    )}
                </div>
            </div>
        </section>
    );
}
