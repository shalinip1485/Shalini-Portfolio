import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./Navbar";
import Footer from "./Footer";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import ScrollToTop from "@/components/ScrollToTop";
import { Toaster } from "@/components/ui/sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Shalini P | Frontend Developer | React, Next.js, TypeScript Specialist",
  description:
    "Frontend Developer specializing in React, Next.js, TypeScript, and modern web technologies. 2+ years of experience building responsive, accessible, and performant web applications. Available for freelance and full-time opportunities.",
  keywords: [
    "frontend developer",
    "react developer",
    "next.js developer", 
    "typescript developer",
    "web developer",
    "UI developer",
    "frontend engineer",
    "javascript developer",
    "responsive web design",
    "modern web development",
    "shalini p",
    "shalinip.tech"
  ],
  authors: [{ name: "Shalini P" }],
  creator: "Shalini P",
  publisher: "Shalini P",
  metadataBase: new URL("https://shalinip.tech"),
  alternates: {
    canonical: "https://shalinip.tech",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code", // Add your Google Search Console verification code
  },
  openGraph: {
    title: "Shalini P | Frontend Developer | React & Next.js Specialist",
    description:
      "Experienced Frontend Developer specializing in React, Next.js, TypeScript, and modern web technologies. Building responsive, accessible, and performant web applications.",
    url: "https://shalinip.tech",
    siteName: "Shalini P - Frontend Developer",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Shalini P - Frontend Developer Portfolio",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shalini P | Frontend Developer | React & Next.js Specialist",
    description:
      "Frontend Developer specializing in React, Next.js, TypeScript, and modern web technologies. Building responsive and performant web applications.",
    images: ["/og-image.jpg"],
    creator: "@your-twitter-handle", // Add your Twitter handle
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  manifest: "/site.webmanifest",
  other: {
    "theme-color": "#07BEB8",
    "color-scheme": "light dark",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <SmoothScrollProvider>
          <ScrollToTop />
          <Navbar />
          {children}
          <Footer />
          <Toaster />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}