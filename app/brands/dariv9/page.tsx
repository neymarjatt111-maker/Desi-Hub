import type { Metadata } from "next";
import BrandPageTemplate, { type BrandPageData } from "@/components/BrandPageTemplate";

export const metadata: Metadata = {
  title: "DaRiv9 — Eco-Friendly Home & Cleaning Solutions | Desi Hub",
  description: "DaRiv9 brings planet-friendly, plastic-free household cleaning solutions that deliver exceptional results without environmental compromise.",
};

const data: BrandPageData = {
  name: "DaRiv9",
  slug: "dariv9",
  tagline: "Eco-Friendly Home & Cleaning Solutions",
  heroDesc: "The future of home care is here — and it fits in your pocket. DaRiv9 reimagines everyday cleaning with formulations that are powerful for your home and gentle on the planet.",
  about: "DaRiv9 was created in response to a simple question: why does cleaning your home have to dirty the planet? Traditional cleaning products come with unnecessary plastic, toxic surfactants, and formulations that persist in waterways long after they leave your drain.",
  philosophy: "We designed DaRiv9 around three non-negotiable principles: effective cleaning performance, zero plastic packaging, and ingredients that are biodegradable and safe for the entire ecosystem. Being eco-friendly should not mean compromising on results.",
  gradient: "from-[#0A3A4A] to-[#1A5A6A]",
  accentColor: "#7AB8C4",
  keyIngredients: [
    { name: "Plant-Derived Surfactants", desc: "Coconut-derived cleaning agents that break down grease and grime without environmental persistence." },
    { name: "Sodium Percarbonate", desc: "Oxygen-based bleaching agent — safe for colours, biodegrades into water and oxygen." },
    { name: "Enzyme Complexes", desc: "Protease, amylase, and lipase enzymes that target specific stain types for superior performance." },
    { name: "EDTA-Free Chelating Agents", desc: "Biodegradable alternatives to EDTA that soften water and improve cleaning performance." },
    { name: "Essential Oil Fragrance", desc: "100% natural essential oil-based fragrances — no synthetic musks or phthalates." },
    { name: "PVA (Polyvinyl Alcohol)", desc: "Water-soluble, biodegradable film material used in our sheet format — breaks down completely in water." },
  ],
  certifications: ["Plastic-Free Certified", "Biodegradable Ingredients", "Cruelty-Free", "Eco Certified", "REACH Compliant"],
  products: [
    {
      name: "Laundry Detergent Sheets",
      subtitle: "Ultra-Concentrated, Plastic-Free Laundry Solution",
      desc: "A revolutionary format for laundry cleaning — ultra-thin, pre-measured, dissolvable sheets that replace liquid and powder detergents entirely. Each sheet is precisely dosed, completely dissolves in hot or cold water, leaves zero residue, and is packaged in 100% plastic-free cardboard. Powerful enough for heavily soiled loads, gentle enough for delicates.",
      ingredients: [
        "PVA (Polyvinyl Alcohol) Dissolvable Sheet Base",
        "Sodium Lauryl Sulfate (Plant-Derived)",
        "Polyethylene Glycol (Biodegradable)",
        "Enzyme Complex (Protease, Amylase, Lipase)",
        "Sodium Percarbonate (Oxygen Bleach)",
        "Sodium Citrate (Biodegradable Water Softener)",
        "Natural Essential Oil Fragrance",
        "Optical Brightener (Biodegradable)"
      ],
      benefits: [
        "100% plastic-free packaging — cardboard only",
        "Pre-measured doses eliminate waste and guesswork",
        "Effective in cold water (saves energy)",
        "Concentrated formula — 1 sheet = 1 full wash load",
        "No residue on clothes or in machine",
        "Travel-friendly — lightweight, compact, airline-safe",
        "Safe for septic tanks and greywater systems",
        "Works in all washing machine types (front-load, top-load, HE)",
      ],
      usage: "Place 1 sheet directly in the drum with your laundry. For heavily soiled loads or large loads (>6kg), use 2 sheets. Machine wash as normal on any temperature setting — the sheet fully dissolves. No need to add any other detergent. Store in a cool dry place away from humidity.",
      certifications: ["Plastic-Free", "Biodegradable", "Cruelty-Free", "Septic-Safe"],
      faqs: [
        { q: "Will it work in cold water?", a: "Yes — DaRiv9 Laundry Sheets are specifically formulated to dissolve and activate fully in cold water, making them effective and energy-efficient even in cold washes." },
        { q: "Is it safe for sensitive skin?", a: "Our formulation is free from phosphates, parabens, synthetic dyes, and unnecessary chemicals. Those with eczema or extreme skin sensitivity may wish to use one of our fragrance-free options — contact us for details." },
        { q: "What does PVA mean for marine safety?", a: "PVA (Polyvinyl Alcohol) used in our sheets is water-soluble and biodegradable, breaking down into water, CO2, and humus. It is not a microplastic. Environmental safety data is available in our product documentation." },
        { q: "Can I use it for hand washing?", a: "Yes — tear a sheet into quarters and dissolve in warm water for a gentle handwash solution. One quarter sheet is typically sufficient for a small hand-wash load." },
      ],
    },
  ],
};

export default function DaRiv9Page() {
  return <BrandPageTemplate data={data} />;
}
