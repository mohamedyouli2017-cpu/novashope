"use client";

import "./globals.css";
import { Syne, DM_Sans } from "next/font/google";
import { CartProvider } from "@/context/CartContext";
import { LanguageProvider, useLanguage } from "@/context/LanguageContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PromoBar from "@/components/PromoBar";
import { useEffect } from "react";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  weight: ["400", "700", "800"],
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  weight: ["400", "500"],
  display: "swap",
});

function LayoutInner({ children }: { children: React.ReactNode }) {
  const { dir } = useLanguage();

  useEffect(() => {
    document.documentElement.setAttribute("dir", dir);
    document.documentElement.setAttribute("lang", dir === "rtl" ? "ar" : "en");
  }, [dir]);

  return (
    <div className={`${syne.variable} ${dmSans.variable} min-h-screen flex flex-col`} style={{ fontFamily: "var(--font-dm-sans), DM Sans, sans-serif" }}>
      <PromoBar />
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <title>NOVA Store — Curated Style, Delivered.</title>
        <meta name="description" content="Premium accessories for the modern Moroccan. Bags, watches, sunglasses and more." />
      </head>
      <body>
        <LanguageProvider>
          <CartProvider>
            <LayoutInner>{children}</LayoutInner>
          </CartProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
