import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "BE Nutrition — Sports & Lifestyle Nutrition | Desi Hub",
  description: "BE Nutrition delivers science-backed nutritional shakes, protein supplements, and functional nutrition for active lifestyles and peak performance.",
};

const allBrands = [
  { name: "BE Nutrition", slug: "be-nutrition" },
  { name: "DA Maulik Organics", slug: "damaulik-organic" },
  { name: "DaRiv9", slug: "dariv9" },
  { name: "Energie9 Pro", slug: "energie9-pro" },
  { name: "F-Armour", slug: "f-armour" },
  { name: "Herbs & Hills", slug: "herbs-hills" },
  { name: "Riv9", slug: "riv9" },
  { name: "Rootin", slug: "rootin" },
  { name: "Sages & Seas", slug: "sages-seas" },
];

const accentColor = "#6A84C4";

export default function BeNutritionPage() {
  return (
    <div className="pt-20">

      {/* ── Brand Hero ── */}
      <section className="relative py-24 bg-gradient-to-br from-[#0A1A4A] to-[#1A2A6A] overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-black/10 rounded-full blur-3xl" />
        </div>
        <div className="container-luxury relative z-10">
          <Link
            href="/brands"
            className="inline-flex items-center gap-2 text-white/60 text-sm mb-8 hover:text-white transition-colors"
          >
            ← All Brands
          </Link>
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-px w-12" style={{ background: accentColor }} />
              <span className="text-xs tracking-[0.3em] uppercase font-medium" style={{ color: accentColor }}>
                Sports &amp; Lifestyle Nutrition
              </span>
            </div>
            <h1
              className="text-5xl md:text-6xl font-bold text-white mb-6"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              BE Nutrition
            </h1>
            <p className="text-white/75 text-xl leading-relaxed mb-8">
              Nutrition engineered for people who demand more from their bodies and their supplements.
              BE Nutrition combines scientific precision with clean, natural ingredients to fuel your best self.
            </p>
            <div className="flex flex-wrap gap-3">
              {["GMP Certified", "FSSAI Approved", "Lab Tested", "Informed Choice"].map((cert) => (
                <span key={cert} className="px-4 py-2 rounded-full border border-white/30 text-white/80 text-sm">
                  {cert}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── About the Brand ── */}
      <section className="section-padding bg-white">
        <div className="container-luxury">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="h-px w-12 block" style={{ background: accentColor }} />
                <span className="text-xs tracking-[0.3em] uppercase font-medium" style={{ color: accentColor }}>
                  The Brand
                </span>
              </div>
              <h2
                className="text-4xl font-bold text-[#1A3A2A] mb-6"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                About BE Nutrition
              </h2>
              <p className="text-[#6A6A6A] leading-relaxed mb-6">
                BE Nutrition was created for a specific type of person — one who takes their nutrition seriously,
                reads labels thoroughly, and refuses to compromise on ingredient quality. We formulate our products
                in GMP-certified facilities with ingredients you can pronounce and efficacy you can measure.
              </p>
              <p className="text-[#6A6A6A] leading-relaxed">
                We believe your supplement should work as hard as you do. BE Nutrition products are formulated at
                clinically relevant doses, not &lsquo;pixel-dose&rsquo; formulas designed to impress on labels but fail in
                practice. Full transparency — every ingredient, every dose, every claim substantiated.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2 text-xs tracking-[0.2em] uppercase font-medium mb-2" style={{ color: accentColor }}>
                Key Ingredients
              </div>
              {[
                { name: "Whey Protein Isolate (WPI)", desc: "Cold-filtered whey protein isolate — highest bioavailability protein source with minimal lactose and fat." },
                { name: "Casein Protein", desc: "Slow-digesting micellar casein for sustained amino acid release and overnight muscle support." },
                { name: "Vitamin & Mineral Complex", desc: "Chelated and bioavailable micronutrients for comprehensive metabolic support." },
                { name: "Digestive Enzyme Complex", desc: "Protease, Lactase, and Amylase enzymes for enhanced protein digestion and absorption." },
                { name: "MCT Oil Powder", desc: "Medium-chain triglycerides providing clean, rapid energy without insulin spiking." },
                { name: "Inulin (Prebiotic Fibre)", desc: "Plant-derived prebiotic fibre that supports gut microbiome health alongside protein nutrition." },
              ].map(({ name, desc }) => (
                <div key={name} className="p-4 rounded-xl bg-[#FAF8F3] border border-[#E8E4DC]">
                  <h4 className="font-bold text-[#1A3A2A] text-sm mb-1">{name}</h4>
                  <p className="text-[#6A6A6A] text-xs leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Product Listing — darjuv9 style ── */}
      <section className="section-padding bg-[#FAF8F3]" id="products">
        <div className="container-luxury">

          {/* Section header */}
          <div className="mb-10">
            <div className="flex items-center gap-3 mb-2">
              <span className="h-px w-10 block" style={{ background: accentColor }} />
              <span className="text-xs tracking-[0.3em] uppercase font-medium" style={{ color: accentColor }}>
                Product Range
              </span>
            </div>
            <h2
              className="text-3xl font-bold text-[#1A3A2A]"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              BE Nutrition Products
            </h2>
          </div>

          <div className="flex gap-8 items-start">

            {/* ── Left Sidebar — Brand Categories ── */}
            <aside className="hidden lg:block w-56 flex-shrink-0">
              <div className="bg-white rounded-2xl border border-[#E8E4DC] overflow-hidden">
                <div className="px-5 py-4 border-b border-[#E8E4DC]">
                  <p className="text-xs tracking-[0.2em] uppercase font-semibold text-[#1A3A2A]">Category</p>
                </div>
                <ul className="py-2">
                  {allBrands.map((brand) => {
                    const isActive = brand.slug === "be-nutrition";
                    return (
                      <li key={brand.slug}>
                        <Link
                          href={`/brands/${brand.slug}`}
                          className={`block px-5 py-2.5 text-sm transition-colors ${
                            isActive
                              ? "font-semibold text-[#C9A84C] bg-[#FAF8F3]"
                              : "text-[#4A4A4A] hover:text-[#1A3A2A] hover:bg-[#FAF8F3]"
                          }`}
                        >
                          {isActive && (
                            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#C9A84C] mr-2 mb-0.5 align-middle" />
                          )}
                          {brand.name}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </aside>

            {/* ── Right — Product Grid ── */}
            <div className="flex-1 min-w-0">

              {/* Mobile brand selector */}
              <div className="lg:hidden mb-6 flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                {allBrands.map((brand) => {
                  const isActive = brand.slug === "be-nutrition";
                  return (
                    <Link
                      key={brand.slug}
                      href={`/brands/${brand.slug}`}
                      className={`flex-shrink-0 px-4 py-2 rounded-full text-sm border transition-colors ${
                        isActive
                          ? "bg-[#C9A84C] border-[#C9A84C] text-white font-semibold"
                          : "border-[#E8E4DC] text-[#4A4A4A] hover:border-[#C9A84C] hover:text-[#1A3A2A]"
                      }`}
                    >
                      {brand.name}
                    </Link>
                  );
                })}
              </div>

              {/* Product Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-5">

                {/* 1 — Curcumin C3 Powder Capsule */}
                <div className="bg-white rounded-2xl border border-[#E8E4DC] overflow-hidden group hover:shadow-md transition-shadow">
                  <div className="relative aspect-square bg-white p-4">
                    <Image src="/products/ben-curcumin-c3.jpg" alt="BE Nutrition Curcumin C3" fill className="object-contain p-2" />
                  </div>
                  <div className="px-4 py-3 border-t border-[#E8E4DC]">
                    <p className="text-xs text-[#6A6A6A] mb-1">BE Nutrition</p>
                    <p className="text-sm font-semibold text-[#1A3A2A] leading-snug">Curcumin C3 Powder Capsule</p>
                    <p className="text-sm text-[#C9A84C] font-bold mt-1">— Price TBD —</p>
                  </div>
                </div>

                {/* 2 — Destress Capsules */}
                <div className="bg-white rounded-2xl border border-[#E8E4DC] overflow-hidden group hover:shadow-md transition-shadow">
                  <div className="relative aspect-square bg-white p-4">
                    <Image src="/products/ben-destress.jpg" alt="BE Nutrition Destress" fill className="object-contain p-2" />
                  </div>
                  <div className="px-4 py-3 border-t border-[#E8E4DC]">
                    <p className="text-xs text-[#6A6A6A] mb-1">BE Nutrition</p>
                    <p className="text-sm font-semibold text-[#1A3A2A] leading-snug">Destress Capsules</p>
                    <p className="text-sm text-[#C9A84C] font-bold mt-1">— Price TBD —</p>
                  </div>
                </div>

                {/* 3 — F9 Nutrients Powder */}
                <div className="bg-white rounded-2xl border border-[#E8E4DC] overflow-hidden group hover:shadow-md transition-shadow">
                  <div className="relative aspect-square bg-white p-4">
                    <Image src="/products/ben-f9-nutrients.png" alt="BE Nutrition F9 Nutrients Powder" fill className="object-contain p-2" />
                  </div>
                  <div className="px-4 py-3 border-t border-[#E8E4DC]">
                    <p className="text-xs text-[#6A6A6A] mb-1">BE Nutrition</p>
                    <p className="text-sm font-semibold text-[#1A3A2A] leading-snug">F9 Nutrients Powder</p>
                    <p className="text-sm text-[#C9A84C] font-bold mt-1">— Price TBD —</p>
                  </div>
                </div>

                {/* 4 — Kids Formula Chocolate */}
                <div className="bg-white rounded-2xl border border-[#E8E4DC] overflow-hidden group hover:shadow-md transition-shadow">
                  <div className="relative aspect-square bg-white p-4">
                    <Image src="/products/ben-kids-chocolate.png" alt="BE Nutrition Kids Formula Chocolate" fill className="object-contain p-2" />
                  </div>
                  <div className="px-4 py-3 border-t border-[#E8E4DC]">
                    <p className="text-xs text-[#6A6A6A] mb-1">BE Nutrition</p>
                    <p className="text-sm font-semibold text-[#1A3A2A] leading-snug">Kids Formula — Chocolate Flavour</p>
                    <p className="text-sm text-[#C9A84C] font-bold mt-1">— Price TBD —</p>
                  </div>
                </div>

                {/* 5 — Kids Formula Cookies & Cream */}
                <div className="bg-white rounded-2xl border border-[#E8E4DC] overflow-hidden group hover:shadow-md transition-shadow">
                  <div className="relative aspect-square bg-white p-4">
                    <Image src="/products/ben-kids-cookies-cream.jpg" alt="BE Nutrition Kids Formula Cookies & Cream" fill className="object-contain p-2" />
                  </div>
                  <div className="px-4 py-3 border-t border-[#E8E4DC]">
                    <p className="text-xs text-[#6A6A6A] mb-1">BE Nutrition</p>
                    <p className="text-sm font-semibold text-[#1A3A2A] leading-snug">Kids Formula — Cookies &amp; Cream</p>
                    <p className="text-sm text-[#C9A84C] font-bold mt-1">— Price TBD —</p>
                  </div>
                </div>


                {/* 6 — M9 Nutrients Powder */}
                <div className="bg-white rounded-2xl border border-[#E8E4DC] overflow-hidden group hover:shadow-md transition-shadow">
                  <div className="relative aspect-square bg-white p-4">
                    <Image src="/products/ben-m9-nutrients.png" alt="BE Nutrition M9 Nutrients Powder" fill className="object-contain p-2" />
                  </div>
                  <div className="px-4 py-3 border-t border-[#E8E4DC]">
                    <p className="text-xs text-[#6A6A6A] mb-1">BE Nutrition</p>
                    <p className="text-sm font-semibold text-[#1A3A2A] leading-snug">M9 Nutrients Powder</p>
                    <p className="text-sm text-[#C9A84C] font-bold mt-1">— Price TBD —</p>
                  </div>
                </div>

                {/* 7 — MuRu Instant Drink Mix (Blue Raspberry) */}
                <div className="bg-white rounded-2xl border border-[#E8E4DC] overflow-hidden group hover:shadow-md transition-shadow">
                  <div className="relative aspect-square bg-white p-4">
                    <Image src="/products/ben-muru-blue-raspberry.png" alt="BE Nutrition MuRu Blue Raspberry" fill className="object-contain p-2" />
                  </div>
                  <div className="px-4 py-3 border-t border-[#E8E4DC]">
                    <p className="text-xs text-[#6A6A6A] mb-1">BE Nutrition</p>
                    <p className="text-sm font-semibold text-[#1A3A2A] leading-snug">MuRu Instant Drink Mix — Blue Raspberry Flavour</p>
                    <p className="text-sm text-[#C9A84C] font-bold mt-1">— Price TBD —</p>
                  </div>
                </div>

                {/* 8 — MuRu Instant Drink Mix (Lemon) */}
                <div className="bg-white rounded-2xl border border-[#E8E4DC] overflow-hidden group hover:shadow-md transition-shadow">
                  <div className="relative aspect-square bg-white p-4">
                    <Image src="/products/ben-muru-lemon.png" alt="BE Nutrition MuRu Lemon" fill className="object-contain p-2" />
                  </div>
                  <div className="px-4 py-3 border-t border-[#E8E4DC]">
                    <p className="text-xs text-[#6A6A6A] mb-1">BE Nutrition</p>
                    <p className="text-sm font-semibold text-[#1A3A2A] leading-snug">MuRu Instant Drink Mix — Lemon Flavour</p>
                    <p className="text-sm text-[#C9A84C] font-bold mt-1">— Price TBD —</p>
                  </div>
                </div>

                {/* 9 — SuperLean Nutritional Shake Mix (Kulfi) */}
                <div className="bg-white rounded-2xl border border-[#E8E4DC] overflow-hidden group hover:shadow-md transition-shadow">
                  <div className="relative aspect-square bg-white p-4">
                    <Image src="/products/ben-superlean-kulfi.png" alt="BE Nutrition SuperLean Kulfi" fill className="object-contain p-2" />
                  </div>
                  <div className="px-4 py-3 border-t border-[#E8E4DC]">
                    <p className="text-xs text-[#6A6A6A] mb-1">BE Nutrition</p>
                    <p className="text-sm font-semibold text-[#1A3A2A] leading-snug">SuperLean Nutritional Shake Mix</p>
                    <p className="text-sm text-[#C9A84C] font-bold mt-1">— Price TBD —</p>
                  </div>
                </div>

                {/* 11 — MuRu Instant Drink Mix (Pineapple) */}
                <div className="bg-white rounded-2xl border border-[#E8E4DC] overflow-hidden group hover:shadow-md transition-shadow">
                  <div className="relative aspect-square bg-white p-4">
                    <Image src="/products/ben-muru-pineapple.webp" alt="BE Nutrition MuRu Pineapple" fill className="object-contain p-2" />
                  </div>
                  <div className="px-4 py-3 border-t border-[#E8E4DC]">
                    <p className="text-xs text-[#6A6A6A] mb-1">BE Nutrition</p>
                    <p className="text-sm font-semibold text-[#1A3A2A] leading-snug">MuRu Instant Drink Mix — Pineapple Flavour</p>
                    <p className="text-sm text-[#C9A84C] font-bold mt-1">— Price TBD —</p>
                  </div>
                </div>

                {/* 12 — NewU Anti-Ageing Formula */}
                <div className="bg-white rounded-2xl border border-[#E8E4DC] overflow-hidden group hover:shadow-md transition-shadow">
                  <div className="relative aspect-square bg-white p-4">
                    <Image src="/products/ben-newu-berry.webp" alt="BE Nutrition NewU Anti-Ageing" fill className="object-contain p-2" />
                  </div>
                  <div className="px-4 py-3 border-t border-[#E8E4DC]">
                    <p className="text-xs text-[#6A6A6A] mb-1">BE Nutrition</p>
                    <p className="text-sm font-semibold text-[#1A3A2A] leading-snug">NewU Anti-Ageing Formula</p>
                    <p className="text-sm text-[#C9A84C] font-bold mt-1">— Price TBD —</p>
                  </div>
                </div>

                {/* 13 — Omega-3 Balance */}
                <div className="bg-white rounded-2xl border border-[#E8E4DC] overflow-hidden group hover:shadow-md transition-shadow">
                  <div className="relative aspect-square bg-white p-4">
                    <Image src="/products/ben-omega3-balance.png" alt="BE Nutrition Omega-3 Balance" fill className="object-contain p-2" />
                  </div>
                  <div className="px-4 py-3 border-t border-[#E8E4DC]">
                    <p className="text-xs text-[#6A6A6A] mb-1">BE Nutrition</p>
                    <p className="text-sm font-semibold text-[#1A3A2A] leading-snug">Omega-3 Balance</p>
                    <p className="text-sm text-[#C9A84C] font-bold mt-1">— Price TBD —</p>
                  </div>
                </div>

                {/* 14 — OmniCell */}
                <div className="bg-white rounded-2xl border border-[#E8E4DC] overflow-hidden group hover:shadow-md transition-shadow">
                  <div className="relative aspect-square bg-white p-4">
                    <Image src="/products/ben-omnicell.png" alt="BE Nutrition OmniCell" fill className="object-contain p-2" />
                  </div>
                  <div className="px-4 py-3 border-t border-[#E8E4DC]">
                    <p className="text-xs text-[#6A6A6A] mb-1">BE Nutrition</p>
                    <p className="text-sm font-semibold text-[#1A3A2A] leading-snug">OmniCell</p>
                    <p className="text-sm text-[#C9A84C] font-bold mt-1">— Price TBD —</p>
                  </div>
                </div>

                {/* 15 — Kids Formula Kulfi */}
                <div className="bg-white rounded-2xl border border-[#E8E4DC] overflow-hidden group hover:shadow-md transition-shadow">
                  <div className="relative aspect-square bg-white p-4">
                    <Image src="/products/ben-kids-kulfi.png" alt="BE Nutrition Kids Formula Kulfi" fill className="object-contain p-2" />
                  </div>
                  <div className="px-4 py-3 border-t border-[#E8E4DC]">
                    <p className="text-xs text-[#6A6A6A] mb-1">BE Nutrition</p>
                    <p className="text-sm font-semibold text-[#1A3A2A] leading-snug">Kids Formula — Kulfi Flavour</p>
                    <p className="text-sm text-[#C9A84C] font-bold mt-1">— Price TBD —</p>
                  </div>
                </div>

                {/* 16 — Liver Detox */}
                <div className="bg-white rounded-2xl border border-[#E8E4DC] overflow-hidden group hover:shadow-md transition-shadow">
                  <div className="relative aspect-square bg-white p-4">
                    <Image src="/products/ben-liver-detox.png" alt="BE Nutrition Liver Detox" fill className="object-contain p-2" />
                  </div>
                  <div className="px-4 py-3 border-t border-[#E8E4DC]">
                    <p className="text-xs text-[#6A6A6A] mb-1">BE Nutrition</p>
                    <p className="text-sm font-semibold text-[#1A3A2A] leading-snug">Liver Detox</p>
                    <p className="text-sm text-[#C9A84C] font-bold mt-1">— Price TBD —</p>
                  </div>
                </div>

                {/* 10 — Ultra Vitamin Balance */}
                <div className="bg-white rounded-2xl border border-[#E8E4DC] overflow-hidden group hover:shadow-md transition-shadow">
                  <div className="relative aspect-square bg-white p-4">
                    <Image src="/products/ben-ultra-vitamin.png" alt="BE Nutrition Ultra Vitamin Balance" fill className="object-contain p-2" />
                  </div>
                  <div className="px-4 py-3 border-t border-[#E8E4DC]">
                    <p className="text-xs text-[#6A6A6A] mb-1">BE Nutrition</p>
                    <p className="text-sm font-semibold text-[#1A3A2A] leading-snug">Ultra Vitamin Balance</p>
                    <p className="text-sm text-[#C9A84C] font-bold mt-1">— Price TBD —</p>
                  </div>
                </div>

              </div>

            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 bg-[#1A3A2A]">
        <div className="container-luxury text-center">
          <h2
            className="text-4xl font-bold text-white mb-4"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Explore More Desi Hub Brands
          </h2>
          <p className="text-white/70 mb-8 max-w-xl mx-auto">
            BE Nutrition is one of nine purpose-built brands in the Desi Hub wellness ecosystem.
          </p>
          <Link
            href="/brands"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#C9A84C] text-white font-medium rounded-full hover:bg-[#A8893C] transition-colors group"
          >
            View All Brands
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>

    </div>
  );
}
