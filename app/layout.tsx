import type { Metadata } from "next";
import { Geist, Geist_Mono, Halant } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import SmoothScrolling from "@/components/SmoothScrolling";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const halant = Halant({
  variable: "--font-halant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Envite - Exclusive Invitations",
  description: "Craft invitations that reflect your unique story.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${halant.variable} antialiased`}
      >
        <SmoothScrolling />
        <Navbar />
        {children}
      </body>
    </html>
  );
}
