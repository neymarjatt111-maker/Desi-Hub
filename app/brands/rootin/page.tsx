import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Rootin — Digestive Wellness & Ayurvedic Nutrition | Desi Hub",
  description: "Rootin offers scientifically validated Ayurvedic digestive formulations including Triphala Gold, detox blends, and comprehensive gut health products.",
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

const accentColor = "#C4845A";

const brandProducts = [
  // brand: "Rootin"
  { slug: "rt-rootin-fiber-complex-mango-flavour-200g", image: "/products/rt-rootin-fiber-complex-mango-flavour-200g.jpg", name: "Rootin Fiber Complex - Mango Flavour 200g", price: "Rs. 3,000" },
  { slug: "rt-rootin-instant-energy-formula-mango-flavour-100-gm", image: "/products/rt-rootin-instant-energy-formula-mango-flavour-100-gm.jpg", name: "Rootin instant energy formula - Mango Flavour 100 gm", price: "Rs. 1,100" },
  { slug: "rt-rootin-instant-energy-formula-pineapple-flavour-100-gm", image: "/products/rt-rootin-instant-energy-formula-pineapple-flavour-100-gm.jpg", name: "Rootin instant energy formula - PineApple Flavour 100 gm", price: "Rs. 1,100" },
  { slug: "rt-rootin-instant-energy-formula-cinnamon-flavour-100-gm", image: "/products/rt-rootin-instant-energy-formula-cinnamon-flavour-100-gm.jpg", name: "Rootin instant energy formula - Cinnamon Flavour 100 gm", price: "Rs. 1,100" },
  { slug: "rt-rootin-instant-energy-formula-ginger-flavour-100-gm", image: "/products/rt-rootin-instant-energy-formula-ginger-flavour-100-gm.jpg", name: "Rootin instant energy formula - Ginger Flavour 100 gm", price: "Rs. 889" },
  { slug: "rt-rootin-unflavoured-protein-250-gm", image: "/products/rt-rootin-unflavoured-protein-250-gm.jpg", name: "Rootin Unflavoured Protein 250 gm", price: "Rs. 2,300" },
  { slug: "rt-rootin-nutritional-shake-mix-butter-scotch-flavour-500-gm", image: "/products/rt-rootin-nutritional-shake-mix-butter-scotch-flavour-500-gm.jpg", name: "Rootin Nutritional Shake Mix Butter Scotch Flavour 500 gm", price: "Rs. 2,300" },
  { slug: "rt-rootin-nutritional-shake-mix-kulfi-flavour-500-gm", image: "/products/rt-rootin-nutritional-shake-mix-kulfi-flavour-500-gm.jpg", name: "Rootin Nutritional Shake Mix Kulfi Flavour 500 gm", price: "Rs. 2,300" },
  { slug: "rt-rootin-nutritional-shake-mix-cookies-and-cream-flavour-500-gm", image: "/products/rt-rootin-nutritional-shake-mix-cookies-and-cream-flavour-500-gm.jpg", name: "Rootin Nutritional Shake Mix Cookies and Cream Flavour 500 gm", price: "Rs. 2,300" },
  { slug: "rt-rootin-nutritional-shake-mix-cafe-mocha-flavour-500-gm", image: "/products/rt-rootin-nutritional-shake-mix-cafe-mocha-flavour-500-gm.jpg", name: "Rootin Nutritional Shake Mix Cafe Mocha Flavour 500 gm", price: "Rs. 1,779" },
  { slug: "rt-rootin-nutritional-shake-mix-banana-ice-cream-flavour-500-gm", image: "/products/rt-rootin-nutritional-shake-mix-banana-ice-cream-flavour-500-gm.jpg", name: "Rootin Nutritional Shake Mix Banana ice cream Flavour 500 gm", price: "Rs. 2,300" },
  { slug: "rt-rootin-nutritional-shake-mix-blueberry-and-nuts-flavour-500-gm", image: "/products/rt-rootin-nutritional-shake-mix-blueberry-and-nuts-flavour-500-gm.jpg", name: "Rootin Nutritional Shake Mix Blueberry and nuts Flavour 500 gm", price: "Rs. 1,779" },
  { slug: "rt-rootin-nutritional-shake-mix-strawberry-flavour-500-gm", image: "/products/rt-rootin-nutritional-shake-mix-strawberry-flavour-500-gm.jpg", name: "Rootin Nutritional Shake Mix Strawberry Flavour 500 gm", price: "Rs. 1,779" },
  { slug: "rt-rootin-nutritional-shake-mix-mango-flavour-500-gm", image: "/products/rt-rootin-nutritional-shake-mix-mango-flavour-500-gm.jpg", name: "Rootin Nutritional Shake Mix Mango Flavour 500 gm", price: "Rs. 1,779" },
  { slug: "rt-rootin-all-greens-powder-250-gm-mint-flavour", image: "/products/rt-rootin-all-greens-powder-250-gm-mint-flavour.jpg", name: "Rootin All Greens Powder 250 gm (Mint Flavour)", price: "Rs. 3,000" },
  { slug: "rt-rootin-nano-curcumin-latte-kulfi-flavour-500-gm", image: "/products/rt-rootin-nano-curcumin-latte-kulfi-flavour-500-gm.jpg", name: "Rootin Nano Curcumin Latte Kulfi Flavour 500 gm", price: "Rs. 2,199" },
  { slug: "rt-rootin-nano-curcumin-latte-mango-flavour-500-gm", image: "/products/rt-rootin-nano-curcumin-latte-mango-flavour-500-gm.jpg", name: "Rootin Nano Curcumin Latte Mango Flavour 500 gm", price: "Rs. 2,199" },
];
const SLUG = "rootin";

