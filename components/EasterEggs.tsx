"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Trophy } from "lucide-react";

const KONAMI_CODE = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

export function EasterEggs() {
    const [konamiIndex, setKonamiIndex] = useState(0);
    const [showKonamiReward, setShowKonamiReward] = useState(false);

    useEffect(() => {
        // Console welcome message
        console.log(
            "%c🚀 Welcome to Yazan's Portfolio! 🚀",
            "font-size: 20px; font-weight: bold; color: #3b82f6;"
        );
        console.log(
            "%cLooking for Easter eggs? Try the Konami code: ↑ ↑ ↓ ↓ ← → ← → B A",
            "font-size: 14px; color: #8b5cf6;"
        );
        console.log(
            "%cInterested in the tech stack? Built with Next.js 16, React 19, TypeScript, Prisma, PostgreSQL, and Framer Motion!",
            "font-size: 12px; color: #10b981;"
        );

        // ASCII Art
        console.log(`
    ____  _  _  ____  ____  ____   _  _  _____  __   
  (  __)/ )( \\(__  )(  _ \\(  _ \\ / )( \\(  _  )(  ) 
   ) _) \\ /\\ / / _/  ) __/ )   / ) \\/ ( )(_)(  )( 
  (____)(_/\\_)(____)(_)   (__\\_) \\____/(_____)(__) 
        `);

        // Konami code listener
        const handleKeyPress = (e: KeyboardEvent) => {
            const key = e.key;

            if (key === KONAMI_CODE[konamiIndex]) {
                const newIndex = konamiIndex + 1;
                setKonamiIndex(newIndex);

                if (newIndex === KONAMI_CODE.length) {
                    setShowKonamiReward(true);
                    setKonamiIndex(0);
                    console.log("%c🎉 KONAMI CODE ACTIVATED! 🎉", "font-size: 24px; color: #f59e0b; font-weight: bold;");

                    // Auto-hide after 5 seconds
                    setTimeout(() => setShowKonamiReward(false), 5000);
                }
            } else {
                setKonamiIndex(0);
            }
        };

        window.addEventListener('keydown', handleKeyPress);
        return () => window.removeEventListener('keydown', handleKeyPress);
    }, [konamiIndex]);

    return (
        <>
            {/* Konami Code Reward */}
            <AnimatePresence>
                {showKonamiReward && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.5, y: -100 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.5, y: -100 }}
                        className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[9999] pointer-events-none"
                    >
                        <div className="relative">
                            {/* Glow */}
                            <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 via-orange-500 to-pink-500 rounded-3xl blur-3xl opacity-60 animate-pulse" />

                            {/* Content */}
                            <div className="relative bg-gradient-to-br from-yellow-400 to-orange-500 rounded-3xl p-8 shadow-2xl">
                                <motion.div
                                    animate={{ rotate: [0, 360] }}
                                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                                    className="absolute -top-6 -right-6"
                                >
                                    <Trophy className="w-12 h-12 text-yellow-300" />
                                </motion.div>

                                <div className="text-center text-white">
                                    <motion.div
                                        animate={{ scale: [1, 1.2, 1] }}
                                        transition={{ duration: 1, repeat: Infinity }}
                                    >
                                        <Sparkles className="w-16 h-16 mx-auto mb-4" />
                                    </motion.div>
                                    <h2 className="text-3xl font-bold mb-2">Easter Egg Found!</h2>
                                    <p className="text-lg">You've unlocked a secret achievement! 🎮</p>
                                    <p className="text-sm mt-2 opacity-90">Konami Code Master ⭐</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Hidden achievement tracker (for fun) */}
            {konamiIndex > 0 && konamiIndex < KONAMI_CODE.length && (
                <div className="fixed bottom-4 right-4 bg-primary/10 backdrop-blur-sm border border-primary/20 rounded-lg px-3 py-2 text-xs text-primary font-mono z-50">
                    {konamiIndex}/{KONAMI_CODE.length}
                </div>
            )}
        </>
    );
}
