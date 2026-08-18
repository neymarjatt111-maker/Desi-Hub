import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Riv9 — Advanced Detox & Immune Wellness | Desi Hub",
  description: "Riv9 offers advanced detox and immune support formulations including GIT 14 Detox Formula for comprehensive cellular cleansing and wellness.",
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

const accentColor = "#8A5AA8";

const brandProducts = [
  // brand: "RJUV9"
  { slug: "rv9-rjuv9-coughar-syrup-100ml", image: "/products/rv9-rjuv9-coughar-syrup-100ml.jpg", name: "Rjuv9 Coughar Syrup 100ml", price: "Rs. 120" },
  { slug: "rv9-rjuv9-liv-fit-syrup-200ml", image: "/products/rv9-rjuv9-liv-fit-syrup-200ml.jpg", name: "Rjuv9 Liv Fit Syrup 200ml", price: "Rs. 187" },
  { slug: "rv9-rjuv9-finesse-indian-tea-250gm", image: "/products/rv9-rjuv9-finesse-indian-tea-250gm.jpg", name: "Rjuv9 Finesse Indian Tea 250gm", price: "Rs. 225" },
  { slug: "rv9-git14-digestive-drops-15ml", image: "/products/rv9-git14-digestive-drops-15ml.jpg", name: "GIT14 Digestive Drops 15ml", price: "Rs. 999" },
  { slug: "rv9-body-bar-70gm", image: "/products/rv9-body-bar-70gm.jpg", name: "Body Bar 70gm", price: "Rs. 233" },
  { slug: "rv9-rjuv9-nuva-juice-500ml", image: "/products/rv9-rjuv9-nuva-juice-500ml.jpg", name: "RJUV9  Nuva Juice 500ml", price: "Rs. 1,499" },
];
const SLUG = "riv9";

export default function Riv9Page() {
  return (
    <div className="pt-20">

      {/* ── Brand Hero ── */}
      <section className="relative py-24 bg-gradient-to-br from-[#1A0A3A] to-[#2A1A5A] overflow-hidden">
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
                Advanced Detox &amp; Cellular Wellness
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6" style={{ fontFamily: "var(--font-playfair)" }}>
              Riv9
            </h1>
            <p className="text-white/75 text-xl leading-relaxed mb-8">
              Your body&apos;s ability to cleanse itself is extraordinary. Riv9 formulations are designed to support, amplify, and sustain your natural detoxification and immune response systems.
            </p>
            <div className="flex flex-wrap gap-3">
              {["GMP Certified", "Lab Tested", "FSSAI Approved", "Natural Ingredients"].map((cert) => (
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
              <h2 className="text-4xl font-bold text-[#1A3A2A] mb-6" style={{ fontFamily: "var(--font-playfair)" }}>About Riv9</h2>
              <p className="text-[#6A6A6A] leading-relaxed mb-6">
                Riv9 was created for the modern individual who faces an unprecedented toxic burden — from environmental pollutants to food additives to metabolic waste accumulation. Our formulations respect the body&apos;s inherent cleansing intelligence while providing targeted nutritional support for the organs and pathways responsible for detoxification.
              </p>
              <p className="text-[#6A6A6A] leading-relaxed">
                True detoxification is not a dramatic purge — it is the ongoing, sustained support of the liver, kidneys, gut, lymphatics, and skin as they perform their natural cleansing functions. Riv9 formulations are designed for daily use, not crisis intervention.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2 text-xs tracking-[0.2em] uppercase font-medium mb-2" style={{ color: accentColor }}>Key Ingredients</div>
              {[
                { name: "Milk Thistle (Silymarin 80%)", desc: "The most clinically validated liver-protective herb — standardised to 80% Silymarin for therapeutic efficacy." },
                { name: "N-Acetyl Cysteine (NAC)", desc: "Precursor to glutathione — the body's master antioxidant and primary liver detox compound." },
                { name: "Dandelion Root Extract", desc: "Traditional liver and bile-supportive herb with diuretic and digestive properties." },
                { name: "Artichoke Leaf Extract", desc: "Supports bile production and liver cell regeneration — key for fat-soluble toxin clearance." },
                { name: "Triphala Complex", desc: "Ayurvedic digestive trifecta for gut-based toxin clearance and microbiome support." },
                { name: "Activated Charcoal", desc: "Used in Phase 1 for gut-level adsorption of toxins — highly targeted, acute use ingredient." },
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
            <h2 className="text-3xl font-bold text-[#1A3A2A]" style={{ fontFamily: "var(--font-playfair)" }}>Riv9 Products</h2>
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
                {brandProducts.map((p) => (
                  <Link
                    key={p.slug}
                    href={`/products/${p.slug}`}
                    className="bg-white rounded-2xl border border-[#E8E4DC] overflow-hidden group hover:shadow-md transition-shadow"
                  >
                    <div className="relative aspect-square bg-white p-4">
                      <Image src={p.image} alt={p.name} fill className="object-contain p-2" />
                    </div>
                    <div className="px-4 py-3 border-t border-[#E8E4DC]">
                      <p className="text-xs text-[#6A6A6A] mb-1">RJUV9</p>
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
          <p className="text-white/70 mb-8 max-w-xl mx-auto">Riv9 is one of nine purpose-built brands in the Desi Hub wellness ecosystem.</p>
          <Link href="/brands" className="inline-flex items-center gap-2 px-8 py-4 bg-[#C9A84C] text-white font-medium rounded-full hover:bg-[#A8893C] transition-colors group">
            View All Brands
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>

    </div>
  );
}
