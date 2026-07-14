"use client";

import { usePathname } from "next/navigation";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

export default function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isCheckout = pathname?.startsWith("/checkout");

  return (
    <>
      {!isCheckout && <Navigation />}
      <main className="flex-1">{children}</main>
      {!isCheckout && <Footer />}
    </>
  );
}
