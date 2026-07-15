import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    template: "%s | E-WORKS Learning",
    default: "E-WORKS Learning | Premium Courses for Tech Professionals",
  },
  description: "Elevate your career with our expertly crafted programming, design, and engineering courses. Learn from industry leaders.",
  keywords: ["programming", "courses", "tech", "development", "design", "e-learning"],
  openGraph: {
    title: "E-WORKS Learning",
    description: "Premium Courses for Tech Professionals",
    url: "https://e-works-learning.com",
    siteName: "E-WORKS",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "E-WORKS Learning",
    description: "Premium Courses for Tech Professionals",
  },
  metadataBase: new URL("https://e-works-learning.com"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Navbar />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
