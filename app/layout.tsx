import type { Metadata, Viewport } from "next";
import {
  Anton,
  Archivo,
  Cormorant_Garamond,
  Instrument_Sans,
  Inter_Tight,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { SmoothScroll } from "@/components/SmoothScroll";
import { site } from "@/data/content";
import "./globals.css";


const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});


const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});


const inst = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-inst",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

const tight = Inter_Tight({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-tight",
  display: "swap",
});

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-archivo",
  display: "swap",
});

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sthalam | Studio floors in Kochi",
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
    title: "Sthalam | Studio floors in Kochi",
    description: site.description,
    type: "website",
    locale: "en_IN",
    siteName: site.fullName,
  },
  twitter: {
    card: "summary_large_image",
    title: "Sthalam | Studio floors in Kochi",
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#125E78",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${serif.variable} ${sans.variable} ${inst.variable} ${mono.variable} ${tight.variable} ${archivo.variable} ${anton.variable}`}
    >
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
