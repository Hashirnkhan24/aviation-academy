import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Jet Set Fly Aviation Academy | DGCA Exam Preparation & Pilot Training",
  description:
    "Mumbai's premier aviation academy. DGCA exams, CPL preparation, and airline mentorship by active captains. Founded by Capt. Shoeb Shaikh.",
  keywords: [
    "DGCA exam preparation",
    "pilot training Mumbai",
    "CPL course",
    "aviation academy",
    "Jet Set Fly",
    "commercial pilot license",
    "ATPL",
    "type rating",
  ],
  openGraph: {
    title: "Jet Set Fly Aviation Academy",
    description:
      "Mumbai's premier aviation academy. DGCA exams, CPL preparation, and airline mentorship by active captains.",
    type: "website",
    locale: "en_IN",
    url: "https://jetsetflyaviation.com",
    siteName: "Jet Set Fly Aviation Academy",
    images: [
      {
        url: "/images/hero-bg.png",
        width: 1200,
        height: 630,
        alt: "Jet Set Fly Aviation Academy - Cockpit View",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jet Set Fly Aviation Academy",
    description:
      "Mumbai's premier aviation academy for DGCA exams & pilot training.",
    images: ["/images/hero-bg.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable}`}
    >
      <body className="font-sans min-h-screen flex flex-col">
        {children}
      </body>
    </html>
  );
}
