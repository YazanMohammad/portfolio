"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";

interface Experience {
    id: string;
    position: string;
    company: string;
    description: string;
    startDate: Date;
    endDate?: Date | null;
    current: boolean;
    logoUrl?: string | null;
}

interface ExperienceProps {
    experience: Experience[];
}

export function Experience({ experience }: ExperienceProps) {
    const { t } = useLanguage();

    if (!experience || experience.length === 0) return null;

    return (
        <section id="experience" className="py-24 relative">
            <div className="container-width relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="mb-12"
                >
                    <h2 className="text-3xl md:text-4xl font-bold flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-primary/10">
                            <Briefcase className="w-8 h-8 text-primary" />
                        </div>
                        {t("experience.title")}
                    </h2>
                </motion.div>

                <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-300 before:to-transparent">
                    {experience.map((exp, index) => (
                        <motion.div
                            key={exp.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
                        >
                            {/* Icon */}
                            <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white/10 bg-slate-900 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                                {exp.logoUrl ? (
                                    // eslint-disable-next-line @next/next/no-img-element
                                    <img src={exp.logoUrl} alt={exp.company} className="w-6 h-6 object-contain rounded-full" />
                                ) : (
                                    <Briefcase className="w-5 h-5 text-primary" />
                                )}
                            </div>

                            {/* Card */}
                            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass-card p-6 rounded-xl border-white/5 hover:border-primary/20 transition-all">
                                <div className="flex justify-between items-start mb-1">
                                    <h3 className="font-bold text-lg text-foreground">{exp.position}</h3>
                                    <span className="text-xs font-mono text-primary/80 bg-primary/10 px-2 py-1 rounded whitespace-nowrap">
                                        {new Date(exp.startDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })} - {exp.current ? t("experience.present") : exp.endDate ? new Date(exp.endDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : ""}
                                    </span>
                                </div>
                                <div className="text-sm font-medium text-muted-foreground mb-4">{exp.company}</div>
                                <p className="text-muted-foreground text-sm leading-relaxed">
                                    {exp.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
