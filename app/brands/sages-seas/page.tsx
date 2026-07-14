import type { Metadata } from "next";
import BrandPageTemplate, { type BrandPageData } from "@/components/BrandPageTemplate";

export const metadata: Metadata = {
  title: "Sages & Seas — Premium Botanical Wellness | Desi Hub",
  description: "Sages & Seas combines the wisdom of land-based Ayurvedic herbs and ocean-derived bioactives for premium functional wellness formulations.",
};

const data: BrandPageData = {
  name: "Sages & Seas",
  slug: "sages-seas",
  tagline: "Premium Botanical Wellness Formulations",
  heroDesc: "Where ancient forest wisdom meets ocean-derived nutrition. Sages & Seas draws from the world's most powerful botanical and marine sources to create wellness formulations of exceptional depth and potency.",
  about: "Sages & Seas was inspired by the recognition that nature's most powerful wellness ingredients come from two distinct worlds: the ancient herbal traditions of the Indian subcontinent's mountains and forests, and the rich nutritional reserves of the world's oceans. We bridge these worlds.",
  philosophy: "Premium botanical wellness requires premium sourcing, extraction, and formulation science. Every Sages & Seas product is held to the highest standards of botanical authenticity and bioactive concentration — never diluted, never misrepresented.",
  gradient: "from-[#2A1A4A] to-[#4A2A6A]",
  accentColor: "#9A7AB8",
  keyIngredients: [
    { name: "Spirulina (Arthrospira platensis)", desc: "Ocean-grown microalgae — one of nature's most complete nutrition sources with 60–70% protein content." },
    { name: "Ashwagandha KSM-66", desc: "World's most studied Ashwagandha extract — standardised to 5% withanolides for consistent efficacy." },
    { name: "Moringa Leaf Extract", desc: "The 'miracle tree' leaf — nutritionally dense with essential amino acids, iron, and calcium." },
    { name: "Chlorella Growth Factor (CGF)", desc: "Nucleotide-peptide complex from Chlorella that supports cellular regeneration and detoxification." },
    { name: "Sea Kelp Extract", desc: "Natural iodine and trace mineral source from certified sustainable ocean harvesting." },
    { name: "Brahmi (Bacopa monnieri)", desc: "Clinically studied cognitive enhancer and adaptogen with a 3000-year Ayurvedic history." },
  ],
  certifications: ["GMP Certified", "Lab Tested", "Organic Sourced", "FSSAI", "Vegan Friendly"],
  products: [
    {
      name: "Botanical Digest & Detox Blend",
      subtitle: "Comprehensive Digestive Wellness & Gentle Detox Formula",
      desc: "A sophisticated multi-botanical blend combining digestive herbs, antioxidant-rich superfoods, and gentle detox botanicals for comprehensive daily wellness. Formulated for those who want a natural daily wellness ritual that supports digestion, liver health, and cellular cleansing simultaneously.",
      ingredients: [
        "Spirulina Powder", "Moringa Leaf Extract", "Chlorella (broken cell wall)",
        "Ashwagandha KSM-66 Extract", "Brahmi Extract (45% Bacosides)",
        "Organic Wheatgrass Powder", "Triphala Extract",
        "Turmeric Extract (95% Curcuminoids)", "Black Pepper Extract (Bioperine)"
      ],
      benefits: [
        "Comprehensive daily detox support — liver, gut, lymphatics",
        "Dense micronutrient profile from spirulina and moringa",
        "Cognitive support and stress adaptation (Brahmi + Ashwagandha)",
        "Anti-inflammatory and antioxidant protection (Turmeric + Bioperine)",
        "Supports healthy elimination (Triphala)",
        "Alkalising effect supports healthy pH balance",
      ],
      usage: "Mix 1 scoop (10g) in 200ml water, coconut water, or a smoothie. Consume once daily, ideally in the morning. The blend can be added to breakfast smoothies or juices for a more palatable experience. Start with half a scoop for the first week if new to green superfoods.",
      nutrition: [
        { label: "Spirulina", value: "3000mg" },
        { label: "Moringa Extract", value: "2000mg" },
        { label: "Chlorella", value: "1500mg" },
        { label: "Ashwagandha KSM-66", value: "600mg" },
        { label: "Brahmi Extract", value: "300mg" },
        { label: "Turmeric Extract", value: "500mg" },
      ],
      certifications: ["GMP", "Lab Tested", "Vegan", "FSSAI", "Organic Sourced"],
      faqs: [
        { q: "Will it taste strongly of greens?", a: "Yes — it has the natural flavour of spirulina and moringa which is characteristically earthy and grassy. Mixing with coconut water, pineapple juice, or a fruit smoothie greatly improves palatability." },
        { q: "Is it safe to take long-term?", a: "Yes — all ingredients have well-established safety profiles for daily long-term use. There are no known contraindications at the recommended dose for healthy adults." },
        { q: "Will it interfere with thyroid medications?", a: "Spirulina and Chlorella contain iodine. Those with thyroid conditions or on thyroid medications should consult their physician, as additional iodine intake needs to be managed carefully." },
        { q: "Is it suitable during pregnancy?", a: "Some ingredients (particularly Ashwagandha and high-dose spirulina) require physician consultation during pregnancy. We recommend seeking medical guidance before use." },
      ],
    },
  ],
};

export default function SagesSeasPage() {
  return <BrandPageTemplate data={data} />;
}
