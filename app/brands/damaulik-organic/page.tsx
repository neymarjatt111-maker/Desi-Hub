import type { Metadata } from "next";
import BrandPageTemplate, { type BrandPageData } from "@/components/BrandPageTemplate";

export const metadata: Metadata = {
  title: "DaMaulik Organic — Premium Organic Foods & Spices | Desi Hub",
  description: "Discover DaMaulik Organic's range of certified organic Indian spices, masalas, and superfoods. Farm-to-table purity you can taste.",
};

const data: BrandPageData = {
  name: "DaMaulik Organic",
  slug: "damaulik-organic",
  tagline: "Premium Organic Foods & Spices",
  heroDesc: "Bringing the richness of India's organic farms to your kitchen. Every spice, every masala, every superfood — crafted with uncompromising purity and authentic flavour.",
  about: "DaMaulik Organic was born from a deep respect for Indian culinary heritage and the belief that truly great food starts with truly pure ingredients. We partner with certified organic farmers across India's most fertile spice-growing regions — from the cardamom forests of Kerala to the turmeric fields of Andhra Pradesh.",
  philosophy: "Our philosophy is simple: nature's ingredients need no enhancement. We cold-process our spices to preserve their volatile oils, antioxidants, and authentic flavour profiles — delivering products that taste the way they were meant to taste before industrial farming compromised our food.",
  gradient: "from-[#2A4A1A] to-[#4A6A2A]",
  accentColor: "#8FAF8A",
  keyIngredients: [
    { name: "Certified Organic Turmeric", desc: "High-curcumin turmeric from Andhra Pradesh, cold-ground to preserve bioactive compounds." },
    { name: "Kashmiri Red Chilli", desc: "Deep red, mild heat Kashmiri chillies prized for natural colour and flavour depth." },
    { name: "Kerala Black Pepper", desc: "Single-origin black pepper with rich piperine content from forest-friendly cultivation." },
    { name: "Organic Coriander", desc: "Aromatic whole coriander seeds and powder from dedicated organic farms in Rajasthan." },
    { name: "Himalayan Pink Salt", desc: "Mineral-rich hand-harvested salt from Himalayan rock deposits." },
    { name: "Certified Organic Cumin", desc: "High-volatile-oil cumin sourced from Gujarat's premium organic growing belts." },
  ],
  certifications: ["India Organic Certified", "FSSAI Approved", "Non-GMO Verified", "GMP Facility", "Lab Tested"],
  products: [
    {
      name: "Sabzi Masala",
      subtitle: "All-Purpose Vegetable Spice Blend",
      desc: "Our flagship Sabzi Masala is a perfectly balanced blend of 16 organic spices, crafted to enhance the natural flavour of Indian vegetables without overpowering them. Slow-roasted and cold-ground to preserve the essential oils that deliver depth, aroma, and authentic taste.",
      ingredients: [
        "Organic Coriander", "Organic Cumin", "Certified Organic Turmeric",
        "Kashmiri Red Chilli", "Organic Black Pepper", "Dried Mango Powder (Amchur)",
        "Rock Salt", "Organic Fennel Seeds", "Dried Fenugreek Leaves",
        "Organic Cardamom", "Organic Cloves", "Organic Cinnamon",
        "Star Anise", "Bay Leaves", "Organic Ginger Powder", "Asafoetida (Hing)"
      ],
      benefits: [
        "Rich in antioxidants from organic turmeric and red chilli",
        "Supports digestive health with cumin, fennel, and coriander",
        "Anti-inflammatory properties from curcumin and black pepper synergy",
        "No artificial colours, preservatives, or flavour enhancers",
        "Cold-processed to retain maximum nutritional integrity",
      ],
      usage: "Add 1–2 teaspoons per 250g of vegetables. Best added mid-cooking after initial sautéing of aromatics. For curries, bloom in warm oil before adding vegetables. Can also be used as a dry rub or sprinkle for salads and roasted dishes.",
      certifications: ["Organic Certified", "Lab Tested", "Non-GMO", "Vegan"],
      faqs: [
        { q: "Is Sabzi Masala suitable for children?", a: "Yes, the mild-medium heat level is generally suitable for children above 3 years. Parents who prefer a milder version can use half the quantity." },
        { q: "How should I store this product?", a: "Store in a cool, dry place away from direct sunlight and moisture. Once opened, ensure the lid is sealed tightly after each use. Best used within 6 months of opening." },
        { q: "Does it contain gluten?", a: "DaMaulik Organic Sabzi Masala is naturally gluten-free. It is processed in a facility that also handles gluten-containing products — those with celiac disease should check individual batch allergen reports." },
        { q: "Why does the colour vary between batches?", a: "As a 100% natural product with no artificial colours, slight colour variation between harvests is natural. This is a sign of genuine organic produce — not a quality issue." },
      ],
    },
    {
      name: "Organic Garam Masala",
      subtitle: "Premium Whole Spice Warming Blend",
      desc: "A refined blend of organic whole spices, freshly ground in small batches to capture the warmth and complexity of traditional Indian garam masala. Designed for finishing dishes and adding depth to marinades, biryanis, and dals.",
      ingredients: [
        "Organic Cardamom (Green)", "Organic Cardamom (Black)", "Organic Cinnamon",
        "Organic Cloves", "Star Anise", "Organic Black Pepper (Long)",
        "Organic Mace", "Organic Nutmeg", "Organic Bay Leaves"
      ],
      benefits: [
        "Warming digestive support from traditional spice combination",
        "Rich in antioxidants and anti-inflammatory compounds",
        "Aids post-meal digestion and reduces bloating",
        "Enhances iron absorption from plant-based meals",
        "No fillers, anti-caking agents, or flow additives",
      ],
      usage: "Use 1/2 teaspoon as a finishing spice, added in the last 2 minutes of cooking or sprinkled over finished dishes. Ideal for biryanis, rich curries, chai, and marinades. Use sparingly — a little goes a long way.",
      certifications: ["Organic Certified", "Lab Tested", "Non-GMO", "Vegan"],
      faqs: [
        { q: "What makes this garam masala different?", a: "Unlike commercial blends that use pre-ground spices and fillers, our Garam Masala is made from whole organic spices that are ground fresh in small batches, retaining essential oils and full aromatic complexity." },
        { q: "How long does it stay fresh?", a: "Sealed, it has a shelf life of 24 months. Once opened, use within 3–4 months for best aroma. Store in an airtight glass container away from heat and light." },
        { q: "Can it be used in baking?", a: "Yes — it adds a wonderful warmth to spiced cakes, biscuits, and breads. Start with 1/4 teaspoon and adjust to taste." },
        { q: "Is this suitable for people with nut allergies?", a: "Our spice blends do not contain nuts as ingredients, but they are processed in a facility where nuts may be present. Check with our customer support for the latest batch allergen report." },
      ],
    },
    {
      name: "Organic Turmeric Powder",
      subtitle: "High-Curcumin Certified Organic",
      desc: "Single-origin, high-curcumin turmeric from India's premium turmeric belt in Andhra Pradesh. Our turmeric contains a minimum 3.5% curcumin content (lab verified) — significantly higher than commercial turmeric — with an intense golden colour and rich, earthy aroma.",
      ingredients: ["100% Certified Organic Curcuma longa (Turmeric Root)"],
      benefits: [
        "Minimum 3.5% curcumin content — verified by third-party labs",
        "Powerful anti-inflammatory properties (clinical evidence base)",
        "Antioxidant-rich — supports cellular health",
        "Supports joint health and mobility",
        "Liver-supportive and digestive properties",
        "Immune-modulating activity",
      ],
      usage: "For culinary use: add 1/2–1 teaspoon to curries, dals, rice, smoothies, or golden milk. For maximum bioavailability, consume with black pepper (piperine increases curcumin absorption by up to 2000%) and a healthy fat.",
      certifications: ["India Organic", "Lab Verified Curcumin 3.5%+", "Non-GMO", "Vegan"],
      faqs: [
        { q: "What is the curcumin percentage?", a: "Our Organic Turmeric is lab tested to confirm a minimum curcumin content of 3.5% per batch. A Certificate of Analysis is available upon request." },
        { q: "Why should I consume it with black pepper?", a: "Piperine in black pepper enhances the bioavailability of curcumin by up to 2000%, as evidenced in peer-reviewed research. Our Sabzi Masala is designed with this synergy built in." },
        { q: "Is it suitable for daily use?", a: "Yes — 1/2 to 1 teaspoon daily is considered safe and beneficial for most adults. Those on blood thinners or with gallbladder issues should consult a physician before supplemental use." },
        { q: "How is organic certification verified?", a: "Our turmeric farms are audited annually by third-party certification bodies. Certificates are available for review at all times." },
      ],
    },
  ],
};

export default function DaMaulikOrganicPage() {
  return <BrandPageTemplate data={data} />;
}
