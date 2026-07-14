import type { Metadata } from "next";
import BrandPageTemplate, { type BrandPageData } from "@/components/BrandPageTemplate";

export const metadata: Metadata = {
  title: "Energie9 Pro — Performance & Recovery Nutrition | Desi Hub",
  description: "Elite performance nutrition from Energie9 Pro — Essential Amino Acids, electrolytes, and recovery formulas engineered for athletes and serious fitness enthusiasts.",
};

const data: BrandPageData = {
  name: "Energie9 Pro",
  slug: "energie9-pro",
  tagline: "Performance & Recovery Nutrition",
  heroDesc: "Precision nutrition engineered for the athlete's edge. Energie9 Pro formulations are built on sports science research, validated at clinically relevant doses, and free from every banned substance.",
  about: "Energie9 Pro was developed in response to the Indian performance nutrition market's reliance on imported products with inconsistent quality and dubious ingredient sourcing. We set out to build a domestic performance nutrition brand that could stand up to international quality standards while being optimised for the Indian athlete's physiology and climate.",
  philosophy: "Performance nutrition only works when every milligram of every ingredient is exactly as declared. Energie9 Pro's commitment to label accuracy is absolute — what we print on the label is what's in the product, verified by independent laboratory analysis, every single batch.",
  gradient: "from-[#0A1A2A] to-[#1A2A4A]",
  accentColor: "#5A8AA8",
  keyIngredients: [
    { name: "L-Leucine", desc: "mTOR-activating branched-chain amino acid — the primary trigger for muscle protein synthesis." },
    { name: "L-Isoleucine", desc: "BCAA with glucose uptake and energy production roles — critical for endurance performance." },
    { name: "L-Valine", desc: "Third BCAA — supports nitrogen balance, glycogen synthesis, and muscle tissue repair." },
    { name: "L-Lysine HCl", desc: "Essential amino acid critical for collagen synthesis, carnitine production, and immune function." },
    { name: "L-Glutamine", desc: "Conditionally essential under exercise stress — supports gut integrity, immune function, and recovery." },
    { name: "Electrolyte Complex", desc: "Sodium, Potassium, Magnesium, and Chloride in scientifically calibrated ratios for optimal hydration." },
  ],
  certifications: ["GMP Certified", "Lab Tested", "No Banned Substances", "Informed Sport", "FSSAI"],
  products: [
    {
      name: "Essential Amino Acids (EAA)",
      subtitle: "Complete EAA Formula with BCAAs & Hydration Matrix",
      desc: "A comprehensive EAA formula delivering all 9 essential amino acids in efficacious doses — not just the BCAAs most EAA supplements over-emphasise. Combined with a hydration matrix of electrolytes and a light carbohydrate source for intra-workout fuel, this is a complete peri-workout nutrition solution.",
      ingredients: [
        "L-Leucine (4000mg)", "L-Isoleucine (2000mg)", "L-Valine (2000mg)",
        "L-Lysine HCl (1000mg)", "L-Threonine (900mg)", "L-Phenylalanine (500mg)",
        "L-Methionine (300mg)", "L-Histidine (300mg)", "L-Tryptophan (200mg)",
        "L-Glutamine (3000mg)", "Sodium (400mg)", "Potassium (200mg)",
        "Magnesium Citrate (100mg)", "Coconut Water Powder", "Citric Acid", "Natural Flavouring"
      ],
      benefits: [
        "Triggers muscle protein synthesis (Leucine: 4g threshold met)",
        "Prevents muscle protein breakdown during training",
        "Electrolyte matrix maintains performance and prevents cramping",
        "L-Glutamine supports gut integrity under exercise stress",
        "Rapidly absorbed — ideal for intra-workout use",
        "Supports recovery and reduces DOMS (delayed onset muscle soreness)",
        "Zero banned substances — safe for competitive athletes",
      ],
      usage: "Mix 1 scoop (23g) in 400–500ml cold water. Sip throughout your workout (intra-workout) or consume within 30 minutes after training. For endurance events over 60 minutes, use during activity. For recreational users, post-workout use on rest days also supports recovery.",
      nutrition: [
        { label: "Calories", value: "40 kcal" },
        { label: "Total EAAs", value: "11.2g" },
        { label: "Total BCAAs", value: "8g" },
        { label: "L-Leucine", value: "4g" },
        { label: "L-Glutamine", value: "3g" },
        { label: "Sodium", value: "400mg" },
        { label: "Potassium", value: "200mg" },
        { label: "Magnesium", value: "100mg" },
      ],
      certifications: ["GMP", "Lab Tested", "No Banned Substances", "Informed Sport", "FSSAI"],
      faqs: [
        { q: "What makes this different from a regular BCAA supplement?", a: "BCAAs only contain 3 amino acids. EAAs contain all 9 essential amino acids that the body cannot produce — making EAAs far superior for stimulating muscle protein synthesis. Our formula also includes L-Glutamine and an electrolyte matrix, making it a complete training supplement." },
        { q: "Can I use it on rest days?", a: "Yes — consuming EAAs on rest days supports ongoing muscle protein synthesis and recovery. Take 1 scoop between meals or post any light activity." },
        { q: "Is it tested for banned substances?", a: "Every batch is tested at independent NABL-accredited laboratories for banned substances per WADA/NADA protocols. Certificates of Analysis are available upon request." },
        { q: "What flavours are available?", a: "Currently available in Raw Lemon, Watermelon Frost, and Blue Raspberry. A Tropical Mango variant is in development." },
      ],
    },
    {
      name: "Hydration & Electrolyte Formula",
      subtitle: "Advanced Sports Hydration Mix",
      desc: "Precision hydration formulated for Indian athletes facing high-heat, high-sweat training conditions. Goes beyond simple sodium-potassium replacement to deliver a full electrolyte spectrum including Magnesium, Chloride, and trace minerals, with fast-absorbing carbohydrates for sustained energy during prolonged activity.",
      ingredients: [
        "Sodium Chloride", "Potassium Citrate", "Magnesium Citrate",
        "Calcium Lactate", "Chloride (from Salts)", "Dextrose Monohydrate",
        "Sucrose (Cane Sugar)", "Coconut Water Powder",
        "Citric Acid", "Natural Lemon Flavour", "Stevia Extract"
      ],
      benefits: [
        "Replaces electrolytes lost through sweat in correct physiological ratios",
        "Dual-carbohydrate formula (glucose + sucrose) for sustained energy",
        "Prevents hyponatraemia in endurance athletes",
        "Reduces muscle cramps during and after exercise",
        "Supports rapid rehydration in hot weather conditions",
        "Coconut water minerals for a natural electrolyte base",
      ],
      usage: "Mix 1 sachet (18g) in 500ml water. For training under 60 minutes, 1 sachet is sufficient. For activity over 60 minutes, use 1 sachet every hour. In extreme heat or high-intensity sport, begin hydrating 30 minutes before activity.",
      nutrition: [
        { label: "Calories", value: "60 kcal" },
        { label: "Carbohydrates", value: "14g" },
        { label: "Sodium", value: "500mg" },
        { label: "Potassium", value: "250mg" },
        { label: "Magnesium", value: "80mg" },
        { label: "Calcium", value: "100mg" },
      ],
      certifications: ["GMP", "Lab Tested", "FSSAI", "No Banned Substances"],
      faqs: [
        { q: "Is it suitable for non-athletes?", a: "Absolutely — the Hydration Formula is excellent for anyone in hot weather, after illness (diarrhoea, vomiting), during travel, or simply for daily hydration support. It is far superior to commercial sports drinks with excessive sugar." },
        { q: "How is it different from ORS (Oral Rehydration Solution)?", a: "ORS is designed for medical rehydration. Our formula is calibrated for athletic performance — higher sodium for sweat loss replacement, dual-carbohydrate system for energy, and a full electrolyte spectrum rather than just sodium-glucose-potassium." },
        { q: "Can children use it?", a: "For children under 12, consult a paediatrician. For adolescent athletes (13+), the formula is safe at half the adult dose." },
        { q: "Does it contain any allergens?", a: "Our Hydration Formula is free from the 14 major allergens. It is produced in a facility that handles milk, soy, and wheat — always check batch documentation if you have severe allergies." },
      ],
    },
  ],
};

export default function Energie9ProPage() {
  return <BrandPageTemplate data={data} />;
}
