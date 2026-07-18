import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

const benProducts = [
  { slug: "be-nutrition-curcumin-c3", image: "/products/ben-curcumin-c3.jpg", name: "Curcumin C3 Powder Capsule", price: "Rs. 2,555" },
  { slug: "be-nutrition-destress", image: "/products/ben-destress.jpg", name: "Destress Capsules", price: "Rs. 2,130" },
  { slug: "be-nutrition-f9-nutrients", image: "/products/ben-f9-nutrients.png", name: "F9 Nutrients Powder", price: "Rs. 5,175" },
  { slug: "be-nutrition-kids-formula-chocolate", image: "/products/ben-kids-chocolate.png", name: "Kids Formula — Chocolate Flavour", price: "Rs. 2,025" },
  { slug: "be-nutrition-kids-formula-cookies-cream", image: "/products/ben-kids-cookies-cream.jpg", name: "Kids Formula — Cookies & Cream", price: "Rs. 1,960" },
  { slug: "be-nutrition-kids-formula-kulfi-new", image: "/products/ben-kids-kulfi.png", name: "Kids Formula — Kulfi Flavour", price: "Rs. 2,025" },
  { slug: "be-nutrition-m9-nutrients", image: "/products/ben-m9-nutrients.png", name: "M9 Nutrients Powder", price: "Rs. 5,160" },
  { slug: "be-nutrition-muru-blue-raspberry", image: "/products/ben-muru-blue-raspberry.png", name: "MuRu Instant Drink Mix — Blue Raspberry Flavour", price: "Rs. 889" },
  { slug: "be-nutrition-muru-lemon", image: "/products/ben-muru-lemon.png", name: "MuRu Instant Drink Mix — Lemon Flavour", price: "Rs. 889" },
  { slug: "be-nutrition-muru-pineapple", image: "/products/ben-muru-pineapple.webp", name: "MuRu Instant Drink Mix — Pineapple Flavour", price: "Rs. 889" },
  { slug: "be-nutrition-superlean", image: "/products/ben-superlean-kulfi.png", name: "SuperLean Nutritional Shake Mix", price: "Rs. 2,375" },
  { slug: "be-nutrition-newu", image: "/products/ben-newu-berry-white.webp", name: "NewU Anti-Ageing Formula", price: "Rs. 1,945" },
  { slug: "be-nutrition-omega3", image: "/products/ben-omega3-balance.png", name: "Omega-3 Balance", price: "Rs. 1,680" },
  { slug: "be-nutrition-omnicell", image: "/products/ben-omnicell.png", name: "OmniCell", price: "Rs. 3,600" },
  { slug: "be-nutrition-liver-detox", image: "/products/ben-liver-detox.png", name: "Liver Detox", price: "Rs. 2,065" },
  { slug: "be-nutrition-ultra-vitamin", image: "/products/ben-ultra-vitamin.png", name: "Ultra Vitamin Balance", price: "Rs. 2,150" },
];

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
                {benProducts.map((p) => (
                  <Link
                    key={p.slug}
                    href={`/products/${p.slug}`}
                    className="bg-white rounded-2xl border border-[#E8E4DC] overflow-hidden group hover:shadow-md transition-shadow"
                  >
                    <div className="relative aspect-square bg-white p-4">
                      <Image src={p.image} alt={p.name} fill className="object-contain p-2" />
                    </div>
                    <div className="px-4 py-3 border-t border-[#E8E4DC]">
                      <p className="text-xs text-[#6A6A6A] mb-1">BE Nutrition</p>
                      <p className="text-sm font-semibold text-[#1A3A2A] leading-snug">{p.name}</p>
                      <p className="text-sm text-[#C9A84C] font-bold mt-1">{p.price}</p>
                    </div>
                  </Link>
                ))}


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
