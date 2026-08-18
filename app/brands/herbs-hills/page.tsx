import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Herbs & Hills — Ayurvedic Wellness & Natural Remedies | Desi Hub",
  description: "Experience the power of authentic Ayurvedic formulations from Herbs & Hills. Pain relief, joint care, and holistic wellness rooted in ancient wisdom.",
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

const accentColor = "#D4A574";

const brandProducts = [
  // brand: "Herbs & Hills"
  { slug: "hh-herbs-hills-coconut-hair-shampoo-300ml", image: "/products/hh-herbs-hills-coconut-hair-shampoo-300ml.jpg", name: "Herbs & Hills Coconut Hair Shampoo - 300ml", price: "Rs. 750" },
  { slug: "hh-herbs-hills-organic-virgin-coconut-oil-300ml", image: "/products/hh-herbs-hills-organic-virgin-coconut-oil-300ml.jpg", name: "Herbs & Hills Organic Virgin Coconut Oil - 300ml", price: "Rs. 750" },
  { slug: "hh-herbs-hills-coconut-hair-conditioner-300ml", image: "/products/hh-herbs-hills-coconut-hair-conditioner-300ml.jpg", name: "Herbs & Hills Coconut Hair Conditioner - 300ml", price: "Rs. 750" },
  { slug: "hh-herbs-hills-organic-virgin-coconut-oil-20ml", image: "/products/hh-herbs-hills-organic-virgin-coconut-oil-20ml.jpg", name: "Herbs & Hills Organic Virgin Coconut Oil - 20ml", price: "Rs. 61" },
  { slug: "hh-herbs-hills-coconut-hair-shampoo-100ml", image: "/products/hh-herbs-hills-coconut-hair-shampoo-100ml.jpg", name: "Herbs & Hills Coconut Hair Shampoo - 100ml", price: "Rs. 222" },
  { slug: "hh-herbs-hills-coconut-hair-conditioner-100ml", image: "/products/hh-herbs-hills-coconut-hair-conditioner-100ml.jpg", name: "Herbs & Hills Coconut Hair Conditioner - 100ml", price: "Rs. 290" },
  { slug: "hh-herbs-hills-organic-virgin-coconut-oil-100ml", image: "/products/hh-herbs-hills-organic-virgin-coconut-oil-100ml.jpg", name: "Herbs & Hills Organic Virgin Coconut Oil - 100ml", price: "Rs. 222" },
  { slug: "hh-herbs-hills-hand-body-lotion-50ml", image: "/products/hh-herbs-hills-hand-body-lotion-50ml.jpg", name: "Herbs & Hills - Hand & Body Lotion - 50ml", price: "Rs. 199" },
  { slug: "hh-herbs-hills-clarifying-tea-tree-face-wash-50ml", image: "/products/hh-herbs-hills-clarifying-tea-tree-face-wash-50ml.jpg", name: "Herbs & Hills - Clarifying Tea Tree Face Wash - 50ml", price: "Rs. 150" },
  { slug: "hh-herbs-hills-hair-guard-anti-hair-fall-shampoo-50ml", image: "/products/hh-herbs-hills-hair-guard-anti-hair-fall-shampoo-50ml.jpg", name: "Herbs & Hills - Hair Guard Anti-Hair Fall Shampoo -50ml", price: "Rs. 230" },
  { slug: "hh-herbs-hills-daily-moisturizer-50g", image: "/products/hh-herbs-hills-daily-moisturizer-50g.jpg", name: "Herbs & Hills - Daily Moisturizer 50g", price: "Rs. 199" },
  { slug: "hh-herbs-hills-glutathione-complexion-face-wash-50ml", image: "/products/hh-herbs-hills-glutathione-complexion-face-wash-50ml.jpg", name: "Herbs & Hills - Glutathione Complexion Face Wash - 50ml", price: "Rs. 199" },
  { slug: "hh-herbs-hills-charcoal-face-wash-50ml", image: "/products/hh-herbs-hills-charcoal-face-wash-50ml.jpg", name: "Herbs & Hills - Charcoal Face Wash  - 50ml", price: "Rs. 149" },
  { slug: "hh-miniature-packaging-deep-cleansing-moisturising-shampoo-20ml", image: "/products/hh-miniature-packaging-deep-cleansing-moisturising-shampoo-20ml.jpg", name: "Miniature packaging - Deep Cleansing & Moisturising shampoo 20ml", price: "Rs. 61" },
  { slug: "hh-miniature-packaging-charcoal-peel-off-facemask-20g", image: "/products/hh-miniature-packaging-charcoal-peel-off-facemask-20g.jpg", name: "Miniature packaging - Charcoal Peel Off Facemask 20g", price: "Rs. 99" },
  { slug: "hh-miniature-packaging-charcoal-face-wash-20g", image: "/products/hh-miniature-packaging-charcoal-face-wash-20g.jpg", name: "Miniature packaging - Charcoal Face Wash 20g", price: "Rs. 80" },
  { slug: "hh-miniature-packaging-blossome-day-cream-20g", image: "/products/hh-miniature-packaging-blossome-day-cream-20g.jpg", name: "Miniature packaging - Blossome Day Cream 20g", price: "Rs. 169" },
  { slug: "hh-miniature-packaging-shaving-gel-20ml", image: "/products/hh-miniature-packaging-shaving-gel-20ml.jpg", name: "Miniature packaging - Shaving Gel 20ml", price: "Rs. 129" },
  { slug: "hh-miniature-packaging-hand-body-lotion-20ml", image: "/products/hh-miniature-packaging-hand-body-lotion-20ml.jpg", name: "Miniature packaging - Hand & Body Lotion 20ml", price: "Rs. 89" },
  { slug: "hh-miniature-packaging-glutathione-complexion-face-wash-20g", image: "/products/hh-miniature-packaging-glutathione-complexion-face-wash-20g.jpg", name: "Miniature packaging - Glutathione Complexion Face Wash 20g", price: "Rs. 115" },
  { slug: "hh-miniature-packaging-daily-moisturizer-20g", image: "/products/hh-miniature-packaging-daily-moisturizer-20g.jpg", name: "Miniature packaging - Daily Moisturizer 20g", price: "Rs. 99" },
  { slug: "hh-miniature-packaging-anti-acne-face-pack-20g", image: "/products/hh-miniature-packaging-anti-acne-face-pack-20g.jpg", name: "Miniature packaging - Anti Acne face pack 20g", price: "Rs. 129" },
  { slug: "hh-miniature-packaging-after-shave-balm-20g", image: "/products/hh-miniature-packaging-after-shave-balm-20g.jpg", name: "Miniature packaging - After Shave Balm 20g", price: "Rs. 109" },
  { slug: "hh-herbs-hills-6-steps-insta-glow-facial-kit", image: "/products/hh-herbs-hills-6-steps-insta-glow-facial-kit.jpg", name: "Herbs & Hills 6 Steps Insta Glow Facial Kit", price: "Rs. 2,499" },
  { slug: "hh-herbs-hills-anti-acne-face-pack-100-gram", image: "/products/hh-herbs-hills-anti-acne-face-pack-100-gram.jpg", name: "Herbs & Hills Anti Acne face pack 100 gram", price: "Rs. 400" },
  { slug: "hh-herbs-hills-hair-guard-anti-hair-fall-shampoo-225-ml", image: "/products/hh-herbs-hills-hair-guard-anti-hair-fall-shampoo-225-ml.jpg", name: "Herbs & Hills Hair Guard Anti-Hair Fall Shampoo 225 ml", price: "Rs. 533" },
  { slug: "hh-herbs-hills-blossome-day-cream-50gm", image: "/products/hh-herbs-hills-blossome-day-cream-50gm.jpg", name: "Herbs & Hills Blossome Day Cream 50gm", price: "Rs. 575" },
  { slug: "hh-herbs-hills-pain-relief-oil-100ml", image: "/products/hh-herbs-hills-pain-relief-oil-100ml.jpg", name: "Herbs & Hills Pain Relief Oil 100ml", price: "Rs. 805" },
  { slug: "hh-herbs-hills-natural-hand-wash-300ml", image: "/products/hh-herbs-hills-natural-hand-wash-300ml.jpg", name: "Herbs & Hills Natural Hand Wash 300ml", price: "Rs. 460" },
  { slug: "hh-herbs-hills-multani-mitti-body-cleanser-100gm", image: "/products/hh-herbs-hills-multani-mitti-body-cleanser-100gm.jpg", name: "Herbs & Hills Multani Mitti Body Cleanser 100gm", price: "Rs. 82" },
  { slug: "hh-herbs-hills-honey-kesar-herbal-body-cleanser-100gm", image: "/products/hh-herbs-hills-honey-kesar-herbal-body-cleanser-100gm.jpg", name: "Herbs & Hills Honey Kesar Herbal Body Cleanser 100gm", price: "Rs. 82" },
  { slug: "hh-herbs-hills-daily-care-hair-oil-200ml", image: "/products/hh-herbs-hills-daily-care-hair-oil-200ml.jpg", name: "Herbs & Hills Daily Care Hair Oil 200ml", price: "Rs. 510" },
  { slug: "hh-herbs-hills-de-fall-premium-hair-care-oil-200ml", image: "/products/hh-herbs-hills-de-fall-premium-hair-care-oil-200ml.jpg", name: "Herbs & Hills De Fall Premium Hair Care Oil 200ml", price: "Rs. 1,035" },
  { slug: "hh-herbs-hills-anti-septic-cream-100g", image: "/products/hh-herbs-hills-anti-septic-cream-100g.jpg", name: "Herbs & Hills Anti Septic Cream 100g", price: "Rs. 480" },
  { slug: "hh-herbs-hills-anti-blemish-cream-100g", image: "/products/hh-herbs-hills-anti-blemish-cream-100g.jpg", name: "Herbs & Hills Anti Blemish Cream 100g", price: "Rs. 480" },
  { slug: "hh-herbs-hills-anti-ageing-night-cream-50ml", image: "/products/hh-herbs-hills-anti-ageing-night-cream-50ml.jpg", name: "Herbs & Hills Anti Ageing Night Cream 50ml", price: "Rs. 440" },
  { slug: "hh-herbs-hills-hydrating-under-eye-gel-50ml", image: "/products/hh-herbs-hills-hydrating-under-eye-gel-50ml.jpg", name: "Herbs & Hills Hydrating Under Eye Gel 50ml", price: "Rs. 415" },
  { slug: "hh-herbs-hills-overnight-hair-repair-tonic-100ml", image: "/products/hh-herbs-hills-overnight-hair-repair-tonic-100ml.jpg", name: "Herbs & Hills Overnight Hair Repair Tonic 100ml", price: "Rs. 280" },
  { slug: "hh-herbs-hills-all-plant-daily-repair-shampoo-100ml", image: "/products/hh-herbs-hills-all-plant-daily-repair-shampoo-100ml.jpg", name: "Herbs & Hills All Plant Daily Repair Shampoo 100ml", price: "Rs. 205" },
  { slug: "hh-herbs-hills-all-plant-daily-repair-hair-conditioner-100ml", image: "/products/hh-herbs-hills-all-plant-daily-repair-hair-conditioner-100ml.jpg", name: "Herbs & Hills All Plant Daily Repair Hair Conditioner 100ml", price: "Rs. 260" },
  { slug: "hh-herbs-hills-all-plant-daily-repair-hair-conditioner-250ml", image: "/products/hh-herbs-hills-all-plant-daily-repair-hair-conditioner-250ml.jpg", name: "Herbs & Hills All Plant Daily Repair Hair Conditioner 250ml", price: "Rs. 600" },
  { slug: "hh-herbs-hills-de-fall-hair-oil-100ml", image: "/products/hh-herbs-hills-de-fall-hair-oil-100ml.jpg", name: "Herbs & Hills De Fall Hair Oil 100ml", price: "Rs. 427" },
  { slug: "hh-herbs-hills-charcoal-face-wash", image: "/products/hh-herbs-hills-charcoal-face-wash.jpg", name: "Herbs & Hills Charcoal Face Wash", price: "Rs. 345" },
  { slug: "hh-herbs-hills-all-plant-daily-repair-shampoo-250ml", image: "/products/hh-herbs-hills-all-plant-daily-repair-shampoo-250ml.jpg", name: "Herbs & Hills All Plant Daily Repair Shampoo 250ml", price: "Rs. 635" },
  { slug: "hh-herbs-hills-clarifying-tea-tree-face-wash-100ml", image: "/products/hh-herbs-hills-clarifying-tea-tree-face-wash-100ml.jpg", name: "Herbs & Hills Clarifying Tea Tree Face Wash 100ml", price: "Rs. 265" },
  { slug: "hh-herbs-hills-glutathione-complexion-face-wash-100-ml", image: "/products/hh-herbs-hills-glutathione-complexion-face-wash-100-ml.jpg", name: "Herbs & Hills Glutathione Complexion Face Wash 100 ml", price: "Rs. 480" },
  { slug: "hh-herbs-hills-papaya-complexion-bar-100gm", image: "/products/hh-herbs-hills-papaya-complexion-bar-100gm.jpg", name: "Herbs & Hills Papaya Complexion Bar 100gm", price: "Rs. 185" },
  { slug: "hh-herbs-hills-tea-tree-germ-protection-bar-100gm", image: "/products/hh-herbs-hills-tea-tree-germ-protection-bar-100gm.jpg", name: "Herbs & Hills Tea Tree Germ Protection Bar 100gm", price: "Rs. 220" },
  { slug: "hh-herbs-hills-hand-body-lotion-250ml", image: "/products/hh-herbs-hills-hand-body-lotion-250ml.jpg", name: "Herbs & Hills Hand & Body Lotion 250ml", price: "Rs. 560" },
  { slug: "hh-herbs-hills-charcoal-peel-off-facemask-100g", image: "/products/hh-herbs-hills-charcoal-peel-off-facemask-100g.jpg", name: "Herbs & HIlls Charcoal Peel Off Facemask 100g", price: "Rs. 480" },
  { slug: "hh-herbs-hills-face-scrub-100g", image: "/products/hh-herbs-hills-face-scrub-100g.jpg", name: "Herbs & Hills Face Scrub 100g", price: "Rs. 480" },
  { slug: "hh-herbs-hills-daily-moisturizer-100g", image: "/products/hh-herbs-hills-daily-moisturizer-100g.jpg", name: "Herbs & Hills Daily Moisturizer 100g", price: "Rs. 399" },
  { slug: "hh-herbs-hills-after-shave-balm", image: "/products/hh-herbs-hills-after-shave-balm.jpg", name: "Herbs & Hills After Shave Balm", price: "Rs. 399" },
  { slug: "hh-herbs-hills-deep-cleansing-moisturising-shampoo-150-ml", image: "/products/hh-herbs-hills-deep-cleansing-moisturising-shampoo-150-ml.jpg", name: "Herbs & Hills Deep Cleansing & Moisturising shampoo 150 ml", price: "Rs. 430" },
];
const SLUG = "herbs-hills";

