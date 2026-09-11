import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { portfolioData } from "@/data/portfolioData";
import CustomCursor from "@/components/CustomCursor";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  weight: ["400", "500", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: `${portfolioData.personal.name} // [OPERATOR_CONSOLE]`,
  description: `${portfolioData.personal.bio} // SYSTEM CLASSIFICATION: SOFTWARE ENGINEER`,
  keywords: [
    "Manujana",
    "Manujana Ranketh",
    "Full-Stack Developer",
    "Cyber HUD",
    "Software Engineer",
    "Sri Lanka",
    "TaxEase LK",
    "FastAPI",
    "Next.js",
    "Supabase",
    "PostgreSQL",
    "Portfolio",
  ],
  authors: [{ name: portfolioData.personal.name, url: portfolioData.personal.github }],
  openGraph: {
    title: `${portfolioData.personal.name} // Cyber-HUD Terminal`,
    description: portfolioData.personal.headline,
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth dark">
      <body
        className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} font-mono min-h-screen bg-[#030508] text-slate-200 antialiased selection:bg-cyberCyan selection:text-black`}
      >
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
