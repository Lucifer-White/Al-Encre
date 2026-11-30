import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";
import FilmGrain from "@/components/atmosphere/FilmGrain";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "À l’Encre — Bridal Story Experience",
  description: "An immersive storytelling wedding website built with modern web technologies.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className="bg-bg text-fg transition-colors duration-500"
      >
        <SmoothScrollProvider>
          <FilmGrain />
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
