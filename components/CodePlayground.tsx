"use client";

import { motion } from "framer-motion";
import { Code } from "lucide-react";

export function CodePlayground() {
    // Example CodeSandbox embeds - you can customize these
    const sandboxes = [
        {
            title: "React Component Demo",
            id: "react-new",
            description: "Interactive React component example"
        }
    ];

    return (
        <section id="playground" className="py-28 relative overflow-hidden">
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
                        <Code className="w-4 h-4" />
                        <span>Interactive Code</span>
                    </motion.div>

                    <h2 className="text-4xl md:text-5xl font-bold mb-6">
                        Live <span className="text-gradient-blue">Playground</span>
                    </h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
                        Try out live examples and see the code in action
                    </p>
                </motion.div>

                {/* Embed Container */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="relative group max-w-5xl mx-auto"
                >
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-2xl opacity-0 group-hover:opacity-100 blur-xl transition-opacity" />

                    <div className="relative bg-card/50 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden">
                        <iframe
                            src={`https://codesandbox.io/embed/${sandboxes[0].id}?fontsize=14&hidenavigation=1&theme=dark&view=split`}
                            style={{
                                width: '100%',
                                height: '600px',
                                border: 0,
                                borderRadius: '8px',
                                overflow: 'hidden'
                            }}
                            title={sandboxes[0].title}
                            allow="accelerometer; ambient-light-sensor; camera; encrypted-media; geolocation; gyroscope; hid; microphone; midi; payment; usb; vr; xr-spatial-tracking"
                            sandbox="allow-forms allow-modals allow-popups allow-presentation allow-same-origin allow-scripts"
                        />
                    </div>
                </motion.div>

                <p className="text-center text-sm text-muted-foreground mt-6">
                    Edit the code above and see changes in real-time
                </p>
            </div>
        </section>
    );
}
