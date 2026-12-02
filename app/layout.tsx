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
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "Entropy Elephants — Software Factory",
  description: "A small, safe software factory that turns GitHub issues into tested changes.",
  openGraph: {
    title: "Entropy Elephants — Software Factory",
    description: "Issue in. Tested change out.",
    images: [{ url: "/og.png", width: 1536, height: 1024, alt: "Entropy Elephants software factory" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Entropy Elephants — Software Factory",
    description: "Issue in. Tested change out.",
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>{children}</body>
    </html>
  );
}
