import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

// Vercel 會在建置時提供正式網域，因此每一頁都能預先產生成靜態頁面。
const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const metadata: Metadata = {
  metadataBase: new URL(productionHost ? `https://${productionHost}` : "http://localhost:3000"),
  title: {
    default: "Yen-Chen Feng — HCI & Creative Technology",
    template: "%s — Yen-Chen Feng",
  },
  description: "馮妍禎的人機互動作品集：實體互動、軟硬整合、Web 與 Creative Technology。",
  openGraph: {
    title: "Yen-Chen Feng — HCI & Creative Technology",
    description: "把數位邏輯，做成可以摸得到的互動。",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Yen-Chen Feng HCI portfolio" }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Yen-Chen Feng — HCI & Creative Technology",
    description: "把數位邏輯，做成可以摸得到的互動。",
    images: ["/og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-Hant" data-scroll-behavior="smooth" className={`${inter.variable} motion-safe:scroll-smooth`}>
      <body className="m-0 bg-(--paper) font-sans text-(--ink) antialiased">{children}</body>
    </html>
  );
}
