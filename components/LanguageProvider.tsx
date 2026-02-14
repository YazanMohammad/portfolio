"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";

type Locale = "en" | "ar";

interface LanguageContextType {
    locale: Locale;
    setLocale: (locale: Locale) => void;
    t: (key: string) => string;
    dir: "ltr" | "rtl";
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

// Arabic translations
const ar: Record<string, string> = {
    // Navbar
    "nav.home": "الرئيسية",
    "nav.skills": "المهارات والخبرات",
    "nav.projects": "المشاريع",
    "nav.contact": "تواصل معي",

    // Hero
    "hero.available": "متاح للتوظيف",
    "hero.title1": "بناء المستقبل",
    "hero.title2": "تجارب رقمية",
    "hero.description": "مطور متكامل متخصص في",
    "hero.backend": "أنظمة خلفية قابلة للتوسع",
    "hero.and": "و",
    "hero.frontend": "تطبيقات ويب عالية الأداء",
    "hero.using": "باستخدام أحدث التقنيات.",
    "hero.viewProjects": "عرض المشاريع",
    "hero.github": "ملف GitHub",
    "hero.downloadCV": "تحميل السيرة الذاتية",
    "hero.cleanCode": "كود نظيف",
    "hero.scalable": "أنظمة قابلة للتوسع",
    "hero.fast": "سريع وفعال",

    // Skills
    "skills.badge": "الخبرة التقنية",
    "skills.title": "المهارات و",
    "skills.titleHighlight": "التقنيات",
    "skills.description": "مجموعة أدوات شاملة لبناء تطبيقات قوية وقابلة للتوسع وجميلة.",

    // Experience
    "experience.title": "الخبرات",
    "experience.present": "حتى الآن",

    // Education
    "education.title": "التعليم",
    "education.present": "حتى الآن",

    // Projects
    "projects.title": "مشاريع مميزة",
    "projects.description": "مجموعة مختارة من المساهمات مفتوحة المصدر والتطبيقات المخصصة.",
    "projects.search": "البحث في المشاريع...",
    "projects.all": "الكل",
    "projects.github": "GitHub",
    "projects.custom": "مخصص",
    "projects.openSource": "مفتوح المصدر",
    "projects.featured": "مميز",
    "projects.live": "مباشر",
    "projects.noDescription": "لا يوجد وصف متاح لهذا المشروع.",

    // Contact
    "contact.title": "تواصل",
    "contact.titleHighlight": "معي",
    "contact.description": "هل لديك مشروع في ذهنك أو تريد فقط إلقاء التحية؟ أنا دائماً منفتح لمناقشة الفرص والأفكار الجديدة.",
    "contact.emailTitle": "راسلني",
    "contact.emailDescription": "أرد عادةً خلال 24 ساعة.",
    "contact.connectTitle": "تواصل",
    "contact.connectDescription": "تابع أحدث أعمالي وتحديثاتي.",
    "contact.formName": "الاسم",
    "contact.formEmail": "البريد الإلكتروني",
    "contact.formSubject": "الموضوع",
    "contact.formMessage": "الرسالة",
    "contact.formNamePlaceholder": "محمد أحمد",
    "contact.formEmailPlaceholder": "mohamed@example.com",
    "contact.formSubjectPlaceholder": "استفسار عن مشروع...",
    "contact.formMessagePlaceholder": "أخبرني عن مشروعك...",
    "contact.send": "إرسال الرسالة",
    "contact.sending": "جاري الإرسال...",

    // Footer
    "footer.tagline": "بناء تجارب رقمية بالكود والإبداع وشغف الابتكار.",
    "footer.madeWith": "صنع بـ",
    "footer.by": "بواسطة يزن",

    // Code snippet
    "code.name": "يزن محمد",
    "code.role": "مهندس برمجيات",
    "code.comment": "// جاهز لبناء شيء مذهل",
};

const translations: Record<Locale, Record<string, string>> = { en, ar };

export function LanguageProvider({ children }: { children: ReactNode }) {
    const [locale, setLocaleState] = useState<Locale>("en");
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        const stored = localStorage.getItem("locale") as Locale | null;
        if (stored && (stored === "en" || stored === "ar")) {
            setLocaleState(stored);
        }
    }, []);

    useEffect(() => {
        if (!mounted) return;

        // Update document dir attribute
        document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
        document.documentElement.lang = locale;
        localStorage.setItem("locale", locale);
    }, [locale, mounted]);

    const setLocale = (newLocale: Locale) => {
        setLocaleState(newLocale);
    };

    const t = (key: string): string => {
        return translations[locale][key] || key;
    };

    const dir = locale === "ar" ? "rtl" : "ltr";

    return (
        <LanguageContext.Provider value={{ locale, setLocale, t, dir }}>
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
