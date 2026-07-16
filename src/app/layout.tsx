import type { Metadata } from "next";
import { Syne, Space_Mono } from "next/font/google";
import "./globals.css";
import Orbs from "@/components/Orbs";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["700", "800"],
});

const spaceMono = Space_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Claude Code Decoded",
  description:
    "The definitive glossary for the agentic era — 20 Claude Code concepts every developer needs to know.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${syne.variable} ${spaceMono.variable}`}>
      <body>
        <Orbs />
        <SiteNav />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
