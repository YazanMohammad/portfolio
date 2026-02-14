"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Download, Copy, Check } from "lucide-react";
import { motion } from "framer-motion";

export function CVViewer() {
    const [content, setContent] = useState<string>("");
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        fetch("/cv.tex")
            .then((res) => res.text())
            .then((text) => setContent(text));
    }, []);

    const copyToClipboard = () => {
        navigator.clipboard.writeText(content);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="container-width py-24 space-y-8">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
            >
                <div>
                    <h1 className="text-3xl font-bold mb-2">My Resume (LaTeX)</h1>
                    <p className="text-muted-foreground">
                        Source code for my CV. Compile this with XeLaTeX to generate the PDF.
                    </p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" onClick={copyToClipboard}>
                        {copied ? <Check className="w-4 h-4 mr-2" /> : <Copy className="w-4 h-4 mr-2" />}
                        {copied ? "Copied" : "Copy Source"}
                    </Button>
                    <Button asChild>
                        <a href="/cv.tex" download="YazanMohammad_CV.tex">
                            <Download className="w-4 h-4 mr-2" />
                            Download .tex
                        </a>
                    </Button>
                </div>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="rounded-lg overflow-hidden border border-white/10 bg-[#0d1117]"
            >
                <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10 bg-slate-900/50">
                    <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50" />
                    <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50" />
                    <span className="ml-2 text-xs font-mono text-muted-foreground">cv.tex</span>
                </div>
                <pre className="p-4 overflow-x-auto text-sm font-mono leading-relaxed text-slate-300">
                    <code>{content}</code>
                </pre>
            </motion.div>
        </div>
    );
}
