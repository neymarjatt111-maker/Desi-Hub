import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Energie9 Pro — Performance & Recovery Nutrition | Desi Hub",
  description: "Elite performance nutrition from Energie9 Pro — Essential Amino Acids, electrolytes, and recovery formulas engineered for athletes and serious fitness enthusiasts.",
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

const epProducts = [
  { slug: "ep-creatine-monohydrate-unflavoured", image: "/products/ep-creatine-mono-v2.png",        name: "Creatine Monohydrate — Unflavoured",           price: "Rs. 765" },
  { slug: "ep-eaa-blueberry",                    image: "/products/ep-eaa-blueberry.png",               name: "EAA — Blueberry Flavour",                     price: "Rs. 2,805" },
  { slug: "ep-gainer-chocolate-1kg",             image: "/products/ep-gainer-chocolate-1kg.png",        name: "Energie Pro Gainer — Chocolate — 1 kg",       price: "Rs. 3,295" },
  { slug: "ep-gainer-chocolate-3kg",             image: "/products/ep-gainer-chocolate-3kg.png",        name: "Energie Pro Gainer — Chocolate — 3 kg",       price: "Rs. 7,999" },
  { slug: "ep-gainer-kulfi-1kg",                 image: "/products/ep-gainer-kulfi-1kg.png",            name: "Energie Pro Gainer — Kulfi — 1 kg",           price: "Rs. 3,765" },
  { slug: "ep-gainer-kulfi-3kg",                 image: "/products/ep-gainer-kulfi-3kg.png",            name: "Energie Pro Gainer — Kulfi — 3 kg",           price: "Rs. 7,999" },
  { slug: "ep-true-whey-chocolate-1kg",          image: "/products/ep-true-whey-chocolate-1kg.png",     name: "Energie Pro True Whey — Chocolate — 1 kg",    price: "Rs. 5,400" },
  { slug: "ep-true-whey-chocolate-2kg",          image: "/products/ep-true-whey-chocolate-2kg.png",     name: "Energie Pro True Whey — Chocolate — 2 kg",    price: "Rs. 7,118" },
  { slug: "ep-true-whey-kulfi-1kg",              image: "/products/ep-true-whey-kulfi-1kg.png",         name: "Energie Pro True Whey — Kulfi — 1 kg",        price: "Rs. 5,400" },
  { slug: "ep-true-whey-kulfi-2kg",              image: "/products/ep-true-whey-kulfi-2kg.png",         name: "True Whey — Kulfi — 2 kg",                    price: "Rs. 10,950" },
  { slug: "ep-whey-advance-chocolate-1kg",       image: "/products/ep-whey-advance-chocolate-1kg.png",  name: "Energie Pro Whey Advance — Chocolate — 1 kg", price: "Rs. 6,300" },
  { slug: "ep-whey-advance-chocolate-2kg",       image: "/products/ep-whey-advance-chocolate-2kg.png",  name: "Energie Pro Whey Advance — Chocolate — 2 kg", price: "Rs. 12,750" },
  { slug: "ep-whey-advance-cafe-mocha-2kg",      image: "/products/ep-whey-advance-cafe-mocha-2kg.png", name: "Energie Pro Whey Advance — Café Mocha — 2 kg",price: "Rs. 12,750" },
  { slug: "ep-whey-isolate-rich-chocolate-2kg",  image: "/products/ep-whey-isolate-rich-chocolate-2kg.png", name: "Whey Isolate — Rich Chocolate — 2 kg",   price: "Rs. 10,677" },
  { slug: "ep-l-arginine-blueberry",             image: "/products/ep-l-arginine-blueberry.png",        name: "L-Arginine — Blueberry Flavour",              price: "Rs. 1,779" },
  { slug: "ep-l-glutamine-unflavoured",          image: "/products/ep-l-glutamine-unflavoured.png",     name: "L-Glutamine — Unflavoured",                   price: "Rs. 1,601" },
];

const accentColor = "#5A8AA8";
const SLUG = "energie9-pro";

