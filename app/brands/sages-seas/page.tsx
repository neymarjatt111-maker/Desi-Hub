import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Sages & Seas — Premium Botanical Wellness | Desi Hub",
  description: "Sages & Seas combines the wisdom of land-based Ayurvedic herbs and ocean-derived bioactives for premium functional wellness formulations.",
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

const accentColor = "#9A7AB8";

const brandProducts = [
  // brand: "Sages & Seas"
  { slug: "ss-sages-and-seas-tulsi-p5-30ml", image: "/products/ss-sages-and-seas-tulsi-p5-30ml.png", name: "Sages and Seas Tulsi P5++ 30ml", price: "Rs. 249" },
  { slug: "ss-sages-and-seas-gluco-balance-60-capsules", image: "/products/ss-sages-and-seas-gluco-balance-60-capsules.png", name: "Sages and Seas Gluco Balance 60 Capsules", price: "Rs. 749" },
  { slug: "ss-sages-and-seas-nasal-drops-15ml", image: "/products/ss-sages-and-seas-nasal-drops-15ml.jpg", name: "Sages and Seas Nasal Drops 15ml", price: "Rs. 655" },
  { slug: "ss-sages-and-seas-super-colon-cleanser-30-tablets", image: "/products/ss-sages-and-seas-super-colon-cleanser-30-tablets.jpg", name: "Sages and Seas Super Colon Cleanser - 30 Tablets", price: "Rs. 800" },
  { slug: "ss-sages-and-seas-4well-alkaline-drops-30ml", image: "/products/ss-sages-and-seas-4well-alkaline-drops-30ml.jpg", name: "Sages and Seas 4well Alkaline Drops 30ml", price: "Rs. 1,299" },
  { slug: "ss-sages-and-seas-noni-gold-with-giloy-and-amalaki-syrup-1-litre", image: "/products/ss-sages-and-seas-noni-gold-with-giloy-and-amalaki-syrup-1-litre.jpg", name: "Sages and Seas Noni Gold with Giloy and Amalaki Syrup 1 Litre", price: "Rs. 1,266" },
  { slug: "ss-sages-and-seas-piles-ointment-15g", image: "/products/ss-sages-and-seas-piles-ointment-15g.jpg", name: "Sages and  Seas Piles Ointment 15g", price: "Rs. 374" },
  { slug: "ss-sages-seas-aloevera-gold-with-orange-juice-1-litre", image: "/products/ss-sages-seas-aloevera-gold-with-orange-juice-1-litre.png", name: "Sages & Seas Aloevera Gold with Orange Juice 1 Litre", price: "Rs. 562" },
  { slug: "ss-sages-and-seas-aloe-vera-gold-with-berries-syrup-1-litre", image: "/products/ss-sages-and-seas-aloe-vera-gold-with-berries-syrup-1-litre.jpg", name: "Sages and Seas Aloe Vera Gold with Berries Syrup 1 Litre", price: "Rs. 1,266" },
  { slug: "ss-sages-and-seas-triphala-gold-with-aloe-vera-juice-1-litre", image: "/products/ss-sages-and-seas-triphala-gold-with-aloe-vera-juice-1-litre.jpg", name: "Sages and  Seas Triphala Gold with Aloe Vera Juice 1 Litre", price: "Rs. 1,499" },
  { slug: "ss-sages-and-seas-lipo-balance-tablets", image: "/products/ss-sages-and-seas-lipo-balance-tablets.jpg", name: "Sages and  Seas LIPO Balance Tablets", price: "Rs. 1,199" },
  { slug: "ss-sages-and-seas-cough-syrup", image: "/products/ss-sages-and-seas-cough-syrup.jpg", name: "Sages and Seas Cough Syrup", price: "Rs. 468" },
  { slug: "ss-sages-and-seas-thyro-tablets", image: "/products/ss-sages-and-seas-thyro-tablets.jpg", name: "Sages and Seas Thyro Tablets", price: "Rs. 749" },
  { slug: "ss-sages-and-seas-pros-sanjeevani-tablets", image: "/products/ss-sages-and-seas-pros-sanjeevani-tablets.jpg", name: "Sages and Seas Pros Sanjeevani Tablets", price: "Rs. 859" },
  { slug: "ss-sages-and-seas-calbhas-tablets", image: "/products/ss-sages-and-seas-calbhas-tablets.jpg", name: "Sages and Seas Calbhas Tablets", price: "Rs. 655" },
  { slug: "ss-sages-and-seas-swaas-sanjeevani-syrup", image: "/products/ss-sages-and-seas-swaas-sanjeevani-syrup.jpg", name: "Sages and Seas Swaas Sanjeevani Syrup", price: "Rs. 655" },
  { slug: "ss-sages-and-seas-shilajeet-capsule", image: "/products/ss-sages-and-seas-shilajeet-capsule.jpg", name: "Sages and Seas Shilajeet Capsule", price: "Rs. 1,406" },
  { slug: "ss-sages-and-seas-sarv-sanjeevani-syrup", image: "/products/ss-sages-and-seas-sarv-sanjeevani-syrup.jpg", name: "Sages and Seas Sarv sanjeevani syrup", price: "Rs. 562" },
  { slug: "ss-sages-and-seas-naari-sanjeevani-syrup", image: "/products/ss-sages-and-seas-naari-sanjeevani-syrup.jpg", name: "Sages and Seas Naari sanjeevani syrup", price: "Rs. 499" },
  { slug: "ss-sages-and-seas-rakt-shodhak-syrup", image: "/products/ss-sages-and-seas-rakt-shodhak-syrup.jpg", name: "Sages and Seas Rakt Shodhak Syrup", price: "Rs. 413" },
  { slug: "ss-sages-and-seas-stone-flush-syrup", image: "/products/ss-sages-and-seas-stone-flush-syrup.jpg", name: "Sages and Seas Stone Flush Syrup", price: "Rs. 499" },
  { slug: "ss-sages-and-seas-liver-sanjeevani-syrup", image: "/products/ss-sages-and-seas-liver-sanjeevani-syrup.jpg", name: "Sages and Seas Liver Sanjeevani Syrup", price: "Rs. 499" },
  { slug: "ss-sages-and-seas-haemogrow-syrup", image: "/products/ss-sages-and-seas-haemogrow-syrup.jpg", name: "Sages and Seas Haemogrow Syrup", price: "Rs. 440" },
  { slug: "ss-sages-and-seas-naari-sanjeevani-tablets", image: "/products/ss-sages-and-seas-naari-sanjeevani-tablets.jpg", name: "Sages and Seas Naari Sanjeevani Tablets", price: "Rs. 540" },
  { slug: "ss-sages-and-seas-lbp-balance-tablets", image: "/products/ss-sages-and-seas-lbp-balance-tablets.jpg", name: "Sages and Seas LBP Balance Tablets", price: "Rs. 1,266" },
  { slug: "ss-sages-and-seas-hbp-balance-tablets", image: "/products/ss-sages-and-seas-hbp-balance-tablets.jpg", name: "Sages and Seas HBP Balance Tablets", price: "Rs. 937" },
  { slug: "ss-sages-and-seas-consti-kill-tablets", image: "/products/ss-sages-and-seas-consti-kill-tablets.jpg", name: "Sages and Seas Consti Kill Tablets", price: "Rs. 506" },
  { slug: "ss-sages-and-seas-pile-o-tab", image: "/products/ss-sages-and-seas-pile-o-tab.jpg", name: "Sages and Seas Pile-O-Tab", price: "Rs. 599" },
  { slug: "ss-sages-and-seas-karela-jamun-juice", image: "/products/ss-sages-and-seas-karela-jamun-juice.jpg", name: "Sages and  Seas  Karela Jamun Juice", price: "Rs. 799" },
  { slug: "ss-sages-and-seas-giloy-5g", image: "/products/ss-sages-and-seas-giloy-5g.jpg", name: "Sages and  Seas Giloy 5G", price: "Rs. 749" },
  { slug: "ss-sages-and-seas-d-care-tablets", image: "/products/ss-sages-and-seas-d-care-tablets.jpg", name: "Sages and Seas D Care Tablets", price: "Rs. 468" },
];
const SLUG = "sages-seas";

