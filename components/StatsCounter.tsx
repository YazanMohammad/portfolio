"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import { Code2, Zap, Trophy, GitBranch } from "lucide-react";

interface Stat {
    icon: typeof Code2;
    label: string;
    value: number;
    suffix?: string;
    color: string;
}

interface StatsCounterProps {
    yearsExperience?: number;
    projectsCompleted?: number;
    technologiesMastered?: number;
    githubContributions?: number;
}

function AnimatedCounter({ value, duration = 2 }: { value: number; duration?: number }) {
    const nodeRef = useRef<HTMLSpanElement>(null);
    const motionValue = useMotionValue(0);
    const springValue = useSpring(motionValue, { duration: duration * 1000 });
    const isInView = useInView(nodeRef, { once: true, margin: "-100px" });

    useEffect(() => {
        if (isInView) {
            motionValue.set(value);
        }
    }, [isInView, motionValue, value]);

    useEffect(() => {
        const unsubscribe = springValue.on("change", (latest) => {
            if (nodeRef.current) {
                nodeRef.current.textContent = Math.floor(latest).toString();
            }
        });

        return unsubscribe;
    }, [springValue]);

    return <span ref={nodeRef}>0</span>;
}

export function StatsCounter({
    yearsExperience = 3,
    projectsCompleted = 50,
    technologiesMastered = 20,
    githubContributions = 1000
}: StatsCounterProps) {
    const stats: Stat[] = [
        {
            icon: Code2,
            label: "Years Experience",
            value: yearsExperience,
            suffix: "+",
            color: "from-blue-500 to-cyan-500"
        },
        {
            icon: Zap,
            label: "Projects Completed",
            value: projectsCompleted,
            suffix: "+",
            color: "from-purple-500 to-pink-500"
        },
        {
            icon: Trophy,
            label: "Technologies",
            value: technologiesMastered,
            suffix: "+",
            color: "from-orange-500 to-amber-500"
        },
        {
            icon: GitBranch,
            label: "GitHub Contributions",
            value: githubContributions,
            suffix: "+",
            color: "from-green-500 to-emerald-500"
        }
    ];

    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 my-12">
            {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                    <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className="relative group"
                    >
                        {/* Glow effect */}
                        <div className={`absolute inset-0 bg-gradient-to-r ${stat.color} rounded-2xl opacity-0 group-hover:opacity-20 blur-xl transition-opacity`} />

                        {/* Card */}
                        <div className="relative bg-card/50 backdrop-blur-sm border border-white/10 rounded-2xl p-6 text-center group-hover:border-white/20 transition-all">
                            {/* Icon */}
                            <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${stat.color} mb-3`}>
                                <Icon className="w-6 h-6 text-white" />
                            </div>

                            {/* Number */}
                            <div className="text-4xl font-bold mb-2">
                                <AnimatedCounter value={stat.value} />
                                {stat.suffix && <span className="text-primary">{stat.suffix}</span>}
                            </div>

                            {/* Label */}
                            <div className="text-sm text-muted-foreground font-medium">
                                {stat.label}
                            </div>
                        </div>
                    </motion.div>
                );
            })}
        </div>
    );
}
