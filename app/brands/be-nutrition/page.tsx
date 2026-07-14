import type { Metadata } from "next";
import BrandPageTemplate, { type BrandPageData } from "@/components/BrandPageTemplate";

export const metadata: Metadata = {
  title: "BE Nutrition — Sports & Lifestyle Nutrition | Desi Hub",
  description: "BE Nutrition delivers science-backed nutritional shakes, protein supplements, and functional nutrition for active lifestyles and peak performance.",
};

const data: BrandPageData = {
  name: "BE Nutrition",
  slug: "be-nutrition",
  tagline: "Sports & Lifestyle Nutrition",
  heroDesc: "Nutrition engineered for people who demand more from their bodies and their supplements. BE Nutrition combines scientific precision with clean, natural ingredients to fuel your best self.",
  about: "BE Nutrition was created for a specific type of person — one who takes their nutrition seriously, reads labels thoroughly, and refuses to compromise on ingredient quality. We formulate our products in GMP-certified facilities with ingredients you can pronounce and efficacy you can measure.",
  philosophy: "We believe your supplement should work as hard as you do. BE Nutrition products are formulated at clinically relevant doses, not 'pixel-dose' formulas designed to impress on labels but fail in practice. Full transparency — every ingredient, every dose, every claim substantiated.",
  gradient: "from-[#0A1A4A] to-[#1A2A6A]",
  accentColor: "#6A84C4",
  keyIngredients: [
    { name: "Whey Protein Isolate (WPI)", desc: "Cold-filtered whey protein isolate — highest bioavailability protein source with minimal lactose and fat." },
    { name: "Casein Protein", desc: "Slow-digesting micellar casein for sustained amino acid release and overnight muscle support." },
    { name: "Vitamin & Mineral Complex", desc: "Chelated and bioavailable micronutrients for comprehensive metabolic support." },
    { name: "Digestive Enzyme Complex", desc: "Protease, Lactase, and Amylase enzymes for enhanced protein digestion and absorption." },
    { name: "MCT Oil Powder", desc: "Medium-chain triglycerides providing clean, rapid energy without insulin spiking." },
    { name: "Inulin (Prebiotic Fibre)", desc: "Plant-derived prebiotic fibre that supports gut microbiome health alongside protein nutrition." },
  ],
  certifications: ["GMP Certified", "FSSAI Approved", "Lab Tested", "Informed Choice"],
  products: [
    {
      name: "Nutritional Shake Mix",
      subtitle: "Complete Meal Replacement & Nutrition Formula",
      desc: "A complete, balanced nutritional shake that provides the macronutrient profile of a well-planned meal in a convenient, delicious format. Formulated with a blend of whey isolate and casein for sustained protein delivery, complex carbohydrates for lasting energy, essential fats from MCT oil, and a comprehensive vitamin-mineral complex.",
      ingredients: [
        "Whey Protein Isolate (WPI 90%)", "Micellar Casein",
        "Rolled Oat Powder (Complex Carbohydrate)", "MCT Oil Powder",
        "Inulin (Prebiotic Fibre)", "Vitamin A, C, D3, E, K2",
        "B-Complex (B1, B2, B3, B5, B6, B7, B9, B12)",
        "Chelated Minerals (Zinc, Iron, Calcium, Magnesium)",
        "Digestive Enzyme Complex", "Natural Flavouring"
      ],
      benefits: [
        "30g protein per serving for muscle support and satiety",
        "Sustained energy from complex carbohydrates (low GI)",
        "Complete vitamin and mineral profile (25+ micronutrients)",
        "Prebiotic fibre supports gut health during high-protein diet",
        "MCT oil provides clean cognitive energy",
        "Ideal for meal replacement, post-workout, or nutritional gaps",
      ],
      usage: "Mix 2 scoops (60g) with 300–350ml cold water or low-fat milk. Shake or blend for 30 seconds. Can be consumed as a meal replacement, between meals, or within 60 minutes post-workout. For weight management, replace 1 meal daily. For muscle building, use in addition to regular meals.",
      nutrition: [
        { label: "Calories", value: "230 kcal" },
        { label: "Protein", value: "30g" },
        { label: "Carbohydrates", value: "20g" },
        { label: "of which Sugars", value: "6g" },
        { label: "Total Fat", value: "4g" },
        { label: "Fibre", value: "5g" },
        { label: "Calcium", value: "300mg" },
        { label: "Vitamin D3", value: "10mcg" },
      ],
      certifications: ["GMP", "Lab Tested", "FSSAI", "No Banned Substances"],
      faqs: [
        { q: "Is it suitable for vegetarians?", a: "BE Nutrition Shake Mix uses whey protein (dairy-derived) and is suitable for lacto-vegetarians. It is not vegan. A plant-protein variant (Pea + Rice) is available in our range." },
        { q: "Can diabetics use this product?", a: "The low-GI formulation and moderate sugar content (6g/serving) makes it more suitable for diabetics than most commercial shakes. However, always consult your endocrinologist before adding supplements to a diabetic management plan." },
        { q: "Will it cause digestive discomfort?", a: "The inclusion of Lactase enzyme and Digestive Enzyme Complex makes it well-tolerated even by those with mild lactose sensitivity. If you have a diagnosed dairy allergy, choose our plant-protein variant." },
        { q: "Is there any artificial sweetener?", a: "No. We use Stevia (Steviol Glycosides) as our sweetener of choice — a plant-derived, zero-calorie sweetener with a strong safety profile." },
      ],
    },
  ],
};

export default function BeNutritionPage() {
  return <BrandPageTemplate data={data} />;
}
