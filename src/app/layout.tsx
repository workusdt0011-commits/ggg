import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "Shure Creators — Gear for Review",
  description:
    "Join the Shure Creators program. Receive premium audio equipment, keep it, review it.",
  icons: { icon: "/favicon.ico" },
  openGraph: {
    title: "Shure Creators",
    description: "Premium audio gear for creators.",
    type: "website"
  },
  twitter: { card: "summary_large_image", site: "@Shure" }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-white text-black antialiased">{children}</body>
    </html>
  );
}
