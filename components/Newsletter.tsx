"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Sparkles, Check } from "lucide-react";
import { toast } from "sonner";

export function Newsletter() {
    const [email, setEmail] = useState("");
    const [name, setName] = useState("");
    const [loading, setLoading] = useState(false);
    const [subscribed, setSubscribed] = useState(false);

    const handleSubscribe = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!email) {
            toast.error("Please enter your email");
            return;
        }

        setLoading(true);

        try {
            const response = await fetch("/api/newsletter/subscribe", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, name })
            });

            const data = await response.json();

            if (response.ok) {
                setSubscribed(true);
                toast.success("Successfully subscribed to newsletter!");
                setEmail("");
                setName("");
            } else {
                toast.error(data.error || "Failed to subscribe");
            }
        } catch (error) {
            toast.error("Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    if (subscribed) {
        return (
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-green-500/10 border border-green-500/20 rounded-2xl p-8 text-center"
            >
                <div className="inline-flex p-4 bg-green-500/20 rounded-full mb-4">
                    <Check className="w-8 h-8 text-green-400" />
                </div>
                <h3 className="text-2xl font-bold mb-2">You're subscribed!</h3>
                <p className="text-muted-foreground">
                    Check your email for confirmation and stay tuned for updates.
                </p>
            </motion.div>
        );
    }

    return (
        <section id="newsletter" className="py-28 relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute inset-0">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary/20 rounded-full blur-[150px]" />
            </div>

            <div className="container-width relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="max-w-2xl mx-auto"
                >
                    {/* Card */}
                    <div className="relative group">
                        {/* Glow effect */}
                        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-3xl opacity-0 group-hover:opacity-100 blur-xl transition-opacity" />

                        {/* Card Content */}
                        <div className="relative bg-card/50 backdrop-blur-sm border border-white/10 rounded-3xl p-8 md:p-12">
                            <div className="text-center mb-8">
                                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
                                    <Sparkles className="w-4 h-4" />
                                    <span>Newsletter</span>
                                </div>

                                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                                    Stay <span className="text-gradient-blue">Updated</span>
                                </h2>
                                <p className="text-muted-foreground text-lg">
                                    Get notified about new projects, blog posts, and tech insights
                                </p>
                            </div>

                            <form onSubmit={handleSubscribe} className="space-y-4">
                                <input
                                    type="text"
                                    placeholder="Your name (optional)"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                                />
                                <div className="flex flex-col sm:flex-row gap-3">
                                    <input
                                        type="email"
                                        placeholder="your.email@example.com"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                        className="flex-grow px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                                    />
                                    <motion.button
                                        type="submit"
                                        disabled={loading}
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        className="px-8 py-3 bg-gradient-to-r from-primary to-secondary text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-primary/25 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                                    >
                                        {loading ? (
                                            "Subscribing..."
                                        ) : (
                                            <>
                                                <Mail className="w-5 h-5" />
                                                Subscribe
                                            </>
                                        )}
                                    </motion.button>
                                </div>
                                <p className="text-xs text-muted-foreground text-center">
                                    No spam, unsubscribe anytime. We respect your privacy.
                                </p>
                            </form>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
