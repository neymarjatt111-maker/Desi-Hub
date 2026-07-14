"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown, ShoppingCart } from "lucide-react";
import { useCart } from "@/lib/store/cart-context";

const brands = [
  { name: "DaMaulik Organic", slug: "damaulik-organic", theme: "Organic Foods & Spices" },
  { name: "Herbs & Hills", slug: "herbs-hills", theme: "Ayurvedic Wellness" },
  { name: "DaRiv9", slug: "dariv9", theme: "Eco Home Care" },
  { name: "Sages & Seas", slug: "sages-seas", theme: "Botanical Wellness" },
  { name: "Rootin", slug: "rootin", theme: "Digestive Wellness" },
  { name: "BE Nutrition", slug: "be-nutrition", theme: "Sports Nutrition" },
  { name: "Energie9 Pro", slug: "energie9-pro", theme: "Performance Nutrition" },
  { name: "Riv9", slug: "riv9", theme: "Advanced Wellness" },
  { name: "F-Armour", slug: "f-armour", theme: "Immunity & Protection" },
];

const navLinks = [
  { label: "About", href: "/about" },
  { label: "Shop", href: "/shop" },
  { label: "Brands", href: "/brands", dropdown: true },
  { label: "Media", href: "/media" },
  { label: "Lab Reports", href: "/lab-reports" },
  { label: "Contact", href: "/contact" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [brandsOpen, setBrandsOpen] = useState(false);
  const { itemCount, hydrated } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-white/97 backdrop-blur-md shadow-sm border-b border-[#E8E4DC]"
            : "bg-white/90 backdrop-blur-md border-b border-[#E8E4DC]/60"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-full bg-[#1A3A2A] flex items-center justify-center">
                <span className="text-[#C9A84C] font-bold text-sm" style={{ fontFamily: "var(--font-playfair)" }}>
                  DH
                </span>
              </div>
              <div className="flex flex-col leading-none">
                <span
                  className="text-xl font-bold tracking-tight text-[#1A3A2A]"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  DESI HUB
                </span>
                <span
                  className={`text-[10px] tracking-[0.2em] uppercase transition-colors ${
                    scrolled ? "text-[#C9A84C]" : "text-[#C9A84C]"
                  }`}
                >
                  Wellness Ecosystem
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) =>
                link.dropdown ? (
                  <div key={link.label} className="relative group">
                    <button
                      className="flex items-center gap-1 text-sm font-semibold tracking-wide text-[#1A3A2A] hover:text-[#C9A84C] transition-colors"
                      onMouseEnter={() => setBrandsOpen(true)}
                      onMouseLeave={() => setBrandsOpen(false)}
                    >
                      {link.label}
                      <ChevronDown size={14} className="transition-transform group-hover:rotate-180" />
                    </button>

                    {/* Mega dropdown */}
                    <div
                      className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-[640px] bg-white rounded-2xl shadow-2xl border border-[#E8E4DC] p-6 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300"
                      style={{ transitionProperty: "opacity, transform, visibility", transitionDuration: "0.3s" }}
                      onMouseEnter={() => setBrandsOpen(true)}
                      onMouseLeave={() => setBrandsOpen(false)}
                    >
                      <p className="text-xs tracking-[0.2em] uppercase text-[#C9A84C] font-medium mb-4">
                        Our Brand Portfolio
                      </p>
                      <div className="grid grid-cols-3 gap-3">
                        {brands.map((brand) => (
                          <Link
                            key={brand.slug}
                            href={`/brands/${brand.slug}`}
                            className="group/item p-3 rounded-xl hover:bg-[#FAF8F3] transition-colors"
                          >
                            <p className="text-sm font-semibold text-[#1A3A2A] group-hover/item:text-[#C9A84C] transition-colors">
                              {brand.name}
                            </p>
                            <p className="text-xs text-[#6A6A6A] mt-0.5">{brand.theme}</p>
                          </Link>
                        ))}
                      </div>
                      <div className="mt-4 pt-4 border-t border-[#E8E4DC]">
                        <Link
                          href="/brands"
                          className="text-sm font-medium text-[#1A3A2A] hover:text-[#C9A84C] transition-colors flex items-center gap-2"
                        >
                          View All Brands →
                        </Link>
                      </div>
                    </div>
                  </div>
                ) : (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="nav-link-anim text-sm font-semibold tracking-wide text-[#1A3A2A] hover:text-[#C9A84C] transition-colors"
                  >
                    {link.label}
                  </Link>
                )
              )}

              {/* Cart icon */}
              <Link
                href="/cart"
                aria-label={`Shopping cart${hydrated && itemCount > 0 ? `, ${itemCount} items` : ""}`}
                className="relative p-2 rounded-full text-[#1A3A2A] hover:text-[#C9A84C] hover:bg-[#FAF8F3] transition-colors"
              >
                <ShoppingCart size={20} />
                {hydrated && itemCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#C9A84C] text-white text-[9px] font-bold flex items-center justify-center leading-none">
                    {itemCount > 9 ? "9+" : itemCount}
                  </span>
                )}
              </Link>

              <Link
                href="/contact"
                className="btn-pop btn-glow-gold ml-2 px-6 py-2.5 bg-[#C9A84C] text-white text-sm font-medium rounded-full hover:bg-[#A8893C]"
              >
                Get In Touch
              </Link>
            </nav>

            {/* Mobile toggle */}
            <button
              className="lg:hidden p-2 text-[#1A3A2A]"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="mobile-menu-enter fixed inset-0 z-40 bg-[#1A3A2A] flex flex-col pt-24 px-6 pb-8 overflow-y-auto">
          <nav className="flex flex-col gap-2">
            <Link
              href="/"
              className="text-white/70 text-lg py-3 border-b border-white/10"
              onClick={() => setMobileOpen(false)}
            >
              Home
            </Link>
            <Link
              href="/about"
              className="text-white/70 text-lg py-3 border-b border-white/10"
              onClick={() => setMobileOpen(false)}
            >
              About
            </Link>
            <Link
              href="/shop"
              className="text-white/70 text-lg py-3 border-b border-white/10"
              onClick={() => setMobileOpen(false)}
            >
              Shop
            </Link>
            <Link
              href="/cart"
              className="flex items-center justify-between text-white/70 text-lg py-3 border-b border-white/10"
              onClick={() => setMobileOpen(false)}
            >
              <span>Cart</span>
              {hydrated && itemCount > 0 && (
                <span className="px-2 py-0.5 rounded-full bg-[#C9A84C] text-white text-xs font-bold">{itemCount}</span>
              )}
            </Link>
            <div className="py-3 border-b border-white/10">
              <button
                className="text-white/70 text-lg w-full text-left flex justify-between items-center"
                onClick={() => setBrandsOpen(!brandsOpen)}
              >
                Brands
                <ChevronDown
                  size={18}
                  className={`transition-transform ${brandsOpen ? "rotate-180" : ""}`}
                />
              </button>
              {brandsOpen && (
                <div className="mt-3 grid grid-cols-1 gap-1 pl-3">
                  {brands.map((b) => (
                    <Link
                      key={b.slug}
                      href={`/brands/${b.slug}`}
                      className="text-[#C9A84C] text-base py-2"
                      onClick={() => setMobileOpen(false)}
                    >
                      {b.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
            <Link
              href="/media"
              className="text-white/70 text-lg py-3 border-b border-white/10"
              onClick={() => setMobileOpen(false)}
            >
              Media
            </Link>
            <Link
              href="/lab-reports"
              className="text-white/70 text-lg py-3 border-b border-white/10"
              onClick={() => setMobileOpen(false)}
            >
              Lab Reports
            </Link>
            <Link
              href="/contact"
              className="text-white/70 text-lg py-3"
              onClick={() => setMobileOpen(false)}
            >
              Contact
            </Link>
          </nav>
          <div className="mt-auto">
            <Link
              href="/contact"
              className="block w-full py-4 bg-[#C9A84C] text-white text-center font-medium rounded-full"
              onClick={() => setMobileOpen(false)}
            >
              Get In Touch
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
