import type { Metadata } from "next";
import CheckoutClient from "@/components/checkout/CheckoutClient";

export const metadata: Metadata = {
  title: "Secure Checkout — Desi Hub",
  description: "Complete your Desi Hub wellness order securely.",
};

export default function CheckoutPage() {
  return <CheckoutClient />;
}
