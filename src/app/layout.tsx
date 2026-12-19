import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import InlineScript from "@/components/InlineScript";
import "./globals.css";

const display = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const sans = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const mono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const serif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Hariom Pathak — Full-Stack Developer",
  description:
    "Portfolio of Hariom Pathak, a Diploma in IT student building fast, minimal web experiences with Next.js and TypeScript. Creator of FinePrint.",
  keywords: ["Hariom Pathak", "Portfolio", "Next.js", "TypeScript", "Web Developer", "FinePrint"],
  authors: [{ name: "Hariom Pathak" }],
  openGraph: {
    title: "Hariom Pathak — Full-Stack Developer",
    description:
      "Second-year Diploma IT student crafting modern web apps with Next.js & TypeScript.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f6f2" },
    { media: "(prefers-color-scheme: dark)", color: "#060a12" },
  ],
};

const themeScript = `(function(){try{var q=new URLSearchParams(location.search).get("theme");var s=localStorage.getItem("theme");var light=window.matchMedia("(prefers-color-scheme: light)").matches;var t=(q==="light"||q==="dark")?q:((s==="light"||s==="dark")?s:(light?"light":"dark"));var e=document.documentElement;e.setAttribute("data-theme",t);e.classList.add("js");}catch(e){var el=document.documentElement;el.setAttribute("data-theme","dark");el.classList.add("js");}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <InlineScript html={themeScript} />
      </head>
      <body
        className={`${display.variable} ${sans.variable} ${mono.variable} ${serif.variable} bg-canvas text-muted antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
