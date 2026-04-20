import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";

const geist = Geist({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "たびメモ | 旅行おすすめブログ",
  description: "国内・海外のおすすめ旅行スポット、ホテル、観光情報をお届けします。",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body className={`${geist.className} bg-gray-50 min-h-screen`}>
        <Header />
        <main className="max-w-4xl mx-auto px-4 py-10">{children}</main>
        <footer className="text-center text-xs text-gray-400 py-8 mt-10 border-t">
          © 2026 たびメモ — 当サイトはアフィリエイト広告を利用しています
        </footer>
      </body>
    </html>
  );
}
