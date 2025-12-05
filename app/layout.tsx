import type { Metadata } from "next";
import "./globals.css";
import { Space_Grotesk, Inter } from "next/font/google";

const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display"
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body"
});

export const metadata: Metadata = {
  title: "Liquid Transitions Mastery",
  description:
    "Showcase of top-tier liquid transition patterns for web experiences, complete with demos and implementation code."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${body.variable} font-body bg-ink-900 text-white`}>
        <div className="relative min-h-screen overflow-hidden">
          <div className="absolute inset-0 pointer-events-none grid-mask opacity-30" />
          <div className="relative z-10">{children}</div>
        </div>
      </body>
    </html>
  );
}
