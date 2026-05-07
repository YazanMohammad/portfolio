"use client";

import { createContext, useContext, useEffect, ReactNode } from "react";

type Locale = "en";

interface LanguageContextType {
    locale: Locale;
    t: (key: string) => string;
    dir: "ltr";
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// English translations
const en: Record<string, string> = {
    // Navbar
    "nav.home": "Home",
    "nav.skills": "Skills & Experience",
    "nav.projects": "Projects",
    "nav.contact": "Contact",

    // Hero
    "hero.available": "Available for hire",
    "hero.title1": "Building the Future",
    "hero.title2": "Digital Experiences",
    "hero.description": "Full-stack developer specializing in",
    "hero.backend": "scalable backend systems",
    "hero.and": "and",
    "hero.frontend": "high-performance web applications",
    "hero.using": "using modern tech stack.",
    "hero.viewProjects": "View Projects",
    "hero.github": "GitHub Profile",
    "hero.downloadCV": "Download CV",
    "hero.cleanCode": "Clean Code",
    "hero.scalable": "Scalable Systems",
    "hero.fast": "Fast & Efficient",

    // Skills
    "skills.badge": "Technical Expertise",
    "skills.title": "Skills &",
    "skills.titleHighlight": "Technologies",
    "skills.description": "A comprehensive toolkit for building robust, scalable, and beautiful applications.",

    // Experience
    "experience.title": "Experience",
    "experience.present": "Present",

    // Education
    "education.title": "Education",
    "education.present": "Present",

    // Projects
    "projects.title": "Featured Projects",
    "projects.description": "A selection of open source contributions and custom applications.",
    "projects.search": "Search projects...",
    "projects.all": "All",
    "projects.github": "GitHub",
    "projects.custom": "Custom",
    "projects.openSource": "Open Source",
    "projects.featured": "Featured",
    "projects.live": "Live",
    "projects.noDescription": "No description available for this project.",

    // Contact
    "contact.title": "Get in",
    "contact.titleHighlight": "Touch",
    "contact.description": "Have a project in mind or just want to say hi? I'm always open to discussing new opportunities and ideas.",
    "contact.emailTitle": "Email Me",
    "contact.emailDescription": "I usually respond within 24 hours.",
    "contact.connectTitle": "Connect",
    "contact.connectDescription": "Follow my latest work and updates.",
    "contact.formName": "Name",
    "contact.formEmail": "Email",
    "contact.formSubject": "Subject",
    "contact.formMessage": "Message",
    "contact.formNamePlaceholder": "John Doe",
    "contact.formEmailPlaceholder": "john@example.com",
    "contact.formSubjectPlaceholder": "Project inquiry...",
    "contact.formMessagePlaceholder": "Tell me about your project...",
    "contact.send": "Send Message",
    "contact.sending": "Sending...",

    // Footer
    "footer.tagline": "Building digital experiences with code, creativity, and a passion for innovation.",
    "footer.madeWith": "Made with",
    "footer.by": "by Yazan",

    // Code snippet
    "code.name": "Yazan Mohammad",
    "code.role": "Software Engineer",
    "code.comment": "// Ready to build something amazing",
};

const translations: Record<Locale, Record<string, string>> = { en };

export function LanguageProvider({ children }: { children: ReactNode }) {
    const locale: Locale = "en";

    useEffect(() => {
        // Enforce English and LTR only.
        document.documentElement.dir = "ltr";
        document.documentElement.lang = locale;
        localStorage.removeItem("locale");
    }, [locale]);

    const t = (key: string): string => {
        return translations[locale][key] || key;
    };

    const dir = "ltr" as const;

    return (
        <LanguageContext.Provider value={{ locale, t, dir }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const context = useContext(LanguageContext);
    if (context === undefined) {
        throw new Error("useLanguage must be used within a LanguageProvider");
    }
    return context;
}
