import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { profile } from "@/lib/content";
import { jsonLd } from "@/lib/schema";
import { siteDescription, siteTitle, siteUrl } from "@/lib/site";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-poppins", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  description: siteDescription,
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: "/",
    siteName: profile.name,
    type: "website",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
  // let Google show full-length snippets and large previews
  robots: { index: true, follow: true, googleBot: { "max-snippet": -1, "max-image-preview": "large", "max-video-preview": -1 } },
};

export const viewport: Viewport = {
  themeColor: "#0e0f12",
};

// The page is dark unless the reader picked light before. Runs before first paint, so they don't see a dark flash.
const themeScript = `try{if(localStorage.getItem("jg-theme")==="light")document.documentElement.dataset.theme="light"}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={poppins.variable} data-theme="dark" data-scroll-behavior="smooth" suppressHydrationWarning>
      {/* browser extensions (e.g. ColorZilla) add attributes to <body> before React loads */}
      <body className="min-h-dvh" suppressHydrationWarning>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
        {children}
      </body>
    </html>
  );
}
