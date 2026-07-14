import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Our Brands — Desi Hub Wellness Portfolio",
  description: "Explore Desi Hub's portfolio of 9 premium wellness brands spanning Organic Foods, Ayurveda, Nutraceuticals, Sports Nutrition, and Eco Home Care.",
};

const brands = [
  {
    name: "DaMaulik Organic",
    slug: "damaulik-organic",
    tagline: "Organic Foods & Premium Spices",
    longDesc: "Premium Indian organic spices, masalas, and superfoods crafted from certified organic farms across India's most fertile growing regions.",
    color: "from-[#3A5A2A] to-[#5A7A3A]",
    accentColor: "#8FAF8A",
    categories: ["Organic Spices", "Masalas", "Superfoods", "Cooking Essentials"],
    featured: ["Sabzi Masala", "Organic Spice Blends", "Kitchen Essentials"],
    certifications: ["Organic Certified", "FSSAI", "Non-GMO"],
  },
  {
    name: "Herbs & Hills",
    slug: "herbs-hills",
    tagline: "Ayurvedic Wellness & Natural Remedies",
    longDesc: "Time-honoured Ayurvedic formulations for pain management, joint health, muscle recovery, and holistic wellness — crafted using ancient recipes with modern precision.",
    color: "from-[#5A3A1A] to-[#8B5A2A]",
    accentColor: "#D4A574",
    categories: ["Pain Relief", "Joint Care", "Muscle Recovery", "Herbal Oils"],
    featured: ["Pain Relief Oil", "Joint Care Formula", "Recovery Balm"],
    certifications: ["GMP Certified", "Ayurvedic", "Lab Tested"],
  },
  {
    name: "DaRiv9",
    slug: "dariv9",
    tagline: "Eco-Friendly Home & Cleaning Solutions",
    longDesc: "Revolutionary plastic-free household products that deliver outstanding cleaning performance while protecting the environment. The future of home care.",
    color: "from-[#1A4A5A] to-[#2A6A7A]",
    accentColor: "#7AB8C4",
    categories: ["Laundry Solutions", "Eco Cleaners", "Home Care", "Travel Products"],
    featured: ["Laundry Detergent Sheets", "Multi-Surface Cleaner", "Eco Pods"],
    certifications: ["Plastic-Free", "Biodegradable", "Eco Certified"],
  },
  {
    name: "Sages & Seas",
    slug: "sages-seas",
    tagline: "Premium Botanical Wellness Formulations",
    longDesc: "Inspired by the earth's most potent botanical sources — from Himalayan herbs to ocean-derived bioactives — for comprehensive wellness support.",
    color: "from-[#3A2A5A] to-[#5A3A7A]",
    accentColor: "#9A7AB8",
    categories: ["Digestive Wellness", "Botanical Extracts", "Functional Blends", "Detox Formulas"],
    featured: ["Botanical Digest Blend", "Ocean Wellness", "Herbal Complex"],
    certifications: ["GMP", "Lab Tested", "Natural"],
  },
  {
    name: "Rootin",
    slug: "rootin",
    tagline: "Digestive Wellness & Ayurvedic Nutrition",
    longDesc: "India's premium digestive wellness brand — rooted in Ayurveda, validated by science. Triphala, detox formulations, and gut health solutions that genuinely work.",
    color: "from-[#4A2A1A] to-[#6A3A2A]",
    accentColor: "#C4845A",
    categories: ["Triphala", "Detox", "Gut Health", "Digestive Aids"],
    featured: ["Triphala Gold with Aloe Vera", "14-Day Detox", "Gut Health Formula"],
    certifications: ["Ayurvedic", "GMP", "Lab Tested"],
  },
  {
    name: "BE Nutrition",
    slug: "be-nutrition",
    tagline: "Sports & Lifestyle Nutrition",
    longDesc: "Science-formulated nutritional products for active lifestyles — from high-protein meal replacements to functional nutrition solutions that support peak performance and recovery.",
    color: "from-[#1A2A5A] to-[#2A3A7A]",
    accentColor: "#6A84C4",
    categories: ["Protein Nutrition", "Meal Replacement", "Functional Nutrition", "Wellness Shakes"],
    featured: ["Nutritional Shake Mix", "Whey Protein Blend", "Meal Replacement Formula"],
    certifications: ["GMP", "Lab Tested", "FSSAI"],
  },
  {
    name: "Energie9 Pro",
    slug: "energie9-pro",
    tagline: "Performance & Recovery Nutrition",
    longDesc: "Elite performance nutrition engineered for athletes, fitness enthusiasts, and anyone serious about optimising physical output and recovery. Precision science. Proven results.",
    color: "from-[#1A2A3A] to-[#1A3A5A]",
    accentColor: "#5A8AA8",
    categories: ["EAA Formulas", "Electrolytes", "Recovery", "Hydration"],
    featured: ["Essential Amino Acids (EAA)", "Electrolyte Hydration", "Recovery Matrix"],
    certifications: ["Sports Certified", "GMP", "Lab Tested"],
  },
  {
    name: "Riv9",
    slug: "riv9",
    tagline: "Advanced Detox & Immune Wellness",
    longDesc: "Advanced wellness formulations combining ancient detox wisdom with cutting-edge nutritional science for comprehensive daily wellness, cellular cleansing, and immune fortification.",
    color: "from-[#2A1A4A] to-[#3A2A6A]",
    accentColor: "#8A5AA8",
    categories: ["Detox Programs", "Immune Support", "Cellular Wellness", "Daily Supplements"],
    featured: ["GIT 14 Detox Formula", "Immune Shield", "Cell Cleanse"],
    certifications: ["GMP", "Lab Tested", "Natural"],
  },
  {
    name: "F-Armour",
    slug: "f-armour",
    tagline: "Immunity, Protection & Preventive Health",
    longDesc: "Potent immunity-fortifying formulations built to strengthen your body's natural defences. From daily immune maintenance to targeted protection protocols.",
    color: "from-[#3A1A1A] to-[#5A2A2A]",
    accentColor: "#C45A5A",
    categories: ["Immune Boosters", "Preventive Health", "Defence Formulas", "Wellness Guards"],
    featured: ["Immunity Defence Formula", "Daily Shield Complex", "Antioxidant Boost"],
    certifications: ["GMP", "Lab Tested", "Clinical Grade"],
  },
];

