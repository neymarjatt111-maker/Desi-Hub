import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";

const brands = [
  {
    name: "DaMaulik Organic",
    slug: "damaulik-organic",
    tagline: "Organic Foods & Spices",
    desc: "Premium Indian organic spices, masalas, and superfoods sourced from certified farms.",
    color: "#5A7A3A",
    accent: "#8FAF8A",
    emoji: "🌿",
    products: ["Sabzi Masala", "Organic Spice Blends", "Superfoods", "Kitchen Essentials"],
  },
  {
    name: "Herbs & Hills",
    slug: "herbs-hills",
    tagline: "Ayurvedic Wellness",
    desc: "Time-tested Ayurvedic formulations for pain relief, joint care, and holistic wellness.",
    color: "#8B4513",
    accent: "#D4A574",
    emoji: "🌱",
    products: ["Pain Relief Oil", "Joint Care", "Muscle Recovery", "Herbal Oils"],
  },
  {
    name: "DaRiv9",
    slug: "dariv9",
    tagline: "Eco Home Care",
    desc: "Plastic-free, planet-friendly household and cleaning solutions for a sustainable home.",
    color: "#1A5A6A",
    accent: "#7AB8C4",
    emoji: "♻️",
    products: ["Laundry Sheets", "Eco Cleaners", "Sustainable Home", "Travel-Friendly"],
  },
  {
    name: "Sages & Seas",
    slug: "sages-seas",
    tagline: "Botanical Wellness",
    desc: "Premium wellness formulations drawing from the bounty of nature's botanical treasury.",
    color: "#4A3A6A",
    accent: "#9A7AB8",
    emoji: "🌊",
    products: ["Digestive Wellness", "Botanical Extracts", "Functional Blends", "Natural Formulas"],
  },
  {
    name: "Rootin",
    slug: "rootin",
    tagline: "Digestive & Gut Wellness",
    desc: "Ayurvedic digestive formulations, detox solutions, and gut health products.",
    color: "#6A3A2A",
    accent: "#C4845A",
    emoji: "🌾",
    products: ["Triphala Gold", "Detox Blends", "Gut Health", "Digestive Aids"],
  },
  {
    name: "BE Nutrition",
    slug: "be-nutrition",
    tagline: "Sports Nutrition",
    desc: "Science-backed nutritional shakes, protein supplements, and functional nutrition for active lifestyles.",
    color: "#2A3A6A",
    accent: "#6A84C4",
    emoji: "💪",
    products: ["Nutritional Shakes", "Protein Blends", "Meal Replacement", "Wellness Nutrition"],
  },
  {
    name: "Energie9 Pro",
    slug: "energie9-pro",
    tagline: "Performance Nutrition",
    desc: "Essential amino acids, electrolytes, and recovery formulas engineered for peak performance.",
    color: "#1A2A3A",
    accent: "#5A8AA8",
    emoji: "⚡",
    products: ["EAA Formula", "Hydration Mix", "Recovery Formula", "Electrolytes"],
  },
  {
    name: "Riv9",
    slug: "riv9",
    tagline: "Advanced Wellness",
    desc: "Advanced detox and immune support formulations for daily wellness maintenance.",
    color: "#3A1A4A",
    accent: "#8A5AA8",
    emoji: "🔬",
    products: ["GIT 14 Detox", "Immune Support", "Wellness Supplements", "Detox Programs"],
  },
  {
    name: "F-Armour",
    slug: "f-armour",
    tagline: "Immunity & Protection",
    desc: "Potent immune-boosting formulations and preventive health solutions to build your body's defences.",
    color: "#3A1A1A",
    accent: "#C45A5A",
    emoji: "🛡️",
    products: ["Immune Boosters", "Wellness Guards", "Preventive Health", "Defence Formula"],
  },
];

export default function BrandsSection() {
  return (
    <section className="section-padding bg-[#FAF8F3]">
      <div className="container-luxury">
        {/* Header */}
        <Reveal className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="divider-gold" />
            <span className="text-[#C9A84C] text-xs tracking-[0.3em] uppercase font-medium">
              Our Portfolio
            </span>
            <span className="divider-gold" />
          </div>
          <h2
            className="text-4xl md:text-5xl font-bold text-[#1A3A2A] mb-4"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Nine Brands. One Vision.
          </h2>
          <p className="text-[#6A6A6A] text-lg max-w-2xl mx-auto">
            Each brand is a complete ecosystem — built for a specific wellness need, crafted to
            the highest standards, and united by the Desi Hub promise of purity.
          </p>
        </Reveal>

        {/* Brand grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {brands.map((brand, i) => (
            <Reveal key={brand.slug} delay={i * 60}>
            <Link
              href={`/brands/${brand.slug}`}
              className="group relative overflow-hidden rounded-2xl border border-[#E8E4DC] bg-white hover-lift block"
            >
              {/* Top colored band */}
              <div
                className="h-2 w-full"
                style={{ background: `linear-gradient(90deg, ${brand.color}, ${brand.accent})` }}
              />

              <div className="p-7">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="text-2xl mb-2">{brand.emoji}</p>
                    <h3
                      className="text-xl font-bold text-[#1A3A2A] group-hover:text-[#C9A84C] transition-colors"
                      style={{ fontFamily: "var(--font-playfair)" }}
                    >
                      {brand.name}
                    </h3>
                    <p
                      className="text-xs tracking-[0.15em] uppercase font-medium mt-1"
                      style={{ color: brand.accent }}
                    >
                      {brand.tagline}
                    </p>
                  </div>
                  <div className="w-10 h-10 rounded-full border border-[#E8E4DC] flex items-center justify-center group-hover:border-[#C9A84C] group-hover:bg-[#C9A84C] transition-all duration-300">
                    <ArrowRight
                      size={16}
                      className="text-[#6A6A6A] group-hover:text-white transition-colors"
                    />
                  </div>
                </div>

                <p className="text-[#6A6A6A] text-sm leading-relaxed mb-5">{brand.desc}</p>

                {/* Product pills */}
                <div className="flex flex-wrap gap-2">
                  {brand.products.map((p) => (
                    <span
                      key={p}
                      className="text-xs px-3 py-1 rounded-full bg-[#FAF8F3] border border-[#E8E4DC] text-[#6A6A6A]"
                    >
                      {p}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
            </Reveal>
          ))}
        </div>

        <Reveal delay={100} className="text-center mt-12">
          <Link
            href="/brands"
            className="btn-pop btn-glow-forest inline-flex items-center gap-2 px-8 py-4 border-2 border-[#1A3A2A] text-[#1A3A2A] font-semibold rounded-full hover:bg-[#1A3A2A] hover:text-white group"
          >
            View Complete Brand Portfolio
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
