import type { Metadata, Viewport } from "next";
import "@fontsource-variable/archivo/wdth.css";
import "@fontsource-variable/instrument-sans/index.css";
import "./globals.css";
import { profile } from "@/lib/content";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Jai Ganesh T · Frontend developer, full-stack capable",
  description:
    "Chennai-based developer building React, Next.js and NestJS products end to end: CRMs, ERPs, dashboards and marketing sites. Open to full-time roles and freelance projects.",
  keywords: ["Jai Ganesh", "frontend developer Chennai", "Next.js developer", "React developer", "freelance CRM developer", "NestJS"],
  authors: [{ name: profile.name }],
  openGraph: {
    title: "Jai Ganesh T · Builds the whole product",
    description: "React, Next.js and NestJS developer. Database to deployed, on my own.",
    type: "website",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f7f5" },
    { media: "(prefers-color-scheme: dark)", color: "#0e0f12" },
  ],
};

// Runs before first paint: saved choice, else the OS setting. Prevents a light flash in dark mode.
const themeScript = `(function(){try{var t=localStorage.getItem("jg-theme");if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme="light"}})()`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: "Frontend Developer (Full-Stack Capable)",
  email: `mailto:${profile.email}`,
  telephone: profile.phone,
  address: { "@type": "PostalAddress", addressLocality: "Chennai", addressCountry: "IN" },
  sameAs: [profile.linkedin, profile.github],
  knowsAbout: ["React", "Next.js", "TypeScript", "NestJS", "PostgreSQL", "SEO", "Shopify"],
  url: siteUrl,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      {/* browser extensions (e.g. ColorZilla) add attributes to <body> before React loads */}
      <body className="min-h-dvh" suppressHydrationWarning>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
