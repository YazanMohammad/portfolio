"use client";

import { usePathname } from "next/navigation";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { ScrollProgress } from "./ScrollProgress";
import { BackToTop } from "./BackToTop";
import { EasterEggs } from "./EasterEggs";

export function ConditionalLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const isAdminRoute = pathname?.startsWith("/admin");

    if (isAdminRoute) {
        // Admin routes don't get navbar/footer
        return <>{children}</>;
    }

    // Regular routes get full layout
    return (
        <>
            <ScrollProgress />
            <Navbar />
            <main className="flex-grow pt-16">
                {children}
            </main>
            <Footer />
            <BackToTop />
            <EasterEggs />
        </>
    );
}
