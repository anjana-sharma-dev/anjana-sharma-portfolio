import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { portfolioData } from "@/data/portfolio";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  title: `${portfolioData.name} | ${portfolioData.headline}`,
  description: portfolioData.summary,
  keywords: [
    "Anjana Sharma",
    "Python Backend Developer",
    "FastAPI",
    "PostgreSQL",
    "Redis",
    "Ruby on Rails",
    "Docker",
    "Software Developer",
  ],
  openGraph: {
    title: `${portfolioData.name} — Backend Developer`,
    description: portfolioData.summary,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable} dark`}>
      <body className="font-sans bg-zinc-950 text-zinc-100 antialiased">
        {children}
      </body>
    </html>
  );
}
