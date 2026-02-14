"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion";
import { Menu, X, Github, Terminal, Sparkles, Sun, Moon, Languages } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";
import { useLanguage } from "@/components/LanguageProvider";

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [hoveredLink, setHoveredLink] = useState<string | null>(null);
    const [activeSection, setActiveSection] = useState<string>("#home");
    const pathname = usePathname();
    const navRef = useRef<HTMLDivElement>(null);
    const { theme, toggleTheme } = useTheme();
    const { locale, setLocale, t } = useLanguage();

    // Mouse tracking for magnetic effect
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);
    const springX = useSpring(mouseX, { stiffness: 150, damping: 15 });
    const springY = useSpring(mouseY, { stiffness: 150, damping: 15 });

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);

            // Update active section based on scroll position
            const sections = ["contact", "projects", "timeline", "experience", "education"];
            for (const section of sections) {
                const element = document.getElementById(section);
                if (element) {
                    const rect = element.getBoundingClientRect();
                    if (rect.top <= 100 && rect.bottom >= 100) {
                        setActiveSection(`#${section}`);
                        return;
                    }
                }
            }
            if (window.scrollY < 100) {
                setActiveSection("#home");
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { name: t("nav.home"), href: "#home", icon: "🏠" },
        { name: t("nav.skills"), href: "#timeline", icon: "⚡" },
        { name: t("nav.projects"), href: "#projects", icon: "🚀" },
        { name: t("nav.contact"), href: "#contact", icon: "✉️" },
    ];

    const handleMouseMove = (e: React.MouseEvent) => {
        if (navRef.current) {
            const rect = navRef.current.getBoundingClientRect();
            mouseX.set(e.clientX - rect.left);
            mouseY.set(e.clientY - rect.top);
        }
    };

    return (
        <nav
            ref={navRef}
            onMouseMove={handleMouseMove}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
                ? "py-2"
                : "py-4"
                }`}
        >
            {/* Animated background gradient */}
            <motion.div
                className={`absolute inset-0 transition-all duration-500 ${scrolled
                    ? "opacity-100"
                    : "opacity-0"
                    }`}
                style={{
                    background: "linear-gradient(135deg, rgba(15, 23, 42, 0.95) 0%, rgba(30, 41, 59, 0.9) 50%, rgba(15, 23, 42, 0.95) 100%)",
                    backdropFilter: "blur(20px)",
                    WebkitBackdropFilter: "blur(20px)",
                }}
            />

            {/* Glow effect that follows mouse */}
            <motion.div
                className="absolute pointer-events-none rounded-full opacity-30 blur-3xl"
                style={{
                    width: 200,
                    height: 200,
                    background: "radial-gradient(circle, rgba(59, 130, 246, 0.4) 0%, transparent 70%)",
                    x: springX,
                    y: springY,
                    translateX: "-50%",
                    translateY: "-50%",
                }}
            />

            {/* Border glow */}
            <div className={`absolute bottom-0 left-0 right-0 h-px transition-opacity duration-500 ${scrolled ? "opacity-100" : "opacity-0"
                }`}>
                <div className="h-full bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
            </div>

            <div className="container-width relative" dir="ltr">
                <div className="flex items-center justify-between h-14 gap-2 sm:gap-4">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2 sm:gap-3 group relative shrink-0">
                        <motion.div
                            className="relative"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <div className="absolute inset-0 bg-gradient-to-r from-primary via-secondary to-accent rounded-xl blur-lg opacity-0 group-hover:opacity-60 transition-opacity duration-300" />
                            <div className="relative p-2 sm:p-2.5 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-xl border border-white/10 group-hover:border-primary/30 transition-all duration-300">
                                <Terminal className="w-4 h-4 sm:w-5 sm:h-5 text-primary group-hover:text-white transition-colors" />
                            </div>
                        </motion.div>
                        <div className="flex flex-col min-w-0">
                            <span className="font-bold text-sm sm:text-base lg:text-lg tracking-tight bg-gradient-to-r from-foreground to-foreground group-hover:from-primary group-hover:via-secondary group-hover:to-accent bg-clip-text text-transparent transition-all duration-300 truncate">
                                Yazan Mohammad
                            </span>
                            <span className="text-[9px] sm:text-[10px] text-muted-foreground/60 tracking-widest uppercase">
                                Software Engineer
                            </span>
                        </div>
                        <motion.div
                            className="absolute -right-1 -top-1"
                            animate={{ rotate: [0, 15, -15, 0] }}
                            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                        >
                            <Sparkles className="w-3 h-3 text-accent opacity-0 group-hover:opacity-100 transition-opacity" />
                        </motion.div>
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center gap-1 lg:gap-2 flex-1 justify-end">
                        <div className="flex items-center bg-white/5 rounded-full p-1 lg:p-1.5 border border-white/5 flex-wrap">
                            {navLinks.map((link, index) => {
                                const isActive = activeSection === link.href;
                                const isHovered = hoveredLink === link.name;

                                return (
                                    <motion.div
                                        key={link.name}
                                        className="relative"
                                        onHoverStart={() => setHoveredLink(link.name)}
                                        onHoverEnd={() => setHoveredLink(null)}
                                    >
                                        <Link
                                            href={link.href}
                                            className={`relative px-2.5 lg:px-4 py-1.5 lg:py-2 text-xs lg:text-sm font-medium rounded-full transition-all duration-300 flex items-center gap-1.5 lg:gap-2 ${isActive
                                                ? "text-white"
                                                : "text-muted-foreground hover:text-foreground"
                                                }`}
                                        >
                                            {/* Active/Hover background pill */}
                                            {isActive && (
                                                <motion.div
                                                    layoutId="activeNavPill"
                                                    className="absolute inset-0 bg-gradient-to-r from-primary to-secondary rounded-full"
                                                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                                                />
                                            )}

                                            {/* Hover glow */}
                                            <AnimatePresence>
                                                {isHovered && !isActive && (
                                                    <motion.div
                                                        initial={{ opacity: 0, scale: 0.8 }}
                                                        animate={{ opacity: 1, scale: 1 }}
                                                        exit={{ opacity: 0, scale: 0.8 }}
                                                        className="absolute inset-0 bg-white/10 rounded-full"
                                                    />
                                                )}
                                            </AnimatePresence>

                                            <span className="relative z-10">{link.name}</span>

                                            {/* Animated dot for active state */}
                                            {isActive && (
                                                <motion.span
                                                    initial={{ scale: 0 }}
                                                    animate={{ scale: 1 }}
                                                    className="relative z-10 w-1.5 h-1.5 bg-white rounded-full"
                                                />
                                            )}
                                        </Link>

                                        {/* Hover tooltip */}
                                        <AnimatePresence>
                                            {isHovered && (
                                                <motion.div
                                                    initial={{ opacity: 0, y: 10, scale: 0.9 }}
                                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                                    exit={{ opacity: 0, y: 5, scale: 0.95 }}
                                                    className="absolute top-full left-1/2 -translate-x-1/2 mt-2 px-2 py-1 bg-card/90 backdrop-blur-sm rounded-lg border border-white/10 text-xs whitespace-nowrap"
                                                >
                                                    <span className="mr-1">{link.icon}</span>
                                                    <span className="text-muted-foreground">Navigate to {link.name}</span>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </motion.div>
                                );
                            })}
                        </div>

                        <div className="h-8 w-px bg-gradient-to-b from-transparent via-white/20 to-transparent mx-1 lg:mx-2" />

                        {/* GitHub button with glow */}
                        <motion.a
                            href="https://github.com/yazanmohammad"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="relative group p-2 lg:p-2.5 rounded-full bg-white/5 border border-white/10 hover:border-primary/30 transition-all duration-300"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-full opacity-0 group-hover:opacity-100 blur-md transition-opacity duration-300" />
                            <Github className="relative z-10 w-4 h-4 lg:w-5 lg:h-5 text-muted-foreground group-hover:text-foreground transition-colors" />
                        </motion.a>

                        {/* Theme Toggle */}
                        <motion.button
                            onClick={toggleTheme}
                            className="relative group p-2 lg:p-2.5 rounded-full bg-white/5 border border-white/10 hover:border-primary/30 transition-all duration-300"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            aria-label="Toggle theme"
                        >
                            <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 rounded-full opacity-0 group-hover:opacity-100 blur-md transition-opacity duration-300" />
                            {theme === "dark" ? (
                                <Sun className="relative z-10 w-4 h-4 lg:w-5 lg:h-5 text-muted-foreground group-hover:text-yellow-400 transition-colors" />
                            ) : (
                                <Moon className="relative z-10 w-4 h-4 lg:w-5 lg:h-5 text-muted-foreground group-hover:text-blue-400 transition-colors" />
                            )}
                        </motion.button>

                        {/* Language Toggle */}
                        {/* <motion.button
                            onClick={() => setLocale(locale === "en" ? "ar" : "en")}
                            className="relative group px-3 py-2 rounded-full bg-white/5 border border-white/10 hover:border-primary/30 transition-all duration-300 text-xs font-semibold"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            aria-label="Toggle language"
                        >
                            <div className="absolute inset-0 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-full opacity-0 group-hover:opacity-100 blur-md transition-opacity duration-300" />
                            <span className="relative z-10 text-muted-foreground group-hover:text-foreground transition-colors">
                                {locale === "en" ? "عربي" : "EN"}
                            </span>
                        </motion.button> */}
                    </div>

                    {/* Mobile Menu Button */}
                    <motion.button
                        className="md:hidden relative p-2 sm:p-2.5 rounded-full bg-white/5 border border-white/10 shrink-0"
                        onClick={() => setIsOpen(!isOpen)}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        aria-label="Toggle menu"
                    >
                        <AnimatePresence mode="wait">
                            {isOpen ? (
                                <motion.div
                                    key="close"
                                    initial={{ rotate: -90, opacity: 0 }}
                                    animate={{ rotate: 0, opacity: 1 }}
                                    exit={{ rotate: 90, opacity: 0 }}
                                    transition={{ duration: 0.2 }}
                                >
                                    <X className="w-5 h-5 sm:w-6 sm:h-6 text-foreground" />
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="menu"
                                    initial={{ rotate: 90, opacity: 0 }}
                                    animate={{ rotate: 0, opacity: 1 }}
                                    exit={{ rotate: -90, opacity: 0 }}
                                    transition={{ duration: 0.2 }}
                                >
                                    <Menu className="w-5 h-5 sm:w-6 sm:h-6 text-muted-foreground" />
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.button>
                </div>
            </div>

            {/* Mobile Nav */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="md:hidden overflow-hidden relative"
                    >
                        {/* Mobile menu background */}
                        <div className="absolute inset-0 bg-gradient-to-b from-background/98 to-background backdrop-blur-xl" />
                        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

                        <div className="container-width py-4 sm:py-6 flex flex-col gap-1.5 sm:gap-2 relative">
                            {navLinks.map((link, index) => {
                                const isActive = activeSection === link.href;

                                return (
                                    <motion.div
                                        key={link.name}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.1 }}
                                    >
                                        <Link
                                            href={link.href}
                                            onClick={() => setIsOpen(false)}
                                            className={`flex items-center gap-3 sm:gap-4 px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg sm:rounded-xl transition-all duration-300 ${isActive
                                                ? "bg-gradient-to-r from-primary/20 to-secondary/10 border border-primary/20 text-foreground"
                                                : "hover:bg-white/5 text-muted-foreground hover:text-foreground"
                                                }`}
                                        >
                                            <span className="text-base sm:text-lg">{link.icon}</span>
                                            <span className="font-medium text-sm sm:text-base">{link.name}</span>
                                            {isActive && (
                                                <motion.div
                                                    className="ml-auto w-2 h-2 bg-primary rounded-full"
                                                    animate={{ scale: [1, 1.2, 1] }}
                                                    transition={{ duration: 1.5, repeat: Infinity }}
                                                />
                                            )}
                                        </Link>
                                    </motion.div>
                                );
                            })}

                            <motion.div
                                className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent my-3"
                                initial={{ opacity: 0, scaleX: 0 }}
                                animate={{ opacity: 1, scaleX: 1 }}
                                transition={{ delay: 0.3 }}
                            />

                            <motion.a
                                href="https://github.com/yazanmohammad"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-3 sm:gap-4 px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg sm:rounded-xl text-muted-foreground hover:text-foreground hover:bg-white/5 transition-all duration-300"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.4 }}
                            >
                                <Github className="w-4 h-4 sm:w-5 sm:h-5" />
                                <span className="font-medium text-sm sm:text-base">GitHub Profile</span>
                                <span className="ms-auto text-xs text-muted-foreground/60">↗</span>
                            </motion.a>

                            {/* Mobile Theme & Language Controls */}
                            <motion.div
                                className="flex gap-2 sm:gap-3 pt-2"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.5 }}
                            >
                                <button
                                    onClick={toggleTheme}
                                    className="flex-1 flex items-center justify-center gap-2 px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg sm:rounded-xl bg-white/5 border border-white/10 text-muted-foreground hover:text-foreground hover:bg-white/10 transition-all"
                                >
                                    {theme === "dark" ? (
                                        <>
                                            <Sun className="w-4 h-4" />
                                            <span className="text-xs sm:text-sm font-medium">Light Mode</span>
                                        </>
                                    ) : (
                                        <>
                                            <Moon className="w-4 h-4" />
                                            <span className="text-xs sm:text-sm font-medium">Dark Mode</span>
                                        </>
                                    )}
                                </button>
                                {/* <button
                                    onClick={() => setLocale(locale === "en" ? "ar" : "en")}
                                    className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-muted-foreground hover:text-foreground hover:bg-white/10 transition-all"
                                >
                                    <Languages className="w-4 h-4" />
                                    <span className="text-sm font-medium">{locale === "en" ? "العربية" : "English"}</span>
                                </button> */}
                            </motion.div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
