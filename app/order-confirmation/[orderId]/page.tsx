"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Package, Truck, Star, ArrowRight, ShoppingBag, Leaf, Phone } from "lucide-react";
import { Suspense } from "react";

function ConfirmationContent() {
  const params = useSearchParams();
  const orderId    = params.get("orderId")    || `DH${Date.now().toString().slice(-8)}`;
  const total      = params.get("total")      || "0";
  const email      = params.get("email")      || "your email";
  const city       = params.get("city")       || "";
  const payMethod  = params.get("payMethod")  || "Card";

  const deliveryDates = (() => {
    const fmt = (d: Date) => d.toLocaleDateString("en-IN", { month: "short", day: "numeric" });
    const d1 = new Date(); d1.setDate(d1.getDate() + 5);
    const d2 = new Date(); d2.setDate(d2.getDate() + 7);
    return `${fmt(d1)} – ${fmt(d2)}`;
  })();

  return (
    <div className="min-h-screen bg-[#FAF8F3] pt-28 pb-16">
      <div className="max-w-2xl mx-auto px-6 lg:px-8">

        {/* Success card */}
        <div className="bg-white rounded-3xl border border-[#E8E4DC] overflow-hidden shadow-xl text-center">

          {/* Top strip */}
          <div className="bg-[#1A3A2A] px-8 py-8">
            <div className="relative mx-auto w-20 h-20 mb-5">
              <div className="absolute inset-0 rounded-full bg-[#C9A84C]/20 animate-ping" style={{ animationDuration: "2s" }} />
              <div className="absolute inset-0 rounded-full bg-[#C9A84C]/10" />
              <div className="absolute inset-0 flex items-center justify-center">
                <CheckCircle2 size={44} className="text-[#C9A84C]" strokeWidth={1.5} />
              </div>
            </div>
            <h1
              className="text-2xl font-bold text-white mb-2"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Order Placed Successfully!
            </h1>
            <p className="text-white/60 text-sm">
              A confirmation has been sent to <span className="text-white font-medium">{email}</span>
            </p>
          </div>

          {/* Order details */}
          <div className="px-8 py-6">
            <div className="bg-[#FAF8F3] rounded-2xl p-5 mb-6 text-left border border-[#E8E4DC]">
              {[
                { label: "Order ID", value: orderId, mono: true },
                { label: "Amount Paid", value: `₹${parseInt(total, 10).toLocaleString("en-IN")}` },
                { label: "Payment", value: payMethod },
                { label: "Estimated Delivery", value: deliveryDates, green: true },
                ...(city ? [{ label: "Shipping To", value: city }] : []),
              ].map(({ label, value, mono, green }) => (
                <div key={label} className="flex justify-between items-center py-2.5 border-b border-[#EEE9E0] last:border-0">
                  <span className="text-xs text-[#8A8A8A]">{label}</span>
                  <span
                    className={`text-sm font-semibold ${mono ? "font-mono text-xs text-[#5A5A5A]" : ""} ${green ? "text-[#2D7A4F]" : "text-[#1A3A2A]"}`}
                  >
                    {value}
                  </span>
                </div>
              ))}
            </div>

            {/* Tracking timeline */}
            <div className="mb-6">
              <p className="text-xs font-bold text-[#5A5A5A] uppercase tracking-widest mb-4 text-left">Order Status</p>
              <div className="flex items-center gap-0">
                {[
                  { icon: CheckCircle2, label: "Confirmed", done: true },
                  { icon: Package, label: "Processing", done: false },
                  { icon: Truck, label: "Shipped", done: false },
                  { icon: Star, label: "Delivered", done: false },
                ].map(({ icon: Icon, label, done }, i, arr) => (
                  <div key={label} className="flex items-center flex-1">
                    <div className="flex flex-col items-center flex-shrink-0">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${done ? "bg-[#1A3A2A]" : "bg-[#E8E4DC]"}`}>
                        <Icon size={14} className={done ? "text-[#C9A84C]" : "text-[#ABA49C]"} />
                      </div>
                      <span className={`text-[9px] font-semibold mt-1 ${done ? "text-[#1A3A2A]" : "text-[#ABA49C]"}`}>
                        {label}
                      </span>
                    </div>
                    {i < arr.length - 1 && (
                      <div className={`flex-1 h-px mx-1 ${done ? "bg-[#1A3A2A]" : "bg-[#E8E4DC]"}`} />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Wellness tip */}
            <div className="flex items-start gap-3 bg-[#F2F8F4] rounded-2xl px-5 py-4 mb-6 text-left">
              <Leaf size={16} className="text-[#2D7A4F] flex-shrink-0 mt-0.5" />
              <p className="text-xs text-[#4A6A5A] leading-relaxed">
                <span className="font-semibold">Wellness tip:</span>{" "}
                Store your Desi Hub supplements in a cool, dry place away from direct sunlight for maximum potency and shelf life.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <Link
                href="/shop"
                className="flex-1 btn-pop btn-glow-gold flex items-center justify-center gap-2 py-3.5 bg-[#C9A84C] text-white font-bold rounded-2xl hover:bg-[#A8893C] text-sm"
              >
                <ShoppingBag size={16} />
                Continue Shopping
              </Link>
              <Link
                href="/account"
                className="flex-1 btn-pop btn-glow-forest flex items-center justify-center gap-2 py-3.5 bg-[#1A3A2A] text-white font-bold rounded-2xl hover:bg-[#2D5A3D] text-sm"
              >
                Track Order
                <ArrowRight size={16} />
              </Link>
            </div>

            {/* Support */}
            <div className="flex items-center justify-center gap-2 text-xs text-[#8A8A8A]">
              <Phone size={12} className="text-[#C9A84C]" />
              <span>Questions? Call</span>
              <a href="tel:+919888999110" className="font-semibold text-[#1A3A2A] hover:text-[#C9A84C] transition-colors">
                +91 98889 99110
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function OrderConfirmationPage() {
  return (
    <Suspense>
      <ConfirmationContent />
    </Suspense>
  );
}
