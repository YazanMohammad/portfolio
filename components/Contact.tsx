"use client";

import { motion } from "framer-motion";
import { Mail, MessageSquare, Send, Github, Linkedin, Twitter, X } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import { sendContactEmail } from "@/actions/contact";
import { toast } from "sonner"; // Assuming sonner or use standard alert/custom toast
import { useLanguage } from "@/components/LanguageProvider";

export function Contact() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const { t } = useLanguage();

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);

        const formData = new FormData(e.currentTarget);
        const result = await sendContactEmail(formData);

        setIsSubmitting(false);

        if (result.success) {
            toast.success("Message Sent! 🎉", {
                description: result.message,
            });
            (e.target as HTMLFormElement).reset();
        } else {
            toast.error("Failed to Send", {
                description: result.message,
            });
        }
    };

    return (
        <section id="contact" className="py-24 relative overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-primary/10 rounded-full blur-[100px]" />
            <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-secondary/10 rounded-full blur-[100px]" />

            <div className="container-width relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">
                        {t("contact.title")} <span className="text-gradient-blue">{t("contact.titleHighlight")}</span>
                    </h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
                        {t("contact.description")}
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-12 items-start">
                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="space-y-8"
                    >
                        <div className="glass-card p-8 rounded-2xl space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="p-3 rounded-lg bg-primary/10 text-primary">
                                    <Mail className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-lg mb-1">{t("contact.emailTitle")}</h3>
                                    <p className="text-muted-foreground mb-2">{t("contact.emailDescription")}</p>
                                    <a href="mailto:ybmoh03@gmail.com" className="text-primary hover:underline">
                                        ybmoh03@gmail.com
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="p-3 rounded-lg bg-purple-500/10 text-purple-400">
                                    <MessageSquare className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-lg mb-1">{t("contact.connectTitle")}</h3>
                                    <p className="text-muted-foreground mb-4">{t("contact.connectDescription")}</p>
                                    <div className="flex gap-4">
                                        <Link href="https://github.com/yazanmohammad" target="_blank" className="p-2 rounded-full glass hover:bg-white/10 transition-colors">
                                            <Github className="w-5 h-5" />
                                        </Link>
                                        <Link href="https://www.linkedin.com/in/yznmoh/" target="_blank" className="p-2 rounded-full glass hover:bg-blue-500/20 hover:text-blue-400 transition-colors">
                                            <Linkedin className="w-5 h-5" />
                                        </Link>
                                        <Link href="https://x.com/YznMoh_" target="_blank" className="p-2 rounded-full glass hover:bg-sky-500/20 hover:text-sky-400 transition-colors">
                                            <X className="w-5 h-5" />
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                    >
                        <form onSubmit={handleSubmit} className="glass-card p-8 rounded-2xl space-y-6">
                            {/* Honeypot Field - Hidden from humans */}
                            <div className="hidden" aria-hidden="true">
                                <input
                                    type="text"
                                    name="website_url"
                                    tabIndex={-1}
                                    autoComplete="off"
                                />
                            </div>

                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label htmlFor="name" className="text-sm font-medium">{t("contact.formName")}</label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        required
                                        className="w-full h-11 rounded-lg bg-card border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none px-4 transition-all"
                                        placeholder={t("contact.formNamePlaceholder")}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="email" className="text-sm font-medium">{t("contact.formEmail")}</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        required
                                        className="w-full h-11 rounded-lg bg-card border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none px-4 transition-all"
                                        placeholder={t("contact.formEmailPlaceholder")}
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="subject" className="text-sm font-medium">{t("contact.formSubject")}</label>
                                <input
                                    type="text"
                                    id="subject"
                                    name="subject"
                                    required
                                    className="w-full h-11 rounded-lg bg-card border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none px-4 transition-all"
                                    placeholder={t("contact.formSubjectPlaceholder")}
                                />
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="message" className="text-sm font-medium">{t("contact.formMessage")}</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    required
                                    rows={4}
                                    className="w-full rounded-lg bg-card border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none p-4 transition-all resize-none"
                                    placeholder={t("contact.formMessagePlaceholder")}
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full h-12 rounded-lg bg-gradient-to-r from-primary to-blue-600 text-white font-medium flex items-center justify-center gap-2 hover:opacity-90 transition-opacity disabled:opacity-50"
                            >
                                {isSubmitting ? (
                                    t("contact.sending")
                                ) : (
                                    <>
                                        {t("contact.send")}
                                        <Send className="w-4 h-4" />
                                    </>
                                )}
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
