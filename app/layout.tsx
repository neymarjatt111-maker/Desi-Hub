import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";
import SiteShell from "@/components/SiteShell";
import { CartProvider } from "@/lib/store/cart-context";
import { WishlistProvider } from "@/lib/store/wishlist-context";
import { ToastProvider } from "@/lib/store/toast-context";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Desi Hub — Making Breakthroughs. Transforming Lives.",
  description:
    "Desi Hub is a premium multi-brand wellness and consumer products company spanning Organic Foods, Ayurveda, Nutraceuticals, Sports Nutrition, and Sustainable Living.",
  keywords: [
    "organic products",
    "ayurvedic products",
    "nutraceuticals",
    "sports nutrition",
    "wellness supplements",
    "eco-friendly household products",
    "functional foods",
    "Desi Hub",
  ],
  openGraph: {
    title: "Desi Hub — Making Breakthroughs. Transforming Lives.",
    description: "Premium wellness and consumer products inspired by nature, tradition, and innovation.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${playfair.variable} ${dmSans.variable}`}>
      <body className="min-h-screen flex flex-col antialiased">
        <CartProvider>
          <WishlistProvider>
            <ToastProvider>
              <SiteShell>{children}</SiteShell>
            </ToastProvider>
          </WishlistProvider>
        </CartProvider>
      </body>
    </html>
  );
}
