import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ThemeProvider } from "@/components/ThemeProvider";
import { LanguageProvider } from "@/components/LanguageProvider";
import { Analytics } from "@/components/Analytics";
import { ConditionalLayout } from "@/components/ConditionalLayout";
import { Toaster } from "sonner";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://yazan-portfolio.vercel.app";
const siteName = "Yazan Mohammad | Software Engineer Portfolio";
const siteDescription = "Full-stack Software Engineer specializing in modern web development, cloud technologies, and scalable backend systems. Built with Next.js, React, TypeScript, and more.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteName,
    template: "%s | Yazan Mohammad"
  },
  description: siteDescription,
  keywords: ["Software Engineer", "Full-Stack Developer", "React", "Next.js", "TypeScript", "Node.js", "C#", ".NET", "Azure", "Portfolio"],
  authors: [{ name: "Yazan Mohammad" }],
  creator: "Yazan Mohammad",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName,
    title: siteName,
    description: siteDescription,
    images: [
      {
        url: `${siteUrl}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "Yazan Mohammad - Software Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteName,
    description: siteDescription,
    images: [`${siteUrl}/og-image.png`],
    creator: "@yazandev",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        {/* JSON-LD Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Yazan Mohammad",
              jobTitle: "Software Engineer",
              url: siteUrl,
              sameAs: [
                "https://github.com/yazanmohammad",
                "https://linkedin.com/in/yazan-mohammad",
              ],
              worksFor: {
                "@type": "Organization",
                name: "Independent",
              },
            }),
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}
      >
        <ThemeProvider>
          <LanguageProvider>
            <ConditionalLayout>
              {children}
            </ConditionalLayout>
          </LanguageProvider>
        </ThemeProvider>
        <Analytics />
        <Toaster
          position="top-center"
          toastOptions={{
            style: {
              background: 'rgba(15, 23, 42, 0.95)',
              backdropFilter: 'blur(12px)',
              border: '1px solid rgba(148, 163, 184, 0.1)',
              color: '#e2e8f0',
              borderRadius: '12px',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
            },
            classNames: {
              success: 'border-emerald-500/30 [&>svg]:text-emerald-400',
              error: 'border-red-500/30 [&>svg]:text-red-400',
            },
          }}
          richColors
          expand
        />
      </body>
    </html>
  );
}