export default function Energie9ProPage() {
  return (
    <div className="pt-20">

      {/* ── Brand Hero ── */}
      <section className="relative py-24 bg-gradient-to-br from-[#0A1A2A] to-[#1A2A4A] overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-black/10 rounded-full blur-3xl" />
        </div>
        <div className="container-luxury relative z-10">
          <Link href="/brands" className="inline-flex items-center gap-2 text-white/60 text-sm mb-8 hover:text-white transition-colors">
            ← All Brands
          </Link>
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-px w-12" style={{ background: accentColor }} />
              <span className="text-xs tracking-[0.3em] uppercase font-medium" style={{ color: accentColor }}>
                Performance &amp; Recovery Nutrition
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6" style={{ fontFamily: "var(--font-playfair)" }}>
              Energie9 Pro
            </h1>
            <p className="text-white/75 text-xl leading-relaxed mb-8">
              Precision nutrition engineered for the athlete&apos;s edge. Energie9 Pro formulations are built on sports science research, validated at clinically relevant doses, and free from every banned substance.
            </p>
            <div className="flex flex-wrap gap-3">
              {["GMP Certified", "Lab Tested", "No Banned Substances", "Informed Sport", "FSSAI"].map((cert) => (
                <span key={cert} className="px-4 py-2 rounded-full border border-white/30 text-white/80 text-sm">{cert}</span>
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
                <span className="text-xs tracking-[0.3em] uppercase font-medium" style={{ color: accentColor }}>The Brand</span>
              </div>
              <h2 className="text-4xl font-bold text-[#1A3A2A] mb-6" style={{ fontFamily: "var(--font-playfair)" }}>About Energie9 Pro</h2>
              <p className="text-[#6A6A6A] leading-relaxed mb-6">
                Energie9 Pro was developed in response to the Indian performance nutrition market&apos;s reliance on imported products with inconsistent quality and dubious ingredient sourcing. We set out to build a domestic performance nutrition brand that could stand up to international quality standards while being optimised for the Indian athlete&apos;s physiology and climate.
              </p>
              <p className="text-[#6A6A6A] leading-relaxed">
                Performance nutrition only works when every milligram of every ingredient is exactly as declared. Energie9 Pro&apos;s commitment to label accuracy is absolute — what we print on the label is what&apos;s in the product, verified by independent laboratory analysis, every single batch.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2 text-xs tracking-[0.2em] uppercase font-medium mb-2" style={{ color: accentColor }}>Key Ingredients</div>
              {[
                { name: "L-Leucine", desc: "mTOR-activating branched-chain amino acid — the primary trigger for muscle protein synthesis." },
                { name: "L-Isoleucine", desc: "BCAA with glucose uptake and energy production roles — critical for endurance performance." },
                { name: "L-Valine", desc: "Third BCAA — supports nitrogen balance, glycogen synthesis, and muscle tissue repair." },
                { name: "L-Lysine HCl", desc: "Essential amino acid critical for collagen synthesis, carnitine production, and immune function." },
                { name: "L-Glutamine", desc: "Conditionally essential under exercise stress — supports gut integrity, immune function, and recovery." },
                { name: "Electrolyte Complex", desc: "Sodium, Potassium, Magnesium, and Chloride in scientifically calibrated ratios for optimal hydration." },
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

      {/* ── Product Listing ── */}
      <section className="section-padding bg-[#FAF8F3]" id="products">
        <div className="container-luxury">
          <div className="mb-10">
            <div className="flex items-center gap-3 mb-2">
              <span className="h-px w-10 block" style={{ background: accentColor }} />
              <span className="text-xs tracking-[0.3em] uppercase font-medium" style={{ color: accentColor }}>Product Range</span>
            </div>
            <h2 className="text-3xl font-bold text-[#1A3A2A]" style={{ fontFamily: "var(--font-playfair)" }}>Energie9 Pro Products</h2>
          </div>
          <div className="flex gap-8 items-start">
            <aside className="hidden lg:block w-56 flex-shrink-0">
              <div className="bg-white rounded-2xl border border-[#E8E4DC] overflow-hidden">
                <div className="px-5 py-4 border-b border-[#E8E4DC]">
                  <p className="text-xs tracking-[0.2em] uppercase font-semibold text-[#1A3A2A]">Category</p>
                </div>
                <ul className="py-2">
                  {allBrands.map((brand) => {
                    const isActive = brand.slug === SLUG;
                    return (
                      <li key={brand.slug}>
                        <Link href={`/brands/${brand.slug}`} className={`block px-5 py-2.5 text-sm transition-colors ${isActive ? "font-semibold text-[#C9A84C] bg-[#FAF8F3]" : "text-[#4A4A4A] hover:text-[#1A3A2A] hover:bg-[#FAF8F3]"}`}>
                          {isActive && <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#C9A84C] mr-2 mb-0.5 align-middle" />}
                          {brand.name}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </aside>
            <div className="flex-1 min-w-0">
              <div className="lg:hidden mb-6 flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                {allBrands.map((brand) => {
                  const isActive = brand.slug === SLUG;
                  return (
                    <Link key={brand.slug} href={`/brands/${brand.slug}`} className={`flex-shrink-0 px-4 py-2 rounded-full text-sm border transition-colors ${isActive ? "bg-[#C9A84C] border-[#C9A84C] text-white font-semibold" : "border-[#E8E4DC] text-[#4A4A4A] hover:border-[#C9A84C] hover:text-[#1A3A2A]"}`}>
                      {brand.name}
                    </Link>
                  );
                })}
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-5">
                {epProducts.map((p) => (
                  <Link
                    key={p.slug}
                    href={`/products/${p.slug}`}
                    className="bg-white rounded-2xl border border-[#E8E4DC] overflow-hidden group hover:shadow-md transition-shadow"
                  >
                    <div className="relative aspect-square bg-white p-4">
                      <Image src={p.image} alt={p.name} fill className="object-contain p-2" />
                    </div>
                    <div className="px-4 py-3 border-t border-[#E8E4DC]">
                      <p className="text-xs text-[#6A6A6A] mb-1">Energie9 Pro</p>
                      <p className="text-sm font-semibold text-[#1A3A2A] leading-snug">{p.name}</p>
                      <p className="text-sm font-bold mt-1" style={{ color: accentColor }}>{p.price}</p>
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
          <h2 className="text-4xl font-bold text-white mb-4" style={{ fontFamily: "var(--font-playfair)" }}>Explore More Desi Hub Brands</h2>
          <p className="text-white/70 mb-8 max-w-xl mx-auto">Energie9 Pro is one of nine purpose-built brands in the Desi Hub wellness ecosystem.</p>
          <Link href="/brands" className="inline-flex items-center gap-2 px-8 py-4 bg-[#C9A84C] text-white font-medium rounded-full hover:bg-[#A8893C] transition-colors group">
            View All Brands
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>

    </div>
  );
}
