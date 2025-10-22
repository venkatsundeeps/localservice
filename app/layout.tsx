import type { Metadata } from "next";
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
  title: "Expert Plumbing Services | Fast, Reliable, 24/7 Local Plumbers",
  description:
    "Get fast, reliable, and affordable plumbing services near you. Leak repair, drain cleaning, installations, and emergency plumbing. Book a trusted local plumber now!",
  keywords: [
    "plumbing",
    "plumber",
    "local plumber",
    "leak repair",
    "drain cleaning",
    "emergency plumbing",
    "water heater service",
    "pipe replacement",
    "installations",
    "affordable plumbing",
    "24/7 plumber",
  ],
  openGraph: {
    title: "Expert Plumbing Services | Fast, Reliable, 24/7 Local Plumbers",
    description:
      "Get fast, reliable, and affordable plumbing services near you. Leak repair, drain cleaning, installations, and emergency plumbing. Book a trusted local plumber now!",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
