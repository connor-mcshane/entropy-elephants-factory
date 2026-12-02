import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const configuredSiteUrl = new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000");
const siteOrigin = new URL(configuredSiteUrl.origin);
const socialImage = new URL(`${basePath}/og.png`, siteOrigin).toString();

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: siteOrigin,
  title: "Entropy Elephants — Software Factory",
  description: "A small, safe software factory that turns GitHub issues into tested changes.",
  openGraph: {
    title: "Entropy Elephants — Software Factory",
    description: "Issue in. Tested change out.",
    images: [{ url: socialImage, width: 1536, height: 1024, alt: "Entropy Elephants software factory" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Entropy Elephants — Software Factory",
    description: "Issue in. Tested change out.",
    images: [socialImage],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>{children}</body>
    </html>
  );
}