export default function RootinPage() {
  return (
    <div className="pt-20">

      {/* ── Brand Hero ── */}
      <section className="relative py-24 bg-gradient-to-br from-[#4A2A0A] to-[#6A3A1A] overflow-hidden">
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
                Digestive Wellness &amp; Ayurvedic Nutrition
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6" style={{ fontFamily: "var(--font-playfair)" }}>
              Rootin
            </h1>
            <p className="text-white/75 text-xl leading-relaxed mb-8">
              Your gut is your second brain. Rootin&apos;s clinically inspired Ayurvedic formulations restore digestive balance, support detoxification, and build the foundation for whole-body wellness.
            </p>
            <div className="flex flex-wrap gap-3">
              {["GMP Certified", "Ayurvedic License", "FSSAI Approved", "Lab Tested", "AYUSH Compliant"].map((cert) => (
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
              <h2 className="text-4xl font-bold text-[#1A3A2A] mb-6" style={{ fontFamily: "var(--font-playfair)" }}>About Rootin</h2>
              <p className="text-[#6A6A6A] leading-relaxed mb-6">
                Rootin was built on the Ayurvedic understanding that digestive health is the cornerstone of all wellness. In Ayurveda, &apos;Agni&apos; (digestive fire) is considered the root of health — and Rootin&apos;s formulations are designed to kindle, balance, and sustain Agni through botanicals with both classical pedigree and modern scientific validation.
              </p>
              <p className="text-[#6A6A6A] leading-relaxed">
                We bridge the ancient and the contemporary: every Rootin product is grounded in classical Ayurvedic texts while being evaluated through modern nutritional science. We do not choose between tradition and evidence — we demand both.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2 text-xs tracking-[0.2em] uppercase font-medium mb-2" style={{ color: accentColor }}>Key Ingredients</div>
              {[
                { name: "Haritaki (Terminalia chebula)", desc: "The first fruit of Triphala — a powerful digestive tonic and rejuvenating herb revered in Ayurveda for over 5000 years." },
                { name: "Bibhitaki (Terminalia bellirica)", desc: "The second fruit — supports respiratory health, reduces Kapha accumulation, and promotes elimination." },
                { name: "Amalaki (Emblica officinalis)", desc: "Indian Gooseberry — the richest natural source of Vitamin C, a powerful antioxidant and Pitta-balancing herb." },
                { name: "Aloe Vera Gel (Aloe barbadensis)", desc: "Certified organic aloe vera gel supporting intestinal lining integrity, inflammation reduction, and hydration." },
                { name: "Trikatu (Three Pungents)", desc: "Ginger, Black Pepper, Long Pepper — the Ayurvedic digestive fire kindler that enhances bioavailability." },
                { name: "Senna Leaf Extract", desc: "Natural laxative used in short-term detox protocols for gentle, effective bowel regulation." },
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
            <h2 className="text-3xl font-bold text-[#1A3A2A]" style={{ fontFamily: "var(--font-playfair)" }}>Rootin Products</h2>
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
                      <p className="text-xs text-[#6A6A6A] mb-1">Rootin</p>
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
          <p className="text-white/70 mb-8 max-w-xl mx-auto">Rootin is one of nine purpose-built brands in the Desi Hub wellness ecosystem.</p>
          <Link href="/brands" className="inline-flex items-center gap-2 px-8 py-4 bg-[#C9A84C] text-white font-medium rounded-full hover:bg-[#A8893C] transition-colors group">
            View All Brands
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>

    </div>
  );
}
