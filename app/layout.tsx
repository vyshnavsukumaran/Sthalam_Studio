import type { Metadata, Viewport } from "next";
import { Anton, Inter, Lilita_One, Manrope } from "next/font/google";
import { site } from "@/data/content";
import "./globals.css";

const sans = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

const display = Manrope({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const logoFont = Lilita_One({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-logo",
  display: "swap",
});

const heroFont = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-hero",
  display: "swap",
});

const title = "Sthalam Studio Floors | Photography & Podcast Studio in Kochi";

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;

export const metadata: Metadata = {
  metadataBase: new URL(host ? `https://${host}` : "http://localhost:3000"),
  title,
  description: site.description,
  applicationName: site.fullName,
  authors: [{ name: site.fullName }],
  keywords: [
    "studio floor Kochi",
    "podcast studio Kochi",
    "photography studio Vazhakkala",
    "shooting floor rental Kerala",
    "Sthalam Studio Floors",
  ],
  openGraph: {
    title,
    description: site.description,
    type: "website",
    locale: "en_IN",
    siteName: site.fullName,
  },
  twitter: { card: "summary_large_image", title, description: site.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable} ${logoFont.variable} ${heroFont.variable} bg-background`} data-scroll-behavior="smooth">
      <body className="font-sans">
        <a className="skip" href="#main">Skip to content</a>
        {children}
      </body>
    </html>
  );
}
