import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import SmoothScroll from "@/components/layout/SmoothScroll";
import "./globals.css";

/**
 * Body / UI typeface — Inter (BUILD-SOP §4).
 */
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

/**
 * Display typeface — Space Grotesk.
 *
 * NOTE: the spec calls for General Sans (Fontshare). It is not reachable from
 * this build environment (Fontshare + CDN mirrors are egress-blocked, and it is
 * not published to npm). Space Grotesk is a Phase-1 stand-in with the same
 * heavy neo-grotesque presence for the brutalist headline. To swap in the real
 * General Sans later: drop the woff2 files into /public/fonts, define an
 * @font-face, and point --font-display at it — no component changes needed.
 */
const display = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "700"],
  variable: "--font-display",
});

const SITE_URL = "https://russodev.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Russodev — Motion Designer · VFX · AI Orchestrator for Launches",
    template: "%s — Russodev",
  },
  description:
    "Motion design, VFX and AI-cinematic craft for product and SaaS launches. Anti-hype, technical, no AI slop.",
  keywords: [
    "motion design",
    "VFX",
    "AI cinematic",
    "product launch",
    "SaaS launch video",
    "Higgsfield",
    "Magnific",
  ],
  authors: [{ name: "João Russo" }],
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: "Russodev — Motion Designer · VFX · AI Orchestrator for Launches",
    description:
      "Motion design, VFX and AI-cinematic craft for product and SaaS launches.",
    siteName: "Russodev",
  },
  twitter: {
    card: "summary_large_image",
    title: "Russodev — Motion · VFX · AI Orchestrator for Launches",
    description:
      "Motion design, VFX and AI-cinematic craft for product and SaaS launches.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${display.variable}`}>
      <body className="grain bg-bg text-white antialiased">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