export default function BrandsPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-24 bg-[#1A3A2A] overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#C9A84C]/5 rounded-full blur-3xl" />
        </div>
        <div className="container-luxury relative z-10 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="divider-gold" />
            <span className="text-[#C9A84C] text-xs tracking-[0.3em] uppercase font-medium">Brand Portfolio</span>
            <span className="divider-gold" />
          </div>
          <h1
            className="text-5xl md:text-6xl font-bold text-white mb-6"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Nine Brands. One Promise.
          </h1>
          <p className="text-white/70 text-xl max-w-3xl mx-auto">
            Each Desi Hub brand is purpose-built for a distinct wellness category — united by
            our unwavering commitment to natural ingredients, scientific validation, and
            exceptional quality.
          </p>
        </div>
      </section>

      {/* Brands */}
      <section className="section-padding bg-[#FAF8F3]">
        <div className="container-luxury">
          <div className="space-y-6">
            {brands.map((brand, i) => (
              <div
                key={brand.slug}
                className="group rounded-2xl overflow-hidden border border-[#E8E4DC] bg-white hover:shadow-xl transition-all duration-400"
              >
                <div className="grid grid-cols-1 lg:grid-cols-3">
                  {/* Colored panel */}
                  <div className={`bg-gradient-to-br ${brand.color} p-8 flex flex-col justify-between min-h-[200px]`}>
                    <div>
                      <span className="text-white/50 text-xs tracking-[0.2em] uppercase">Brand {String(i + 1).padStart(2, "0")}</span>
                      <h2
                        className="text-3xl font-bold text-white mt-2 mb-1"
                        style={{ fontFamily: "var(--font-playfair)" }}
                      >
                        {brand.name}
                      </h2>
                      <p className="text-white/70 text-sm">{brand.tagline}</p>
                    </div>
                    <div className="flex flex-wrap gap-2 mt-6">
                      {brand.certifications.map((cert) => (
                        <span key={cert} className="px-2 py-1 rounded text-xs border border-white/30 text-white/70">
                          {cert}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="lg:col-span-2 p-8 flex flex-col justify-between">
                    <div>
                      <p className="text-[#6A6A6A] leading-relaxed mb-6">{brand.longDesc}</p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div>
                          <p className="text-xs tracking-[0.2em] uppercase text-[#C9A84C] font-medium mb-3">Categories</p>
                          <div className="flex flex-wrap gap-2">
                            {brand.categories.map((cat) => (
                              <span key={cat} className="text-xs px-3 py-1 rounded-full bg-[#FAF8F3] border border-[#E8E4DC] text-[#6A6A6A]">
                                {cat}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div>
                          <p className="text-xs tracking-[0.2em] uppercase text-[#C9A84C] font-medium mb-3">Featured Products</p>
                          <ul className="space-y-1">
                            {brand.featured.map((product) => (
                              <li key={product} className="text-sm text-[#3A3A3A] flex items-center gap-2">
                                <span className="w-1 h-1 rounded-full bg-[#C9A84C] flex-shrink-0" />
                                {product}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 pt-6 border-t border-[#E8E4DC] flex items-center justify-between">
                      <Link
                        href={`/brands/${brand.slug}`}
                        className="group/btn inline-flex items-center gap-2 px-6 py-3 bg-[#1A3A2A] text-white font-medium rounded-full hover:bg-[#2D5A3D] transition-colors text-sm"
                      >
                        Explore Brand
                        <ArrowRight size={16} className="transition-transform group-hover/btn:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
