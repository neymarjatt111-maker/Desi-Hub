import type { Metadata } from "next";
import BrandPageTemplate, { type BrandPageData } from "@/components/BrandPageTemplate";

export const metadata: Metadata = {
  title: "Rootin — Digestive Wellness & Ayurvedic Nutrition | Desi Hub",
  description: "Rootin offers scientifically validated Ayurvedic digestive formulations including Triphala Gold, detox blends, and comprehensive gut health products.",
};

const data: BrandPageData = {
  name: "Rootin",
  slug: "rootin",
  tagline: "Digestive Wellness & Ayurvedic Nutrition",
  heroDesc: "Your gut is your second brain. Rootin's clinically inspired Ayurvedic formulations restore digestive balance, support detoxification, and build the foundation for whole-body wellness.",
  about: "Rootin was built on the Ayurvedic understanding that digestive health is the cornerstone of all wellness. In Ayurveda, 'Agni' (digestive fire) is considered the root of health — and Rootin's formulations are designed to kindle, balance, and sustain Agni through botanicals with both classical pedigree and modern scientific validation.",
  philosophy: "We bridge the ancient and the contemporary: every Rootin product is grounded in classical Ayurvedic texts while being evaluated through modern nutritional science. We do not choose between tradition and evidence — we demand both.",
  gradient: "from-[#4A2A0A] to-[#6A3A1A]",
  accentColor: "#C4845A",
  keyIngredients: [
    { name: "Haritaki (Terminalia chebula)", desc: "The first fruit of Triphala — a powerful digestive tonic and rejuvenating herb revered in Ayurveda for over 5000 years." },
    { name: "Bibhitaki (Terminalia bellirica)", desc: "The second fruit — supports respiratory health, reduces Kapha accumulation, and promotes elimination." },
    { name: "Amalaki (Emblica officinalis)", desc: "Indian Gooseberry — the richest natural source of Vitamin C, a powerful antioxidant and Pitta-balancing herb." },
    { name: "Aloe Vera Gel (Aloe barbadensis)", desc: "Certified organic aloe vera gel supporting intestinal lining integrity, inflammation reduction, and hydration." },
    { name: "Trikatu (Three Pungents)", desc: "Ginger, Black Pepper, Long Pepper — the Ayurvedic digestive fire kindler that enhances bioavailability." },
    { name: "Senna Leaf Extract", desc: "Natural laxative used in short-term detox protocols for gentle, effective bowel regulation." },
  ],
  certifications: ["GMP Certified", "Ayurvedic License", "FSSAI Approved", "Lab Tested", "AYUSH Compliant"],
  products: [
    {
      name: "Triphala Gold with Aloe Vera Juice",
      subtitle: "Premium Ayurvedic Digestive Tonic",
      desc: "Our flagship product — a premium liquid formulation combining classical Triphala (the three sacred fruits of Ayurveda) with certified organic Aloe Vera gel. This synergistic blend addresses the full spectrum of digestive wellness: gut motility, microbiome health, intestinal lining integrity, detoxification, and elimination. Triphala has one of the most robust evidence bases of any Ayurvedic formulation.",
      ingredients: [
        "Haritaki Extract (Terminalia chebula)", "Bibhitaki Extract (Terminalia bellirica)",
        "Amalaki Extract (Emblica officinalis)", "Organic Aloe Vera Gel (200mg/ml)",
        "Trikatu (Ginger, Black Pepper, Long Pepper)", "Honey (as natural preservative)",
        "Rock Salt", "Filtered Water"
      ],
      benefits: [
        "Promotes regular, comfortable elimination and gut motility",
        "Soothes and heals intestinal lining (Aloe Vera)",
        "Potent antioxidant — 3x the Vitamin C of orange juice (Amalaki)",
        "Supports liver function and natural detoxification pathways",
        "Balances all three Doshas (Vata, Pitta, Kapha)",
        "Improves nutrient absorption and gut microbiome diversity",
        "Reduces bloating, gas, and IBS-related discomfort",
      ],
      usage: "Take 15–20ml diluted in a glass of warm water, twice daily — once in the morning on an empty stomach and once before bedtime. For digestive complaints, the morning dose is most important. Mild laxative effect in first 7–10 days is normal as the gut recalibrates. Ideal for long-term daily use.",
      nutrition: [
        { label: "Triphala Complex", value: "500mg/15ml" },
        { label: "Aloe Vera Gel", value: "3000mg/15ml" },
        { label: "Vitamin C (from Amalaki)", value: "~150mg/15ml" },
        { label: "Calories", value: "~20kcal/15ml" },
      ],
      certifications: ["Ayurvedic License", "GMP", "Lab Tested", "AYUSH", "FSSAI"],
      faqs: [
        { q: "How is Rootin Triphala different from tablet Triphala?", a: "Liquid Triphala is absorbed faster and more completely than tablet/powder forms. Our formulation uses liquid extracts standardised for active compounds, combined with Aloe Vera which provides additional gut-healing benefits not present in standalone Triphala products." },
        { q: "Can I take it if I have IBS?", a: "Many IBS sufferers find significant relief with regular Triphala Gold use. Start with 10ml once daily to assess tolerance before moving to the full dose. Some individuals experience a brief adjustment period of 1–2 weeks." },
        { q: "Is it safe for long-term daily use?", a: "Triphala is one of Ayurveda's most revered daily tonics, traditionally used throughout life. Modern safety studies confirm its safety for long-term use at recommended doses. Unlike synthetic laxatives, it does not cause dependency." },
        { q: "What is the best time to take it?", a: "For general digestive wellness, once in the morning (empty stomach) is sufficient. For constipation or detox support, the additional evening dose before bed accelerates results." },
      ],
    },
    {
      name: "14-Day Gut Reset Program",
      subtitle: "Comprehensive Detox & Gut Restoration Protocol",
      desc: "A structured 14-day program combining Rootin's digestive formulations for a complete gut reset. Designed for those recovering from antibiotics, experiencing persistent digestive issues, or seeking a periodic deep cleanse and microbiome restoration.",
      ingredients: [
        "Senna Leaf Extract (Phase 1: Days 1–7)", "Psyllium Husk (Isabgol)",
        "Triphala Complex", "Organic Aloe Vera", "Probiotic Complex (10 Billion CFU)",
        "Prebiotic FOS (Fructooligosaccharides)", "Slippery Elm Bark Extract",
        "Marshmallow Root Extract", "Liquorice Root Extract"
      ],
      benefits: [
        "Phase 1 (Days 1–7): Cleansing — removes accumulated waste and toxins",
        "Phase 2 (Days 8–14): Restoration — rebuilds microbiome and heals gut lining",
        "Reduces bloating and abdominal discomfort",
        "Supports liver and lymphatic detoxification",
        "Restores healthy gut bacteria balance (probiotics + prebiotics)",
        "Soothes inflammation in the digestive tract",
      ],
      usage: "Follow the included 14-Day Protocol Guide. Phase 1: cleansing sachets in the morning and evening. Phase 2: restoration capsules with meals. Accompany with warm water throughout the day and a light, easily digestible diet. Avoid heavy, fried, and processed foods during the program.",
      certifications: ["GMP", "Lab Tested", "FSSAI", "AYUSH"],
      faqs: [
        { q: "Is this a safe detox?", a: "Yes — our 14-Day Gut Reset uses gentle Ayurvedic ingredients at clinically appropriate doses. It does not involve fasting, extreme caloric restriction, or harsh laxatives." },
        { q: "Who should avoid this program?", a: "Pregnant or breastfeeding women, children under 12, individuals with inflammatory bowel disease (Crohn's, Ulcerative Colitis), or those on immunosuppressive medications should consult a physician before proceeding." },
        { q: "Will I need to be near a bathroom all day?", a: "Phase 1 typically increases bowel movements to 2–3 times per day — this is normal and desired. Most users find this manageable within their normal schedule." },
        { q: "Can I exercise during the program?", a: "Light to moderate exercise (walking, yoga, swimming) is encouraged and enhances the detox process. Avoid high-intensity exercise during Phase 1 as energy may be lower." },
      ],
    },
  ],
};

export default function RootinPage() {
  return <BrandPageTemplate data={data} />;
}
