"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Briefcase, Calendar, Check } from "lucide-react";

interface AvailabilityStatus {
    isAvailable: boolean;
    status: string;
    message?: string | null;
}

export function AvailabilityBadge() {
    const [availability, setAvailability] = useState<AvailabilityStatus | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchAvailability() {
            try {
                const response = await fetch("/api/availability");
                if (response.ok) {
                    const data = await response.json();
                    setAvailability(data);
                }
            } catch (error) {
                console.error("Failed to fetch availability:", error);
                // Default to available
                setAvailability({
                    isAvailable: true,
                    status: "Open to opportunities"
                });
            } finally {
                setLoading(false);
            }
        }

        fetchAvailability();
    }, []);

    if (loading) return null;
    if (!availability) return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border backdrop-blur-sm transition-all group"
                style={{
                    background: availability.isAvailable
                        ? "rgba(34, 197, 94, 0.1)"
                        : "rgba(148, 163, 184, 0.1)",
                    borderColor: availability.isAvailable
                        ? "rgba(34, 197, 94, 0.3)"
                        : "rgba(148, 163, 184, 0.2)"
                }}
            >
                {/* Pulse dot */}
                <div className="relative flex items-center justify-center">
                    <div
                        className={`w-2 h-2 rounded-full ${availability.isAvailable ? "bg-green-400" : "bg-slate-400"
                            }`}
                    />
                    {availability.isAvailable && (
                        <motion.div
                            animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                            transition={{ duration: 2, repeat: Infinity }}
                            className="absolute w-2 h-2 rounded-full bg-green-400"
                        />
                    )}
                </div>

                {/* Status text */}
                <span
                    className={`text-sm font-medium ${availability.isAvailable ? "text-green-400" : "text-slate-400"
                        }`}
                >
                    {availability.status}
                </span>

                {/* Icon */}
                {availability.isAvailable ? (
                    <Briefcase className="w-4 h-4 text-green-400" />
                ) : (
                    <Check className="w-4 h-4 text-slate-400" />
                )}
            </motion.div>
        </AnimatePresence>
    );
}