export default function SagesSeasPage() {
  return (
    <div className="pt-20">

      {/* ── Brand Hero ── */}
      <section className="relative py-24 bg-gradient-to-br from-[#2A1A4A] to-[#4A2A6A] overflow-hidden">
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
                Premium Botanical Wellness Formulations
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6" style={{ fontFamily: "var(--font-playfair)" }}>
              Sages &amp; Seas
            </h1>
            <p className="text-white/75 text-xl leading-relaxed mb-8">
              Where ancient forest wisdom meets ocean-derived nutrition. Sages &amp; Seas draws from the world&apos;s most powerful botanical and marine sources to create wellness formulations of exceptional depth and potency.
            </p>
            <div className="flex flex-wrap gap-3">
              {["GMP Certified", "Lab Tested", "Organic Sourced", "FSSAI", "Vegan Friendly"].map((cert) => (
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
              <h2 className="text-4xl font-bold text-[#1A3A2A] mb-6" style={{ fontFamily: "var(--font-playfair)" }}>About Sages &amp; Seas</h2>
              <p className="text-[#6A6A6A] leading-relaxed mb-6">
                Sages &amp; Seas was inspired by the recognition that nature&apos;s most powerful wellness ingredients come from two distinct worlds: the ancient herbal traditions of the Indian subcontinent&apos;s mountains and forests, and the rich nutritional reserves of the world&apos;s oceans. We bridge these worlds.
              </p>
              <p className="text-[#6A6A6A] leading-relaxed">
                Premium botanical wellness requires premium sourcing, extraction, and formulation science. Every Sages &amp; Seas product is held to the highest standards of botanical authenticity and bioactive concentration — never diluted, never misrepresented.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2 text-xs tracking-[0.2em] uppercase font-medium mb-2" style={{ color: accentColor }}>Key Ingredients</div>
              {[
                { name: "Spirulina (Arthrospira platensis)", desc: "Ocean-grown microalgae — one of nature's most complete nutrition sources with 60–70% protein content." },
                { name: "Ashwagandha KSM-66", desc: "World's most studied Ashwagandha extract — standardised to 5% withanolides for consistent efficacy." },
                { name: "Moringa Leaf Extract", desc: "The 'miracle tree' leaf — nutritionally dense with essential amino acids, iron, and calcium." },
                { name: "Chlorella Growth Factor (CGF)", desc: "Nucleotide-peptide complex from Chlorella that supports cellular regeneration and detoxification." },
                { name: "Sea Kelp Extract", desc: "Natural iodine and trace mineral source from certified sustainable ocean harvesting." },
                { name: "Brahmi (Bacopa monnieri)", desc: "Clinically studied cognitive enhancer and adaptogen with a 3000-year Ayurvedic history." },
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
            <h2 className="text-3xl font-bold text-[#1A3A2A]" style={{ fontFamily: "var(--font-playfair)" }}>Sages &amp; Seas Products</h2>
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
                      <p className="text-xs text-[#6A6A6A] mb-1">Sages & Seas</p>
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
          <p className="text-white/70 mb-8 max-w-xl mx-auto">Sages &amp; Seas is one of nine purpose-built brands in the Desi Hub wellness ecosystem.</p>
          <Link href="/brands" className="inline-flex items-center gap-2 px-8 py-4 bg-[#C9A84C] text-white font-medium rounded-full hover:bg-[#A8893C] transition-colors group">
            View All Brands
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>

    </div>
  );
}
