import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Game Tools Hub — Download Công Cụ Game",
  description: "Tổng hợp công cụ hỗ trợ game chất lượng cao. Download nhanh, miễn phí.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi" className={`${inter.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-[#060610] text-slate-200 antialiased">
        {children}
      </body>
    </html>
  );
}
