"use client";

import { motion } from "framer-motion";
import { Star, Quote, Linkedin } from "lucide-react";
import Image from "next/image";

interface Testimonial {
    id: string;
    name: string;
    position: string;
    company: string;
    imageUrl?: string | null;
    content: string;
    rating: number;
    linkedinUrl?: string | null;
}

export function Testimonials({ testimonials }: { testimonials: Testimonial[] }) {
    if (testimonials.length === 0) return null;

    return (
        <section id="testimonials" className="py-28 relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute inset-0">
                <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-[150px]" />
                <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[150px]" />
            </div>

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
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-medium mb-6"
                    >
                        <Quote className="w-4 h-4" />
                        <span>Testimonials</span>
                    </motion.div>

                    <h2 className="text-4xl md:text-5xl font-bold mb-6">
                        What People <span className="text-gradient-blue">Say</span>
                    </h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
                        Feedback from colleagues, clients, and collaborators I've worked with
                    </p>
                </motion.div>

                {/* Testimonials Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {testimonials.map((testimonial, index) => (
                        <motion.div
                            key={testimonial.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="group relative"
                        >
                            {/* Glow effect */}
                            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-2xl opacity-0 group-hover:opacity-100 blur-xl transition-opacity" />

                            {/* Card */}
                            <div className="relative bg-card/50 backdrop-blur-sm border border-white/10 rounded-2xl p-6 h-full flex flex-col group-hover:border-white/20 transition-all">
                                {/* Quote Icon */}
                                <Quote className="w-8 h-8 text-primary/20 mb-4" />

                                {/* Content */}
                                <p className="text-foreground/90 mb-6 flex-grow leading-relaxed">
                                    "{testimonial.content}"
                                </p>

                                {/* Rating */}
                                <div className="flex gap-1 mb-4">
                                    {Array.from({ length: 5 }).map((_, i) => (
                                        <Star
                                            key={i}
                                            className={`w-4 h-4 ${i < testimonial.rating
                                                    ? "text-amber-400 fill-amber-400"
                                                    : "text-muted-foreground/30"
                                                }`}
                                        />
                                    ))}
                                </div>

                                {/* Author */}
                                <div className="flex items-center gap-3">
                                    {testimonial.imageUrl ? (
                                        <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-primary/20">
                                            <Image
                                                src={testimonial.imageUrl}
                                                alt={testimonial.name}
                                                fill
                                                className="object-cover"
                                            />
                                        </div>
                                    ) : (
                                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold text-lg">
                                            {testimonial.name.charAt(0)}
                                        </div>
                                    )}

                                    <div className="flex-grow">
                                        <div className="font-semibold text-foreground">
                                            {testimonial.name}
                                        </div>
                                        <div className="text-sm text-muted-foreground">
                                            {testimonial.position} at {testimonial.company}
                                        </div>
                                    </div>

                                    {testimonial.linkedinUrl && (
                                        <a
                                            href={testimonial.linkedinUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-muted-foreground hover:text-primary transition-colors"
                                        >
                                            <Linkedin className="w-5 h-5" />
                                        </a>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
