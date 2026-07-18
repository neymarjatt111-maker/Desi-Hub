"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Star, ShoppingCart, Zap, Heart, Shield, Truck, RotateCcw,
  ChevronRight, Check, Plus, Minus, ChevronDown, ChevronUp,
  Package, Phone,
} from "lucide-react";
import { Product } from "@/lib/store/types";
import { useCart } from "@/lib/store/cart-context";
import { useWishlist } from "@/lib/store/wishlist-context";
import { useToast } from "@/lib/store/toast-context";
import { products } from "@/lib/store/products";
import { useRouter } from "next/navigation";

type Tab = "description" | "benefits" | "specs" | "reviews";

function Stars({ rating, size = 14 }: { rating: number; size?: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((s) => (
        <Star
          key={s}
          size={size}
          className={s <= Math.round(rating) ? "text-[#C9A84C] fill-[#C9A84C]" : "text-[#D8D4CC]"}
        />
      ))}
    </div>
  );
}

export default function ProductDetailClient({ product }: { product: Product }) {
  const router = useRouter();
  const { addItem, isInCart } = useCart();
  const { toggle, isWishlisted } = useWishlist();
  const { toast } = useToast();
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState<Tab>("description");
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  const inCart = isInCart(product.id);
  const wishlisted = isWishlisted(product.id);
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  const handleAddToCart = () => {
    for (let i = 0; i < qty; i++) {
      addItem({
        productId: product.id,
        slug: product.slug,
        name: product.name,
        brand: product.brand,
        price: product.price,
        emoji: product.emoji,
        variant: product.variant,
      });
    }
    toast("success", "Added to cart!", `${qty}× ${product.name}`);
  };

  const handleBuyNow = () => {
    handleAddToCart();
    router.push("/checkout");
  };

  const handleWishlist = () => {
    toggle({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      brand: product.brand,
      price: product.price,
      emoji: product.emoji,
    });
    toast(
      wishlisted ? "info" : "success",
      wishlisted ? "Removed from wishlist" : "Saved to wishlist",
      product.name
    );
  };

  const tabs: { key: Tab; label: string }[] = [
    { key: "description", label: "Description" },
    { key: "benefits", label: "Benefits" },
    { key: "specs", label: "Specifications" },
    { key: "reviews", label: `Reviews (${product.reviewCount})` },
  ];

  const faqs = [
    { q: "Is this product authentic and lab-tested?", a: "All Desi Hub products are sourced directly from brand partners and undergo third-party quality testing. Lab reports are available on our Lab Reports page." },
    { q: "How long does delivery take?", a: "Standard delivery takes 5–7 business days across India. Express delivery (2–3 days) is available for select pin codes at checkout." },
    { q: "What is the return policy?", a: "We offer a 30-day money-back guarantee on all products. If you are not satisfied, contact our support team for a hassle-free return." },
    { q: "Can I use multiple products together?", a: "Yes, most of our products are designed to complement each other. Our wellness experts can create a personalised stack for your goals — reach out via the Contact page." },
  ];

  return (
    <div className="min-h-screen bg-[#FAF8F3]">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-[#E8E4DC] pt-24 pb-3">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#8A8A8A]">
            <Link href="/" className="hover:text-[#1A3A2A] transition-colors">Home</Link>
            <ChevronRight size={12} />
            <Link href="/shop" className="hover:text-[#1A3A2A] transition-colors">Shop</Link>
            <ChevronRight size={12} />
            <span className="text-[#1A3A2A] font-medium truncate max-w-[200px]">{product.name}</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-10">
        {/* Main product block */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Left — product visual */}
          <div className="space-y-4">
            <div className="aspect-square bg-white rounded-3xl flex items-center justify-center relative overflow-hidden border border-[#E8E4DC] shadow-sm">
              {product.imageUrl ? (
                <Image
                  src={product.imageUrl}
                  alt={product.name}
                  fill
                  className="object-contain p-8"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                />
              ) : (
                <>
                  <div className="absolute inset-0 bg-gradient-to-br from-[#FAF8F3] to-[#EDE9E0]" />
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,168,76,0.12),transparent_65%)]" />
                  <span className="relative z-10 text-[120px] select-none drop-shadow-md">{product.emoji}</span>
                </>
              )}
              {product.badge && (
                <div className="absolute top-5 left-5 px-3 py-1.5 rounded-full bg-[#1A3A2A] text-[#C9A84C] text-xs font-bold z-10">
                  {product.badge}
                </div>
              )}
              {discount > 0 && (
                <div className="absolute top-5 right-5 px-3 py-1.5 rounded-full bg-[#C9A84C] text-white text-xs font-bold z-10">
                  -{discount}%
                </div>
              )}
            </div>

            {/* Trust badges row */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { icon: Shield, label: "100% Authentic" },
                { icon: RotateCcw, label: "30-Day Returns" },
                { icon: Truck, label: "Free Shipping ₹999+" },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex flex-col items-center gap-1.5 bg-white border border-[#E8E4DC] rounded-xl py-3 px-2 text-center">
                  <Icon size={16} className="text-[#C9A84C]" />
                  <span className="text-[10px] text-[#5A5A5A] font-medium leading-tight">{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right — product info */}
          <div>
            <p className="text-[11px] font-bold text-[#C9A84C] tracking-[0.2em] uppercase mb-2">
              {product.brand} · {product.category}
            </p>
            <h1
              className="text-3xl md:text-4xl font-bold text-[#1A3A2A] leading-tight mb-4"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              {product.name}
            </h1>
            <p className="text-sm text-[#6A6A6A] mb-1">{product.variant}</p>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-6">
              <Stars rating={product.rating} size={16} />
              <span className="text-sm font-semibold text-[#1A3A2A]">{product.rating}</span>
              <span className="text-sm text-[#8A8A8A]">({product.reviewCount.toLocaleString("en-IN")} reviews)</span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3 mb-6">
              <span className="text-4xl font-bold text-[#1A3A2A]">
                ₹{product.price.toLocaleString("en-IN")}
              </span>
              {product.originalPrice && (
                <>
                  <span className="text-lg text-[#ABA49C] line-through">
                    ₹{product.originalPrice.toLocaleString("en-IN")}
                  </span>
                  <span className="text-sm font-bold text-[#2D7A4F] bg-[#EAF5EE] px-2.5 py-1 rounded-full">
                    {discount}% OFF
                  </span>
                </>
              )}
            </div>

            {/* Stock */}
            <div className="flex items-center gap-2 mb-6">
              {product.stock > 20 ? (
                <>
                  <div className="w-2 h-2 rounded-full bg-[#2D7A4F]" />
                  <span className="text-sm text-[#2D7A4F] font-medium">In Stock</span>
                </>
              ) : (
                <>
                  <div className="w-2 h-2 rounded-full bg-amber-500" />
                  <span className="text-sm text-amber-600 font-medium">Only {product.stock} left in stock</span>
                </>
              )}
            </div>

            {/* Qty selector */}
            <div className="flex items-center gap-4 mb-6">
              <label className="text-sm font-semibold text-[#5A5A5A]">Qty:</label>
              <div className="flex items-center rounded-xl border border-[#E8E4DC] bg-white overflow-hidden">
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-10 h-10 flex items-center justify-center text-[#1A3A2A] hover:bg-[#FAF8F3] transition-colors"
                >
                  <Minus size={14} />
                </button>
                <span className="w-10 text-center text-sm font-bold text-[#1A3A2A]" aria-label={`Quantity: ${qty}`}>
                  {qty}
                </span>
                <button
                  onClick={() => setQty((q) => Math.min(product.stock, q + 1))}
                  aria-label="Increase quantity"
                  className="w-10 h-10 flex items-center justify-center text-[#1A3A2A] hover:bg-[#FAF8F3] transition-colors"
                >
                  <Plus size={14} />
                </button>
              </div>
              <span className="text-sm text-[#8A8A8A]">
                Total: ₹{(product.price * qty).toLocaleString("en-IN")}
              </span>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 mb-5">
              <button
                onClick={inCart ? undefined : handleAddToCart}
                aria-label={inCart ? `${product.name} is already in cart` : "Add to cart"}
                className={`flex-1 py-4 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 transition-all duration-200 ${
                  inCart
                    ? "bg-[#EAF5EE] text-[#2D7A4F] cursor-default"
                    : "btn-pop btn-glow-forest bg-[#1A3A2A] text-white hover:bg-[#2D5A3D]"
                }`}
              >
                <ShoppingCart size={16} />
                {inCart ? "In Cart" : "Add to Cart"}
              </button>
              <button
                onClick={handleBuyNow}
                className="flex-1 py-4 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 btn-pop btn-glow-gold bg-[#C9A84C] text-white hover:bg-[#A8893C] transition-all"
              >
                <Zap size={16} />
                Buy Now
              </button>
            </div>

            {/* Wishlist */}
            <button
              onClick={handleWishlist}
              className={`flex items-center gap-2 text-sm font-medium transition-colors mb-8 ${
                wishlisted ? "text-red-500" : "text-[#8A8A8A] hover:text-red-400"
              }`}
            >
              <Heart size={15} fill={wishlisted ? "currentColor" : "none"} />
              {wishlisted ? "Saved to wishlist" : "Add to wishlist"}
            </button>

            {/* Delivery note */}
            <div className="p-4 rounded-xl bg-[#F2F8F4] border border-[#C9DFD1] flex items-start gap-3">
              <Package size={16} className="text-[#2D7A4F] flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-[#1A3A2A]">
                  Estimated delivery: 5–7 business days
                </p>
                <p className="text-xs text-[#5A7A6A] mt-0.5">
                  Free shipping on orders above ₹999 · Pan-India delivery
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-2xl border border-[#E8E4DC] mb-10">
          <div className="flex border-b border-[#E8E4DC] overflow-x-auto">
            {tabs.map(({ key, label }) => (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`px-6 py-4 text-sm font-semibold whitespace-nowrap transition-colors border-b-2 -mb-px ${
                  activeTab === key
                    ? "border-[#C9A84C] text-[#1A3A2A]"
                    : "border-transparent text-[#8A8A8A] hover:text-[#1A3A2A]"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="p-6 lg:p-8">
            {activeTab === "description" && (
              <p className="text-[#3A3A3A] leading-relaxed text-base max-w-3xl">{product.description}</p>
            )}
            {activeTab === "benefits" && (
              <ul className="space-y-3 max-w-2xl">
                {product.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-[#EAF5EE] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check size={11} className="text-[#2D7A4F]" />
                    </div>
                    <span className="text-[#3A3A3A] text-sm leading-relaxed">{b}</span>
                  </li>
                ))}
              </ul>
            )}
            {activeTab === "specs" && (
              <div className="max-w-2xl">
                {product.specs.map(({ label, value }, i) => (
                  <div key={label} className={`flex py-3 ${i < product.specs.length - 1 ? "border-b border-[#F5F2ED]" : ""}`}>
                    <span className="w-44 text-xs font-semibold text-[#8A8A8A] uppercase tracking-wider flex-shrink-0">
                      {label}
                    </span>
                    <span className="text-sm text-[#1A3A2A] font-medium">{value}</span>
                  </div>
                ))}
              </div>
            )}
            {activeTab === "reviews" && (
              <div className="space-y-6 max-w-2xl">
                {/* Summary */}
                <div className="flex items-center gap-6 pb-6 border-b border-[#E8E4DC]">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-[#1A3A2A] mb-1">{product.rating}</div>
                    <Stars rating={product.rating} size={16} />
                    <div className="text-xs text-[#8A8A8A] mt-1">{product.reviewCount} reviews</div>
                  </div>
                  <div className="flex-1 space-y-1.5">
                    {[5, 4, 3, 2, 1].map((star) => (
                      <div key={star} className="flex items-center gap-2">
                        <span className="text-xs text-[#8A8A8A] w-4">{star}</span>
                        <Star size={10} className="text-[#C9A84C] fill-[#C9A84C]" />
                        <div className="flex-1 h-1.5 rounded-full bg-[#F0EDE4] overflow-hidden">
                          <div
                            className="h-full bg-[#C9A84C] rounded-full"
                            style={{ width: star === 5 ? "72%" : star === 4 ? "18%" : star === 3 ? "7%" : "2%" }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                {/* Individual reviews */}
                {product.reviews.map((r) => (
                  <div key={r.id} className="pb-6 border-b border-[#F5F2ED] last:border-0">
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-semibold text-[#1A3A2A]">{r.name}</span>
                          {r.verified && (
                            <span className="flex items-center gap-1 text-[10px] text-[#2D7A4F] font-medium">
                              <Check size={9} className="text-[#2D7A4F]" /> Verified
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-[#8A8A8A]">{r.location}</p>
                      </div>
                      <span className="text-xs text-[#ABA49C] flex-shrink-0">
                        {new Date(r.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                      </span>
                    </div>
                    <Stars rating={r.rating} size={13} />
                    <p className="text-sm text-[#3A3A3A] leading-relaxed mt-2">{r.text}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* FAQ */}
        <div className="bg-white rounded-2xl border border-[#E8E4DC] mb-10">
          <div className="px-6 lg:px-8 py-6 border-b border-[#E8E4DC]">
            <h2 className="text-xl font-bold text-[#1A3A2A]" style={{ fontFamily: "var(--font-playfair)" }}>
              Frequently Asked Questions
            </h2>
          </div>
          <div className="divide-y divide-[#F5F2ED]">
            {faqs.map((faq, i) => (
              <div key={i}>
                <button
                  onClick={() => setExpandedFaq(expandedFaq === i ? null : i)}
                  aria-expanded={expandedFaq === i}
                  className="w-full flex items-start justify-between gap-4 px-6 lg:px-8 py-5 text-left hover:bg-[#FAF8F3] transition-colors"
                >
                  <span className="text-sm font-semibold text-[#1A3A2A] leading-snug">{faq.q}</span>
                  {expandedFaq === i ? (
                    <ChevronUp size={16} className="text-[#C9A84C] flex-shrink-0 mt-0.5" />
                  ) : (
                    <ChevronDown size={16} className="text-[#8A8A8A] flex-shrink-0 mt-0.5" />
                  )}
                </button>
                {expandedFaq === i && (
                  <p className="px-6 lg:px-8 pb-5 text-sm text-[#5A5A5A] leading-relaxed">{faq.a}</p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Related products */}
        {related.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-[#1A3A2A]" style={{ fontFamily: "var(--font-playfair)" }}>
                More in {product.category}
              </h2>
              <Link href="/shop" className="text-sm font-semibold text-[#C9A84C] hover:underline flex items-center gap-1">
                View all <ChevronRight size={14} />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {related.map((p) => (
                <Link
                  key={p.id}
                  href={`/products/${p.slug}`}
                  className="group bg-white rounded-2xl border border-[#E8E4DC] p-5 flex items-start gap-4 hover:border-[#C9A84C]/40 hover:shadow-lg transition-all duration-300"
                >
                  <div className="w-16 h-16 rounded-xl bg-[#FAF8F3] flex items-center justify-center text-3xl flex-shrink-0">
                    {p.emoji}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] font-bold text-[#C9A84C] uppercase tracking-wider mb-1">{p.brand}</p>
                    <p className="text-sm font-semibold text-[#1A3A2A] leading-snug group-hover:text-[#C9A84C] transition-colors line-clamp-2">
                      {p.name}
                    </p>
                    <p className="text-sm font-bold text-[#1A3A2A] mt-1.5">₹{p.price.toLocaleString("en-IN")}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Need help */}
        <div className="mt-10 flex items-center justify-center gap-2 text-sm text-[#8A8A8A]">
          <Phone size={14} className="text-[#C9A84C]" />
          <span>Need help? Call us at</span>
          <a href="tel:+919888999110" className="font-semibold text-[#1A3A2A] hover:text-[#C9A84C] transition-colors">
            +91 98889 99110
          </a>
        </div>
      </div>
    </div>
  );
}
