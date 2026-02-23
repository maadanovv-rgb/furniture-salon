import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Салон мебели — премиум",
  description: "Мебель на заказ: кухни, шкафы, мягкая мебель. Замер, дизайн, производство, монтаж.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body className="min-h-screen bg-stone-100 text-stone-800 antialiased">
        <Header />
        <main className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
