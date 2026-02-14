"use client";

import { motion } from "framer-motion";
import { GraduationCap, Briefcase, Award, Calendar } from "lucide-react";
import Image from "next/image";

interface Experience {
    id: string;
    position: string;
    company: string;
    logoUrl?: string | null;
    startDate: Date;
    endDate?: Date | null;
    description: string;
    current: boolean;
}

interface Education {
    id: string;
    degree: string;
    school: string;
    logoUrl?: string | null;
    startDate: Date;
    endDate?: Date | null;
    description: string;
}

interface TimelineItem {
    type: 'experience' | 'education';
    title: string;
    subtitle: string;
    logoUrl?: string | null;
    startDate: Date;
    endDate?: Date | null;
    description: string;
    current?: boolean;
}

export function Timeline({
    experience,
    education
}: {
    experience: Experience[];
    education: Education[];
}) {
    // Combine and sort by date
    const timelineItems: TimelineItem[] = [
        ...experience.map(exp => ({
            type: 'experience' as const,
            title: exp.position,
            subtitle: exp.company,
            logoUrl: exp.logoUrl,
            startDate: exp.startDate,
            endDate: exp.endDate,
            description: exp.description,
            current: exp.current
        })),
        ...education.map(edu => ({
            type: 'education' as const,
            title: edu.degree,
            subtitle: edu.school,
            logoUrl: edu.logoUrl,
            startDate: edu.startDate,
            endDate: edu.endDate,
            description: edu.description
        }))
    ].sort((a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime());

    if (timelineItems.length === 0) return null;

    const formatDate = (date: Date | null | undefined) => {
        if (!date) return 'Present';
        return new Date(date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
    };

    return (
        <>
            {/* Invisible anchors for navbar links */}
            <div id="experience" className="absolute -mt-20" />
            <div id="education" className="absolute -mt-20" />

            <section id="timeline" className="py-28 relative overflow-hidden">
                {/* Background decoration */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 skew-y-2 transform origin-left" />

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
                            <Calendar className="w-4 h-4" />
                            <span>Journey</span>
                        </motion.div>

                        <h2 className="text-4xl md:text-5xl font-bold mb-6">
                            Career <span className="text-gradient-blue">Timeline</span>
                        </h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
                            My professional journey and educational background
                        </p>
                    </motion.div>

                    {/* Timeline */}
                    <div className="max-w-4xl mx-auto">
                        {timelineItems.map((item, index) => {
                            const Icon = item.type === 'experience' ? Briefcase : GraduationCap;
                            const isLast = index === timelineItems.length - 1;

                            return (
                                <motion.div
                                    key={`${item.type}-${index}`}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    className="relative pl-8 md:pl-12 pb-12"
                                >
                                    {/* Vertical Line */}
                                    {!isLast && (
                                        <div className="absolute left-[15px] md:left-[23px] top-[40px] bottom-0 w-[2px] bg-gradient-to-b from-primary/50 to-transparent" />
                                    )}

                                    {/* Timeline Dot */}
                                    <div className="absolute left-0 md:left-2 top-0 flex items-center justify-center">
                                        <motion.div
                                            initial={{ scale: 0 }}
                                            whileInView={{ scale: 1 }}
                                            viewport={{ once: true }}
                                            className={`w-8 h-8 rounded-full ${item.type === 'experience'
                                                ? 'bg-gradient-to-br from-primary to-secondary'
                                                : 'bg-gradient-to-br from-accent to-secondary'
                                                } flex items-center justify-center shadow-lg`}
                                        >
                                            <Icon className="w-4 h-4 text-white" />
                                        </motion.div>
                                        {item.current && (
                                            <motion.div
                                                animate={{ scale: [1, 1.2, 1] }}
                                                transition={{ duration: 2, repeat: Infinity }}
                                                className="absolute w-8 h-8 rounded-full bg-primary/30 blur-sm"
                                            />
                                        )}
                                    </div>

                                    {/* Content Card */}
                                    <div className="group relative">
                                        {/* Glow effect */}
                                        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-2xl opacity-0 group-hover:opacity-100 blur-xl transition-opacity" />

                                        {/* Card */}
                                        <div className="relative bg-card/50 backdrop-blur-sm border border-white/10 rounded-2xl p-6 group-hover:border-white/20 transition-all">
                                            <div className="flex items-start gap-4">
                                                {/* Logo */}
                                                {item.logoUrl && (
                                                    <div className="relative w-12 h-12 rounded-lg overflow-hidden border border-white/10 flex-shrink-0">
                                                        <Image
                                                            src={item.logoUrl}
                                                            alt={item.subtitle}
                                                            fill
                                                            className="object-cover"
                                                        />
                                                    </div>
                                                )}

                                                {/* Content */}
                                                <div className="flex-grow">
                                                    <div className="flex items-start justify-between gap-4 mb-2">
                                                        <div>
                                                            <h3 className="text-xl font-bold mb-1 group-hover:text-primary transition-colors">
                                                                {item.title}
                                                            </h3>
                                                            <p className="text-muted-foreground font-medium">
                                                                {item.subtitle}
                                                            </p>
                                                        </div>

                                                        {/* Date Badge */}
                                                        <div className="flex-shrink-0 px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full whitespace-nowrap">
                                                            {formatDate(item.startDate)} - {formatDate(item.endDate)}
                                                        </div>
                                                    </div>

                                                    {/* Current Badge */}
                                                    {item.current && (
                                                        <div className="inline-flex items-center gap-1 px-2 py-1 bg-green-500/10 text-green-400 text-xs font-medium rounded-full mb-3">
                                                            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                                                            Current
                                                        </div>
                                                    )}

                                                    {/* Description */}
                                                    <p className="text-muted-foreground leading-relaxed">
                                                        {item.description}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>
        </>
    );
}
