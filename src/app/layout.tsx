import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ClientWrapper } from "@/components/ClientWrapper";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DermaFlow AI — AI-Powered Dermatology Platform",
  description: "AI-powered dermatology consultation platform connecting patients, dermatologists, and clinics through intelligent skin care workflows. Built for clinics, dermatologists, and patients.",
  keywords: ["dermatology", "AI skin analysis", "teledermatology", "skin consultation", "healthcare SaaS", "clinic management"],
  authors: [{ name: "Med Clinic X", url: "https://www.medclinicx.com/" }],
  icons: {
    icon: [
      { url: "/favicon.png", type: "image/png" },
      { url: "/favicon.ico" }
    ],
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
  openGraph: {
    title: "DermaFlow AI — AI-Powered Dermatology Platform",
    description: "The complete AI dermatology care journey: Patient intake → AI analysis → Dermatologist review → Treatment plan → Follow-up tracking.",
    type: "website",
    siteName: "DermaFlow AI",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <ClientWrapper>{children}</ClientWrapper>
      </body>
    </html>
  );
}
