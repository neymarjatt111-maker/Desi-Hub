"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Search, Star, Heart, ArrowRight, Leaf, X, Zap, ShoppingBag, ChevronDown } from "lucide-react";
import { products, categories } from "@/lib/store/products";
import { useCart } from "@/lib/store/cart-context";
import { useWishlist } from "@/lib/store/wishlist-context";
import { useToast } from "@/lib/store/toast-context";
import { Product } from "@/lib/store/types";

type SortKey = "featured" | "price-asc" | "price-desc" | "rating" | "newest";

function Stars({ rating, size = 11 }: { rating: number; size?: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`Rating: ${rating} out of 5`}>
      {[1, 2, 3, 4, 5].map((s) => (
        <Star
          key={s}
          size={size}
          className={s <= Math.round(rating) ? "text-[#C9A84C] fill-[#C9A84C]" : "text-[#D8D4CC] fill-[#D8D4CC]"}
        />
      ))}
    </div>
  );
}

function ProductCard({ product }: { product: Product }) {
  const router = useRouter();
  const { addItem, isInCart } = useCart();
  const { toggle, isWishlisted } = useWishlist();
  const { toast } = useToast();
  const inCart = isInCart(product.id);
  const wishlisted = isWishlisted(product.id);

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleAddToCart = () => {
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      brand: product.brand,
      price: product.price,
      emoji: product.emoji,
      variant: product.variant,
    });
    toast("success", "Added to cart!", `${product.name} · ${product.variant}`);
  };

  const handleBuyNow = () => {
    if (!inCart) {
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

  return (
    <div className="group bg-white rounded-3xl border border-[#EDE9E0] overflow-hidden flex flex-col transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_32px_64px_-16px_rgba(26,58,42,0.18)] hover:border-[#C9A84C]/50">
      {/* Image area */}
      <Link href={`/products/${product.slug}`} className="block relative flex-shrink-0">
        <div className="relative h-56 bg-gradient-to-br from-[#FAF8F3] via-[#F5F1E8] to-[#EDE9E0] flex items-center justify-center overflow-hidden">
          {/* Decorative rings (only for emoji products) */}
          {!product.imageUrl && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-40 h-40 rounded-full border border-[#E8E4DC]/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute w-28 h-28 rounded-full border border-[#C9A84C]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            </div>
          )}
          {product.imageUrl ? (
            <Image
              src={product.imageUrl}
              alt={product.name}
              fill
              className="object-contain p-4 transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            />
          ) : (
            <span className="text-8xl transition-transform duration-500 group-hover:scale-110 select-none relative z-10 drop-shadow-sm">
              {product.emoji}
            </span>
          )}

          {/* Top badges */}
          <div className="absolute top-3.5 left-3.5 flex flex-col gap-1.5 z-10">
            {product.badge && (
              <span className="px-2.5 py-1 rounded-full bg-[#1A3A2A] text-[#C9A84C] text-[9px] font-bold tracking-widest uppercase shadow-sm">
                {product.badge}
              </span>
            )}
            {discount > 0 && (
              <span className="px-2.5 py-1 rounded-full bg-[#C9A84C] text-white text-[9px] font-bold shadow-sm">
                {discount}% OFF
              </span>
            )}
          </div>

          {/* Wishlist */}
          <button
            onClick={(e) => { e.preventDefault(); handleWishlist(); }}
            aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
            className={`absolute top-3.5 right-3.5 z-10 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 shadow-sm ${
              wishlisted
                ? "bg-red-50 text-red-500 scale-100"
                : "bg-white/90 backdrop-blur-sm text-[#ABA49C] opacity-0 group-hover:opacity-100 hover:text-red-400 hover:bg-red-50 hover:scale-110"
            }`}
          >
            <Heart size={15} fill={wishlisted ? "currentColor" : "none"} />
          </button>

          {/* Stock ribbon */}
          {product.stock <= 20 && (
            <div className="absolute bottom-0 left-0 right-0 bg-amber-500/90 backdrop-blur-sm py-1.5 text-center">
              <span className="text-[10px] font-bold text-white tracking-wide">Only {product.stock} left</span>
            </div>
          )}
        </div>
      </Link>

      {/* Info */}
      <div className="flex flex-col flex-1 p-5">
        <div className="flex-1">
          <p className="text-[9px] font-bold text-[#C9A84C] tracking-[0.2em] uppercase mb-1.5">
            {product.brand}
          </p>
          <Link href={`/products/${product.slug}`}>
            <h3 className="text-sm font-semibold text-[#1A3A2A] leading-snug mb-1.5 hover:text-[#C9A84C] transition-colors duration-200 line-clamp-2">
              {product.name}
            </h3>
          </Link>
          <p className="text-[11px] text-[#9A9490] mb-3">{product.variant}</p>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-4">
            <Stars rating={product.rating} />
            <span className="text-[11px] text-[#9A9490] font-medium">
              {product.rating} <span className="text-[#C8C4BC]">·</span> {product.reviewCount} reviews
            </span>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-2 mb-5">
            <span className="text-xl font-bold text-[#1A3A2A]" style={{ fontFamily: "var(--font-playfair)" }}>
              ₹{product.price.toLocaleString("en-IN")}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-[#ABA49C] line-through">
                ₹{product.originalPrice.toLocaleString("en-IN")}
              </span>
            )}
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex gap-2">
          <button
            onClick={inCart ? undefined : handleAddToCart}
            aria-label={inCart ? `${product.name} is in your cart` : `Add ${product.name} to cart`}
            className={`flex-1 py-2.5 rounded-2xl text-xs font-bold transition-all duration-300 flex items-center justify-center gap-1.5 border ${
              inCart
                ? "bg-[#EAF5EE] text-[#2D7A4F] border-[#2D7A4F]/20 cursor-default"
                : "border-[#1A3A2A] text-[#1A3A2A] hover:bg-[#1A3A2A] hover:text-white"
            }`}
          >
            <ShoppingBag size={12} />
            {inCart ? "In Cart" : "Add to Cart"}
          </button>
          <button
            onClick={handleBuyNow}
            aria-label={`Buy ${product.name} now`}
            className="flex-1 py-2.5 rounded-2xl text-xs font-bold bg-[#C9A84C] text-white hover:bg-[#A8893C] transition-all duration-300 flex items-center justify-center gap-1.5 btn-pop"
          >
            <Zap size={12} />
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ShopPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [sort, setSort] = useState<SortKey>("featured");
  const [sortOpen, setSortOpen] = useState(false);

  const filtered = useMemo(() => {
    let list = [...products];

    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    if (activeCategory !== "All") {
      list = list.filter((p) => p.category === activeCategory);
    }

    switch (sort) {
      case "price-asc":  list.sort((a, b) => a.price - b.price); break;
      case "price-desc": list.sort((a, b) => b.price - a.price); break;
      case "rating":     list.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount); break;
      case "newest":     list.sort((a, b) => (b.badge === "New" ? 1 : 0) - (a.badge === "New" ? 1 : 0)); break;
      default:           list.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0)); break;
    }

    return list;
  }, [search, activeCategory, sort]);

  const allCategories = ["All", ...categories];
  const sortLabels: Record<SortKey, string> = {
    featured: "Featured",
    rating: "Top Rated",
    "price-asc": "Price: Low → High",
    "price-desc": "Price: High → Low",
    newest: "Newest First",
  };

  return (
    <div className="min-h-screen bg-[#FAF8F3]">

      {/* ── Hero ── */}
      <div className="relative bg-[#1A3A2A] pt-36 pb-20 overflow-hidden">
        {/* Decorative blobs */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#C9A84C]/8 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#2D7A4F]/20 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4 pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-8 h-px bg-[#C9A84C]" />
            <span className="text-[#C9A84C] text-[10px] tracking-[0.35em] uppercase font-bold">Desi Hub Collection</span>
          </div>
          <h1
            className="text-5xl md:text-6xl font-bold text-white mb-4 leading-tight"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Premium Wellness<br />
            <span className="text-[#C9A84C]">Marketplace</span>
          </h1>
          <p className="text-white/50 text-base max-w-lg leading-relaxed">
            {products.length} curated products across {categories.length} categories —
            rooted in ancient wisdom, backed by modern science.
          </p>

          {/* Inline stats */}
          <div className="flex flex-wrap gap-8 mt-10">
            {[
              { value: "9", label: "Brands" },
              { value: "12+", label: "Products" },
              { value: "4.7★", label: "Avg Rating" },
              { value: "₹999+", label: "Free Shipping" },
            ].map(({ value, label }) => (
              <div key={label} className="text-left">
                <div className="text-2xl font-bold text-white" style={{ fontFamily: "var(--font-playfair)" }}>{value}</div>
                <div className="text-[11px] text-white/40 tracking-widest uppercase">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Sticky filter bar ── */}
      <div className="sticky top-[72px] z-30 bg-[#FAF8F3]/95 backdrop-blur-md border-b border-[#E8E4DC] shadow-sm">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-3.5">
          <div className="flex items-center gap-3">

            {/* Search */}
            <div className="relative flex-1 max-w-xs">
              <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#ABA49C]" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products…"
                aria-label="Search products"
                className="w-full pl-9 pr-8 py-2.5 rounded-xl border border-[#E8E4DC] bg-white text-sm text-[#1A3A2A] placeholder:text-[#ABA49C] outline-none focus:border-[#C9A84C] focus:ring-2 focus:ring-[#C9A84C]/15 transition-all"
              />
              {search && (
                <button
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#ABA49C] hover:text-[#1A3A2A] transition-colors"
                >
                  <X size={12} />
                </button>
              )}
            </div>

            {/* Category pills — horizontal scroll */}
            <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-hide flex-1">
              {allCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`flex-shrink-0 px-3.5 py-2 rounded-xl text-[11px] font-semibold whitespace-nowrap transition-all duration-200 ${
                    activeCategory === cat
                      ? "bg-[#1A3A2A] text-white shadow-sm"
                      : "bg-white border border-[#E8E4DC] text-[#6A6A6A] hover:border-[#C9A84C]/50 hover:text-[#1A3A2A]"
                  }`}
                >
                  {cat}
                  {cat !== "All" && (
                    <span className={`ml-1.5 ${activeCategory === cat ? "text-[#C9A84C]" : "text-[#C8C4BC]"}`}>
                      {products.filter((p) => p.category === cat).length}
                    </span>
                  )}
                </button>
              ))}
            </div>

            {/* Sort */}
            <div className="relative flex-shrink-0">
              <button
                onClick={() => setSortOpen(!sortOpen)}
                className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl border border-[#E8E4DC] bg-white text-[11px] font-semibold text-[#3A3A3A] hover:border-[#C9A84C]/50 transition-colors whitespace-nowrap"
              >
                {sortLabels[sort]}
                <ChevronDown size={12} className={`transition-transform ${sortOpen ? "rotate-180" : ""}`} />
              </button>
              {sortOpen && (
                <div className="absolute right-0 top-full mt-1.5 w-48 bg-white rounded-2xl border border-[#E8E4DC] shadow-xl overflow-hidden z-50">
                  {(Object.keys(sortLabels) as SortKey[]).map((key) => (
                    <button
                      key={key}
                      onClick={() => { setSort(key); setSortOpen(false); }}
                      className={`w-full text-left px-4 py-2.5 text-xs font-medium transition-colors ${
                        sort === key
                          ? "bg-[#FAF8F3] text-[#1A3A2A] font-bold"
                          : "text-[#5A5A5A] hover:bg-[#FAF8F3] hover:text-[#1A3A2A]"
                      }`}
                    >
                      {sort === key && <span className="text-[#C9A84C] mr-2">✓</span>}
                      {sortLabels[key]}
                    </button>
                  ))}
                </div>
              )}
            </div>

          </div>
        </div>
      </div>

      {/* ── Grid ── */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-10">

        {/* Results header */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-[#6A6A6A]">
            {filtered.length === 0 ? "No products found" : (
              <>
                Showing <span className="font-semibold text-[#1A3A2A]">{filtered.length}</span> product{filtered.length !== 1 ? "s" : ""}
                {activeCategory !== "All" && (
                  <> in <span className="text-[#C9A84C] font-semibold">{activeCategory}</span></>
                )}
              </>
            )}
          </p>
          {(search || activeCategory !== "All") && (
            <button
              onClick={() => { setSearch(""); setActiveCategory("All"); }}
              className="text-xs text-[#8A8A8A] hover:text-[#1A3A2A] flex items-center gap-1 transition-colors"
            >
              <X size={11} /> Clear filters
            </button>
          )}
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-24 bg-white rounded-3xl border border-[#E8E4DC]">
            <div className="w-16 h-16 rounded-full bg-[#FAF8F3] border border-[#E8E4DC] flex items-center justify-center mx-auto mb-5">
              <Search size={22} className="text-[#C9A84C]" />
            </div>
            <h3 className="text-lg font-bold text-[#1A3A2A] mb-2" style={{ fontFamily: "var(--font-playfair)" }}>
              No products found
            </h3>
            <p className="text-sm text-[#8A8A8A] mb-6">Try a different search term or category</p>
            <button
              onClick={() => { setSearch(""); setActiveCategory("All"); }}
              className="px-6 py-2.5 bg-[#1A3A2A] text-white text-sm font-semibold rounded-xl hover:bg-[#2D5A3D] transition-colors"
            >
              View all products
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}

        {/* Free shipping nudge band */}
        <div className="mt-10 rounded-2xl bg-white border border-[#E8E4DC] px-6 py-4 flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-[#EAF5EE] flex items-center justify-center flex-shrink-0">
            <Leaf size={14} className="text-[#2D7A4F]" />
          </div>
          <p className="text-sm text-[#4A6A5A]">
            <span className="font-semibold text-[#1A3A2A]">Free shipping</span> on orders above ₹999 — Pan-India delivery in 5–7 business days.
          </p>
        </div>

        {/* Bottom CTA */}
        <div className="mt-6 rounded-3xl bg-[#1A3A2A] overflow-hidden relative">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 right-0 w-72 h-72 bg-[#C9A84C]/8 rounded-full blur-3xl translate-x-1/3 -translate-y-1/3" />
          </div>
          <div className="relative px-10 py-12 flex flex-col sm:flex-row items-center justify-between gap-8">
            <div>
              <p className="text-[#C9A84C] text-[10px] tracking-[0.3em] uppercase font-bold mb-2">Expert Guidance</p>
              <h2
                className="text-2xl font-bold text-white mb-2"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Can&apos;t find what you&apos;re looking for?
              </h2>
              <p className="text-white/50 text-sm max-w-sm">
                Our wellness experts are here to help you find the right product for your health goals.
              </p>
            </div>
            <Link
              href="/contact"
              className="flex-shrink-0 btn-pop btn-glow-gold inline-flex items-center gap-2.5 px-8 py-4 bg-[#C9A84C] text-white font-bold rounded-2xl hover:bg-[#A8893C] transition-colors whitespace-nowrap"
            >
              Talk to a Wellness Expert
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>

      {/* Close sort dropdown on outside click */}
      {sortOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setSortOpen(false)}
          aria-hidden="true"
        />
      )}
    </div>
  );
}
