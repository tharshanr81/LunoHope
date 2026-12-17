import type { Metadata } from "next";
import Footer from "@/components/layout/Footer";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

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
    default: "LunoHope — Connecting Hope & Humanity",
    template: "%s | LunoHope",
  },
  description:
    "Trusted Indian crowdfunding platform for verified medical, food, education, and emergency support.",
  openGraph: {
    title: "LunoHope — Connecting Hope & Humanity",
    description:
      "Trusted platform for verified medical, food, education, and emergency support.",
    type: "website",
    locale: "en_IN",
    siteName: "LunoHope",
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
      <body className="min-h-full flex flex-col">
        {children}
        <Footer />
      </body>

    </html>
  );
}
