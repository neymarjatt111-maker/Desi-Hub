import type { Metadata } from "next";
import BrandPageTemplate, { type BrandPageData } from "@/components/BrandPageTemplate";

export const metadata: Metadata = {
  title: "Riv9 — Advanced Detox & Immune Wellness | Desi Hub",
  description: "Riv9 offers advanced detox and immune support formulations including GIT 14 Detox Formula for comprehensive cellular cleansing and wellness.",
};

const data: BrandPageData = {
  name: "Riv9",
  slug: "riv9",
  tagline: "Advanced Detox & Cellular Wellness",
  heroDesc: "Your body's ability to cleanse itself is extraordinary. Riv9 formulations are designed to support, amplify, and sustain your natural detoxification and immune response systems.",
  about: "Riv9 was created for the modern individual who faces an unprecedented toxic burden — from environmental pollutants to food additives to metabolic waste accumulation. Our formulations respect the body's inherent cleansing intelligence while providing targeted nutritional support for the organs and pathways responsible for detoxification.",
  philosophy: "True detoxification is not a dramatic purge — it is the ongoing, sustained support of the liver, kidneys, gut, lymphatics, and skin as they perform their natural cleansing functions. Riv9 formulations are designed for daily use, not crisis intervention.",
  gradient: "from-[#1A0A3A] to-[#2A1A5A]",
  accentColor: "#8A5AA8",
  keyIngredients: [
    { name: "Milk Thistle (Silymarin 80%)", desc: "The most clinically validated liver-protective herb — standardised to 80% Silymarin for therapeutic efficacy." },
    { name: "N-Acetyl Cysteine (NAC)", desc: "Precursor to glutathione — the body's master antioxidant and primary liver detox compound." },
    { name: "Dandelion Root Extract", desc: "Traditional liver and bile-supportive herb with diuretic and digestive properties." },
    { name: "Artichoke Leaf Extract", desc: "Supports bile production and liver cell regeneration — key for fat-soluble toxin clearance." },
    { name: "Triphala Complex", desc: "Ayurvedic digestive trifecta for gut-based toxin clearance and microbiome support." },
    { name: "Activated Charcoal", desc: "Used in Phase 1 for gut-level adsorbtion of toxins — highly targeted, acute use ingredient." },
  ],
  certifications: ["GMP Certified", "Lab Tested", "FSSAI Approved", "Natural Ingredients"],
  products: [
    {
      name: "GIT 14 Detox Formula",
      subtitle: "14-Day Gastrointestinal Detox & Cellular Cleanse",
      desc: "Riv9's flagship GIT 14 is a structured 14-day gastrointestinal and cellular detox programme — one of the most comprehensive detox formulations available without a prescription. Three distinct phase formulas work in sequence to open elimination channels, accelerate toxin clearance, and restore cellular function.",
      ingredients: [
        "Phase 1 (Days 1-5): Milk Thistle (Silymarin 80%), Dandelion Root, Artichoke Extract, Triphala Complex",
        "Phase 2 (Days 6-10): N-Acetyl Cysteine (NAC), Alpha Lipoic Acid, Activated Charcoal, Bentonite Clay",
        "Phase 3 (Days 11-14): Probiotic Complex (15 Billion CFU), Prebiotic FOS, Slippery Elm, L-Glutamine"
      ],
      benefits: [
        "Phase 1: Liver activation and bile stimulation for toxin clearance",
        "Phase 2: Heavy metal and chemical toxin binding and elimination",
        "Phase 3: Gut microbiome restoration and intestinal lining healing",
        "Supports natural glutathione production (NAC)",
        "Reduces systemic inflammation markers",
        "Improves energy, clarity, and skin appearance",
        "Safe, gradual cleansing — no harsh laxative effects",
      ],
      usage: "Follow the detailed three-phase protocol in the accompanying guide. Each phase has a specific morning and evening capsule regimen. Drink a minimum of 2.5 litres of warm/room temperature water daily throughout. A light, plant-based diet is strongly recommended during the programme.",
      certifications: ["GMP", "Lab Tested", "FSSAI", "Natural"],
      faqs: [
        { q: "Why 14 days specifically?", a: "The 14-day protocol mirrors the liver's natural detox cycle. Phases shorter than 14 days typically only address surface-level waste. Our phased approach ensures all major elimination organs are engaged in sequence." },
        { q: "Will I feel unwell during the detox?", a: "A mild 'healing crisis' (temporary fatigue, skin breakouts, increased sweating) may occur in Days 3–5 as toxins mobilise. This is normal and resolves quickly. Staying well-hydrated minimises these effects." },
        { q: "Can I take my regular medications?", a: "GIT 14 should not be combined with pharmaceutical medications without physician guidance. Milk Thistle and NAC in particular can affect drug metabolism in the liver." },
        { q: "How often should I do the programme?", a: "We recommend once every 3 months (quarterly) for maintenance, or once every 6 months if diet and lifestyle are well-managed." },
      ],
    },
    {
      name: "Daily Immune Shield",
      subtitle: "Daily Immune Maintenance Formula",
      desc: "A comprehensive daily immune support supplement combining clinically studied immunomodulatory botanicals with key vitamins and minerals for year-round immune resilience. Not just for when you fall sick — designed for consistent daily immune maintenance.",
      ingredients: [
        "Vitamin C (1000mg, Buffered)", "Vitamin D3 (2000 IU)", "Zinc Bisglycinate (25mg)",
        "Elderberry Extract (400mg)", "Echinacea Purpurea Extract (300mg)",
        "Andrographis paniculata Extract (200mg)", "Guduchi (Tinospora cordifolia) Extract",
        "Quercetin (250mg)", "Bromelain (120mg)", "Black Pepper Extract (Bioperine)"
      ],
      benefits: [
        "Multi-pathway immune support (innate + adaptive immunity)",
        "Vitamin D3 — the primary immune-regulatory vitamin",
        "Zinc — essential for immune cell development and function",
        "Elderberry — evidence-based antiviral and immunomodulatory activity",
        "Andrographis — natural antiviral and immune amplifier",
        "Quercetin — antioxidant, anti-inflammatory, antihistamine",
        "Designed for consistent daily use, not just acute illness",
      ],
      usage: "Take 2 capsules daily with meals. For preventive maintenance, take consistently year-round. During periods of increased exposure risk (travel, illness outbreak, seasonal change), dose can be increased to 3 capsules daily for up to 7 days with physician guidance.",
      nutrition: [
        { label: "Vitamin C", value: "1000mg" },
        { label: "Vitamin D3", value: "2000 IU" },
        { label: "Zinc", value: "25mg" },
        { label: "Elderberry Extract", value: "400mg" },
        { label: "Echinacea Extract", value: "300mg" },
        { label: "Andrographis", value: "200mg" },
      ],
      certifications: ["GMP", "Lab Tested", "FSSAI", "No Artificial Additives"],
      faqs: [
        { q: "Can I take it daily throughout the year?", a: "Yes — the formula is designed for daily use. All ingredients at these doses have excellent long-term safety profiles. Regular supplementation builds baseline immune resilience rather than providing only acute-phase support." },
        { q: "Does Vitamin C at 1000mg cause kidney stones?", a: "The evidence for Vitamin C causing kidney stones is limited to individuals with pre-existing oxalate metabolism disorders at very high doses (>2000mg/day). At 1000mg/day with adequate hydration, the risk for healthy individuals is negligible." },
        { q: "Is it safe for children?", a: "Children 12 and above may take 1 capsule daily. For younger children, consult a paediatrician — a liquid formulation option may be more appropriate." },
        { q: "Can it replace my flu vaccine?", a: "No. Supplements support but do not replace vaccination where vaccines are available. Both approaches are complementary — supplements support overall immune function while vaccines provide specific pathogen protection." },
      ],
    },
  ],
};

export default function Riv9Page() {
  return <BrandPageTemplate data={data} />;
}
