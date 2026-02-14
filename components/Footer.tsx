"use client";

import { motion } from "framer-motion";
import { Terminal, Heart, Github, Linkedin, Mail } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";

export function Footer() {
    const currentYear = new Date().getFullYear();
    const { t } = useLanguage();

    const socialLinks = [
        { icon: Github, href: "https://github.com/yazanmohammad", label: "GitHub" },
        { icon: Linkedin, href: "https://www.linkedin.com/in/yazanmoh/", label: "LinkedIn" },
        { icon: Mail, href: "mailto:ybmoh03@gmail.com", label: "Email" },
    ];

    return (
        <footer className="relative border-t border-white/5 bg-gradient-to-b from-transparent to-black/20 backdrop-blur-sm mt-auto overflow-hidden">
            {/* Background decoration */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/5 rounded-full blur-[100px]" />
            </div>

            <div className="container-width py-12 md:py-16 relative z-10">
                <div className="flex flex-col items-center gap-8">
                    {/* Logo & Tagline */}
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="flex flex-col items-center gap-3"
                    >
                        <Link href="/" className="flex items-center gap-2 group">
                            <div className="p-2 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-xl border border-white/10">
                                <Terminal className="w-5 h-5 text-primary" />
                            </div>
                            <span className="text-xl font-bold text-gradient-blue">
                                Yazan Mohammad
                            </span>
                        </Link>
                        <p className="text-sm text-muted-foreground text-center max-w-md">
                            {t("footer.tagline")}
                        </p>
                    </motion.div>

                    {/* Social Links */}
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="flex items-center gap-4"
                    >
                        {socialLinks.map((social) => (
                            <Link
                                key={social.label}
                                href={social.href}
                                target="_blank"
                                className="p-3 rounded-full bg-white/5 border border-white/10 hover:border-primary/30 hover:bg-primary/10 transition-all duration-300 group"
                                aria-label={social.label}
                            >
                                <social.icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                            </Link>
                        ))}
                    </motion.div>

                    {/* Divider */}
                    <div className="w-full max-w-xs h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

                    {/* Copyright */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="flex items-center gap-2 text-sm text-muted-foreground/60"
                    >
                        <span>© {currentYear}</span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                            {t("footer.madeWith")} <Heart className="w-3 h-3 text-red-400 fill-red-400" /> {t("footer.by")}
                        </span>
                    </motion.div>
                </div>
            </div>
        </footer>
    );
}
