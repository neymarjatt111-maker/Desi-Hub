"use client";

import Link from "next/link";
import { useCart } from "@/lib/store/cart-context";
import { useToast } from "@/lib/store/toast-context";
import {
  ShoppingCart, Plus, Minus, X, Tag, Truck, ArrowRight,
  ShoppingBag, Check, AlertCircle, Leaf,
} from "lucide-react";
import { useState } from "react";
import { useWishlist } from "@/lib/store/wishlist-context";

export default function CartPage() {
  const { items, subtotal, itemCount, updateQty, removeItem, hydrated } = useCart();
  const { addItem: addToWishlist } = useWishlist();
  const { toast } = useToast();
  const [discountCode, setDiscountCode] = useState("");
  const [discountApplied, setDiscountApplied] = useState(false);
  const [discountError, setDiscountError] = useState("");

  const shipping = subtotal >= 999 ? 0 : 99;
  const tax = Math.round(subtotal * 0.05);
  const discount = discountApplied ? Math.round(subtotal * 0.1) : 0;
  const total = subtotal + shipping + tax - discount;

  const applyDiscount = () => {
    if (discountCode.trim().toUpperCase() === "WELLNESS10") {
      setDiscountApplied(true);
      setDiscountError("");
      toast("success", "Promo applied!", "10% discount — save ₹" + Math.round(subtotal * 0.1).toLocaleString("en-IN"));
    } else {
      setDiscountApplied(false);
      setDiscountError("Invalid code. Try WELLNESS10");
    }
  };

  const handleRemove = (productId: string, name: string) => {
    removeItem(productId);
    toast("info", "Removed from cart", name);
  };

  const handleSaveForLater = (item: typeof items[0]) => {
    addToWishlist({
      productId: item.productId,
      slug: item.slug,
      name: item.name,
      brand: item.brand,
      price: item.price,
      emoji: item.emoji,
    });
    removeItem(item.productId);
    toast("success", "Saved to wishlist", item.name);
  };

  if (!hydrated) {
    return (
      <div className="min-h-screen bg-[#FAF8F3] pt-32">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <div className="animate-pulse space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-24 bg-[#E8E4DC] rounded-2xl" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-[#FAF8F3] pt-32 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-6">
          <div className="w-24 h-24 rounded-full bg-[#E8E4DC] flex items-center justify-center mx-auto mb-6">
            <ShoppingCart size={36} className="text-[#ABA49C]" strokeWidth={1.5} />
          </div>
          <h1
            className="text-3xl font-bold text-[#1A3A2A] mb-3"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Your cart is empty
          </h1>
          <p className="text-[#6A6A6A] mb-8 leading-relaxed">
            Discover our premium wellness collection and find products crafted for your health journey.
          </p>
          <Link
            href="/shop"
            className="btn-pop btn-glow-gold inline-flex items-center gap-2 px-8 py-4 bg-[#C9A84C] text-white font-semibold rounded-full hover:bg-[#A8893C]"
          >
            <ShoppingBag size={18} />
            Start Shopping
          </Link>
          <div className="mt-8 flex items-center justify-center gap-2 text-xs text-[#8A8A8A]">
            <Leaf size={12} className="text-[#C9A84C]" />
            <span>Free shipping on orders above ₹999</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF8F3] pt-28">
      <div className="max-w-5xl mx-auto px-6 lg:px-8 py-10">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <h1
            className="text-3xl font-bold text-[#1A3A2A]"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Your Cart
          </h1>
          <span className="px-3 py-1 rounded-full bg-[#1A3A2A] text-[#C9A84C] text-sm font-semibold">
            {itemCount} {itemCount === 1 ? "item" : "items"}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-6 items-start">
          {/* Cart items */}
          <div className="space-y-3">
            {items.map((item) => (
              <div
                key={item.productId}
                className="bg-white rounded-2xl border border-[#E8E4DC] p-5 flex items-start gap-4"
              >
                {/* Product image */}
                <Link href={`/products/${item.slug}`} className="flex-shrink-0">
                  <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-[#FAF8F3] to-[#EDE9E0] flex items-center justify-center text-4xl border border-[#E8E4DC] hover:border-[#C9A84C]/40 transition-colors">
                    {item.emoji}
                  </div>
                </Link>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-[10px] font-bold text-[#C9A84C] uppercase tracking-wider mb-0.5">
                        {item.brand}
                      </p>
                      <Link href={`/products/${item.slug}`}>
                        <h3 className="text-sm font-semibold text-[#1A3A2A] leading-snug hover:text-[#C9A84C] transition-colors">
                          {item.name}
                        </h3>
                      </Link>
                      <p className="text-xs text-[#8A8A8A] mt-0.5">{item.variant}</p>
                    </div>
                    <button
                      onClick={() => handleRemove(item.productId, item.name)}
                      aria-label={`Remove ${item.name} from cart`}
                      className="p-1.5 rounded-lg text-[#ABA49C] hover:text-red-400 hover:bg-red-50 transition-colors flex-shrink-0"
                    >
                      <X size={14} />
                    </button>
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    {/* Qty control */}
                    <div className="flex items-center rounded-xl border border-[#E8E4DC] bg-[#FAF8F3] overflow-hidden">
                      <button
                        onClick={() => updateQty(item.productId, item.qty - 1)}
                        aria-label="Decrease quantity"
                        className="w-9 h-9 flex items-center justify-center text-[#1A3A2A] hover:bg-[#E8E4DC] transition-colors"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="w-9 text-center text-sm font-bold text-[#1A3A2A]">{item.qty}</span>
                      <button
                        onClick={() => updateQty(item.productId, item.qty + 1)}
                        aria-label="Increase quantity"
                        className="w-9 h-9 flex items-center justify-center text-[#1A3A2A] hover:bg-[#E8E4DC] transition-colors"
                      >
                        <Plus size={12} />
                      </button>
                    </div>

                    <div className="text-right">
                      <p className="text-base font-bold text-[#1A3A2A]">
                        ₹{(item.price * item.qty).toLocaleString("en-IN")}
                      </p>
                      {item.qty > 1 && (
                        <p className="text-[11px] text-[#8A8A8A]">
                          ₹{item.price.toLocaleString("en-IN")} each
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Save for later */}
                  <button
                    onClick={() => handleSaveForLater(item)}
                    className="mt-2 text-xs text-[#8A8A8A] hover:text-[#C9A84C] transition-colors font-medium"
                  >
                    Save for later
                  </button>
                </div>
              </div>
            ))}

            {/* Free shipping nudge */}
            {subtotal < 999 && (
              <div className="flex items-center gap-3 px-5 py-4 bg-[#FDF9F0] rounded-2xl border border-[#C9A84C]/20">
                <Truck size={16} className="text-[#C9A84C] flex-shrink-0" />
                <div className="flex-1">
                  <p className="text-sm text-[#5A4A1A]">
                    Add <span className="font-bold">₹{(999 - subtotal).toLocaleString("en-IN")}</span> more for <span className="font-bold text-[#2D7A4F]">FREE shipping</span>
                  </p>
                  <div className="mt-2 h-1.5 rounded-full bg-[#E8E4DC] overflow-hidden">
                    <div
                      className="h-full bg-[#C9A84C] rounded-full transition-all duration-500"
                      style={{ width: `${Math.min(100, (subtotal / 999) * 100)}%` }}
                    />
                  </div>
                </div>
              </div>
            )}

            <Link
              href="/shop"
              className="flex items-center gap-2 text-sm font-medium text-[#6A6A6A] hover:text-[#1A3A2A] transition-colors mt-2"
            >
              ← Continue Shopping
            </Link>
          </div>

          {/* Order summary sidebar */}
          <div className="sticky top-24 space-y-4">
            <div className="bg-white rounded-2xl border border-[#E8E4DC] overflow-hidden">
              <div className="px-6 py-4 bg-[#FAF8F3] border-b border-[#E8E4DC]">
                <h2 className="font-bold text-[#1A3A2A]" style={{ fontFamily: "var(--font-playfair)" }}>
                  Order Summary
                </h2>
              </div>

              {/* Promo code */}
              <div className="px-6 pt-5 pb-0">
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag size={13} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8A8A8A]" />
                    <input
                      type="text"
                      value={discountCode}
                      onChange={(e) => { setDiscountCode(e.target.value.toUpperCase()); setDiscountError(""); }}
                      placeholder="Promo code"
                      aria-label="Promo code"
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-[#E8E4DC] bg-white text-sm outline-none focus:border-[#C9A84C] focus:ring-2 focus:ring-[#C9A84C]/15 transition-all"
                    />
                  </div>
                  <button
                    onClick={applyDiscount}
                    className="px-4 py-2.5 rounded-xl bg-[#1A3A2A] text-white text-sm font-semibold hover:bg-[#2D5A3D] transition-colors"
                  >
                    Apply
                  </button>
                </div>
                {discountApplied && (
                  <p className="text-[#2D7A4F] text-xs mt-2 flex items-center gap-1 font-medium">
                    <Check size={11} /> 10% discount applied
                  </p>
                )}
                {discountError && (
                  <p className="text-red-500 text-xs mt-2 flex items-center gap-1">
                    <AlertCircle size={11} /> {discountError}
                  </p>
                )}
              </div>

              {/* Pricing breakdown */}
              <div className="px-6 py-5 space-y-3">
                {[
                  { label: "Subtotal", value: `₹${subtotal.toLocaleString("en-IN")}` },
                  { label: "Shipping", value: shipping === 0 ? "FREE" : `₹${shipping}`, green: shipping === 0 },
                  { label: "GST (5%)", value: `₹${tax.toLocaleString("en-IN")}` },
                ].map(({ label, value, green }) => (
                  <div key={label} className="flex justify-between text-sm text-[#6A6A6A]">
                    <span>{label}</span>
                    <span className={green ? "text-[#2D7A4F] font-semibold" : ""}>{value}</span>
                  </div>
                ))}
                {discountApplied && (
                  <div className="flex justify-between text-sm font-medium text-[#2D7A4F]">
                    <span>Discount (WELLNESS10)</span>
                    <span>−₹{discount.toLocaleString("en-IN")}</span>
                  </div>
                )}
                <div className="pt-3 border-t border-[#E8E4DC] flex justify-between items-end">
                  <span className="font-bold text-[#1A3A2A]">Total</span>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-[#1A3A2A]">₹{total.toLocaleString("en-IN")}</p>
                    <p className="text-[11px] text-[#8A8A8A]">Incl. all taxes</p>
                  </div>
                </div>
              </div>

              {/* Checkout button */}
              <div className="px-6 pb-6">
                <Link
                  href="/checkout"
                  className="btn-pop btn-glow-gold flex items-center justify-center gap-2 w-full py-4 bg-[#C9A84C] text-white font-bold rounded-2xl hover:bg-[#A8893C] text-base"
                >
                  Proceed to Checkout
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>

            {/* Trust row */}
            <div className="grid grid-cols-2 gap-2">
              {[
                { icon: "🔒", label: "SSL Secured" },
                { icon: "↩️", label: "30-Day Returns" },
                { icon: "✅", label: "100% Authentic" },
                { icon: "📦", label: "Safe Packaging" },
              ].map(({ icon, label }) => (
                <div key={label} className="flex items-center gap-2 bg-white rounded-xl px-3 py-2.5 border border-[#E8E4DC]">
                  <span className="text-sm">{icon}</span>
                  <span className="text-[10px] text-[#5A5A5A] font-medium">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
