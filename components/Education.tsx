"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";

interface Education {
    id: string;
    degree: string;
    school: string;
    description: string;
    startDate: Date;
    endDate?: Date | null;
    logoUrl?: string | null;
}

interface EducationProps {
    education: Education[];
}

export function Education({ education }: EducationProps) {
    const { locale, t } = useLanguage();

    if (!education || education.length === 0) return null;

    const formatDate = (date: Date) => {
        return new Date(date).toLocaleDateString(locale === 'ar' ? 'ar-SA' : 'en-US', {
            month: 'short',
            year: 'numeric'
        });
    };

    return (
        <section id="education" className="py-24 relative bg-slate-900/20">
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
                            <GraduationCap className="w-8 h-8 text-primary" />
                        </div>
                        {t("education.title") || "Education"}
                    </h2>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-8">
                    {education.map((edu, index) => (
                        <motion.div
                            key={edu.id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="glass-card p-6 rounded-xl border-white/5 hover:border-primary/20 transition-all flex gap-4"
                        >
                            <div className="shrink-0">
                                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                                    {edu.logoUrl ? (
                                        // eslint-disable-next-line @next/next/no-img-element
                                        <img src={edu.logoUrl} alt={edu.school} className="w-8 h-8 object-contain" />
                                    ) : (
                                        <GraduationCap className="w-6 h-6" />
                                    )}
                                </div>
                            </div>
                            <div>
                                <h3 className="font-bold text-lg text-foreground">{edu.school}</h3>
                                <div className="text-sm font-medium text-primary mb-2 max-w-lg">{edu.degree}</div>
                                <p className="text-xs text-muted-foreground mb-4">
                                    {formatDate(edu.startDate)} - {edu.endDate ? formatDate(edu.endDate) : t("education.present") || "Present"}
                                </p>
                                <p className="text-muted-foreground text-sm leading-relaxed">
                                    {edu.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