export default function HerbsHillsPage() {
  return (
    <div className="pt-20">

      {/* ── Brand Hero ── */}
      <section className="relative py-24 bg-gradient-to-br from-[#5A2A0A] to-[#8B4513] overflow-hidden">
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
                Ayurvedic Wellness &amp; Natural Remedies
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6" style={{ fontFamily: "var(--font-playfair)" }}>
              Herbs &amp; Hills
            </h1>
            <p className="text-white/75 text-xl leading-relaxed mb-8">
              Five thousand years of Ayurvedic wisdom, elevated by modern extraction science. Every Herbs &amp; Hills product is a bridge between ancient healing traditions and contemporary wellness needs.
            </p>
            <div className="flex flex-wrap gap-3">
              {["GMP Certified", "Ayurvedic Product License", "Lab Tested", "AYUSH Compliant"].map((cert) => (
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
              <h2 className="text-4xl font-bold text-[#1A3A2A] mb-6" style={{ fontFamily: "var(--font-playfair)" }}>About Herbs &amp; Hills</h2>
              <p className="text-[#6A6A6A] leading-relaxed mb-6">
                Herbs &amp; Hills draws from the rich tradition of Indian Ayurvedic medicine, where plants from mountains, forests, and valleys have been used for centuries to support the body&apos;s natural healing processes. We work with traditional Vaidyas (Ayurvedic practitioners) and botanists to ensure every formulation respects classical principles while meeting modern safety and efficacy standards.
              </p>
              <p className="text-[#6A6A6A] leading-relaxed">
                We believe the body already knows how to heal. Herbs &amp; Hills formulations are designed to support, not suppress — working with the body&apos;s innate intelligence to restore balance, reduce pain, and promote lasting wellness. Every ingredient is traceable, every claim evidence-supported.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2 text-xs tracking-[0.2em] uppercase font-medium mb-2" style={{ color: accentColor }}>Key Ingredients</div>
              {[
                { name: "Ashwagandha (Withania somnifera)", desc: "Adaptogenic root that reduces inflammation, stress, and supports joint health and muscle recovery." },
                { name: "Mahanarayan Oil Base", desc: "Classical Ayurvedic oil formulation for deep joint and muscle penetration." },
                { name: "Eucalyptus Oil", desc: "Powerful analgesic and anti-inflammatory compound for topical pain relief." },
                { name: "Shallaki (Boswellia serrata)", desc: "Clinically validated anti-inflammatory for osteoarthritis and joint pain management." },
                { name: "Nirgundi (Vitex negundo)", desc: "Traditionally used for musculoskeletal pain, inflammation, and nerve discomfort." },
                { name: "Camphor (Cinnamomum camphora)", desc: "Natural cooling and analgesic compound that activates TRPM8 cold receptors for relief." },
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
            <h2 className="text-3xl font-bold text-[#1A3A2A]" style={{ fontFamily: "var(--font-playfair)" }}>Herbs &amp; Hills Products</h2>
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
                      <p className="text-xs text-[#6A6A6A] mb-1">Herbs & Hills</p>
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
          <p className="text-white/70 mb-8 max-w-xl mx-auto">Herbs &amp; Hills is one of nine purpose-built brands in the Desi Hub wellness ecosystem.</p>
          <Link href="/brands" className="inline-flex items-center gap-2 px-8 py-4 bg-[#C9A84C] text-white font-medium rounded-full hover:bg-[#A8893C] transition-colors group">
            View All Brands
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>

    </div>
  );
}
