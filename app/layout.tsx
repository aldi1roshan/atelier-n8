import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Hanken_Grotesk } from "next/font/google";
import type { ReactNode } from "react";
import { CartDrawer } from "@/components/cart/cart-drawer";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { SearchPanel } from "@/components/layout/search-panel";
import { MotionProvider } from "@/components/motion/motion-provider";
import { QuickView } from "@/components/product/quick-view";
import { Toaster } from "@/components/ui/toaster";
import "./globals.css";

const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-bodoni",
  display: "swap",
});

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken",
  display: "swap",
});

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "ATELIER N°8 | Contemporary luxury", template: "%s | ATELIER N°8" },
  description:
    "Clothing, leather goods, watches and fragrance from ATELIER N°8, a fictional fashion house. A portfolio demonstration by SHANCORE.",
  openGraph: {
    siteName: "ATELIER N°8",
    type: "website",
    images: [{ url: "/images/og.jpg", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#f7f3ec" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${bodoni.variable} ${hanken.variable}`}>
      <body>
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important;clip-path:none!important}`}</style>
        </noscript>
        <a
          href="#main"
          className="fixed left-4 top-4 z-[80] -translate-y-24 bg-ink px-5 py-3 text-sm text-ivory transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <MotionProvider>
          <Header />
          <main id="main" className="min-h-[70vh] overflow-x-clip">
            {children}
          </main>
          <Footer />
          <CartDrawer />
          <SearchPanel />
          <QuickView />
          <Toaster />
        </MotionProvider>
      </body>
    </html>
  );
}
