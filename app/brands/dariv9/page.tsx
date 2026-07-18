import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "DaRiv9 — Eco-Friendly Home & Cleaning Solutions | Desi Hub",
  description: "DaRiv9 brings planet-friendly, plastic-free household cleaning solutions that deliver exceptional results without environmental compromise.",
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

const accentColor = "#7AB8C4";
const SLUG = "dariv9";

export default function DaRiv9Page() {
  return (
    <div className="pt-20">

      {/* ── Brand Hero ── */}
      <section className="relative py-24 bg-gradient-to-br from-[#0A3A4A] to-[#1A5A6A] overflow-hidden">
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
                Eco-Friendly Home &amp; Cleaning Solutions
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6" style={{ fontFamily: "var(--font-playfair)" }}>
              DaRiv9
            </h1>
            <p className="text-white/75 text-xl leading-relaxed mb-8">
              The future of home care is here — and it fits in your pocket. DaRiv9 reimagines everyday cleaning with formulations that are powerful for your home and gentle on the planet.
            </p>
            <div className="flex flex-wrap gap-3">
              {["Plastic-Free Certified", "Biodegradable Ingredients", "Cruelty-Free", "Eco Certified", "REACH Compliant"].map((cert) => (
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
              <h2 className="text-4xl font-bold text-[#1A3A2A] mb-6" style={{ fontFamily: "var(--font-playfair)" }}>About DaRiv9</h2>
              <p className="text-[#6A6A6A] leading-relaxed mb-6">
                DaRiv9 was created in response to a simple question: why does cleaning your home have to dirty the planet? Traditional cleaning products come with unnecessary plastic, toxic surfactants, and formulations that persist in waterways long after they leave your drain.
              </p>
              <p className="text-[#6A6A6A] leading-relaxed">
                We designed DaRiv9 around three non-negotiable principles: effective cleaning performance, zero plastic packaging, and ingredients that are biodegradable and safe for the entire ecosystem. Being eco-friendly should not mean compromising on results.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2 text-xs tracking-[0.2em] uppercase font-medium mb-2" style={{ color: accentColor }}>Key Ingredients</div>
              {[
                { name: "Plant-Derived Surfactants", desc: "Coconut-derived cleaning agents that break down grease and grime without environmental persistence." },
                { name: "Sodium Percarbonate", desc: "Oxygen-based bleaching agent — safe for colours, biodegrades into water and oxygen." },
                { name: "Enzyme Complexes", desc: "Protease, amylase, and lipase enzymes that target specific stain types for superior performance." },
                { name: "EDTA-Free Chelating Agents", desc: "Biodegradable alternatives to EDTA that soften water and improve cleaning performance." },
                { name: "Essential Oil Fragrance", desc: "100% natural essential oil-based fragrances — no synthetic musks or phthalates." },
                { name: "PVA (Polyvinyl Alcohol)", desc: "Water-soluble, biodegradable film material used in our sheet format — breaks down completely in water." },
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
            <h2 className="text-3xl font-bold text-[#1A3A2A]" style={{ fontFamily: "var(--font-playfair)" }}>DaRiv9 Products</h2>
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
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-5 min-h-[280px]" />
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4" style={{ background: `${accentColor}18` }}>
                  <CheckCircle size={28} style={{ color: accentColor }} />
                </div>
                <p className="text-[#1A3A2A] font-semibold text-lg mb-1">Products Coming Soon</p>
                <p className="text-[#6A6A6A] text-sm max-w-xs">Our full DaRiv9 range will be listed here shortly. Check back soon.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 bg-[#1A3A2A]">
        <div className="container-luxury text-center">
          <h2 className="text-4xl font-bold text-white mb-4" style={{ fontFamily: "var(--font-playfair)" }}>Explore More Desi Hub Brands</h2>
          <p className="text-white/70 mb-8 max-w-xl mx-auto">DaRiv9 is one of nine purpose-built brands in the Desi Hub wellness ecosystem.</p>
          <Link href="/brands" className="inline-flex items-center gap-2 px-8 py-4 bg-[#C9A84C] text-white font-medium rounded-full hover:bg-[#A8893C] transition-colors group">
            View All Brands
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>

    </div>
  );
}
