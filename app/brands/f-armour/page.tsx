import type { Metadata } from "next";
import BrandPageTemplate, { type BrandPageData } from "@/components/BrandPageTemplate";

export const metadata: Metadata = {
  title: "F-Armour — Immunity & Protection | Desi Hub",
  description: "F-Armour offers premium immunity and protection formulations to strengthen your body's natural defences through science-backed preventive health solutions.",
};

const data: BrandPageData = {
  name: "F-Armour",
  slug: "f-armour",
  tagline: "Immunity & Preventive Protection",
  heroDesc: "Your immune system is your first and most powerful line of defence. F-Armour formulations are engineered to fortify, activate, and sustain immunity at every level.",
  about: "F-Armour was developed in the aftermath of a global awakening around immunity and preventive health. We recognised that most 'immunity boosters' in the market were either underdosed, poorly formulated, or based on minimal evidence. F-Armour was our answer: a range of genuinely potent, evidence-based immunity and protection formulations.",
  philosophy: "Immunity is not built in a day — or with a single ingredient. F-Armour formulations address immunity comprehensively: from gut microbiome balance (70% of immunity resides in the gut) to adaptive immune cell support, from antioxidant protection to anti-inflammatory modulation.",
  gradient: "from-[#3A0A0A] to-[#5A1A1A]",
  accentColor: "#C45A5A",
  keyIngredients: [
    { name: "Beta-Glucan (1,3/1,6)", desc: "The gold standard immune-activating polysaccharide — triggers innate immune response and activates macrophages." },
    { name: "Vitamin C (Ascorbic Acid)", desc: "Essential for immune cell function, antiviral activity, and collagen synthesis for barrier protection." },
    { name: "Zinc Gluconate", desc: "Critical for immune cell development, thymus function, and direct antiviral activity." },
    { name: "Tulsi (Holy Basil) Extract", desc: "Revered Ayurvedic immunomodulator with antiviral, antibacterial, and adaptogenic properties." },
    { name: "Shilajit (Purified Mumijo)", desc: "Himalayan mineral pitch rich in fulvic acid — enhances absorption of other nutrients and supports mitochondrial function." },
    { name: "Elderberry (Sambucus nigra)", desc: "One of the most evidence-supported natural antivirals — effective against multiple respiratory viruses." },
  ],
  certifications: ["GMP Certified", "Lab Tested", "FSSAI Approved", "Clinical Grade Ingredients"],
  products: [
    {
      name: "Immunity Defence Formula",
      subtitle: "Comprehensive Multi-Pathway Immune Support",
      desc: "F-Armour's flagship immunity formula — a comprehensive, multi-pathway immune support supplement that addresses both innate and adaptive immunity. Formulated at clinical doses with pharmaceutical-grade ingredients, this is not a token wellness supplement but a serious daily immunity investment.",
      ingredients: [
        "Beta-1,3/1,6-Glucan (500mg)", "Vitamin C Buffered (1500mg)",
        "Zinc Gluconate (30mg)", "Vitamin D3 (4000 IU)",
        "Elderberry Extract 10:1 (500mg)", "Tulsi Extract (300mg)",
        "Echinacea Purpurea Root Extract (250mg)", "Shilajit Purified Extract (200mg)",
        "Selenium (Selenomethionine) (200mcg)", "Vitamin K2 MK-7 (100mcg)"
      ],
      benefits: [
        "Beta-Glucan activates macrophages and NK cells for enhanced pathogen recognition",
        "High-dose Vitamin D3 — the immune master regulator",
        "Zinc and Selenium — essential trace minerals for immune enzyme function",
        "Elderberry's flavonoids block viral cell entry mechanisms",
        "Tulsi modulates Th1/Th2 balance for appropriate immune response",
        "Shilajit enhances energy production in immune cells (mitochondrial support)",
        "Addresses all arms of immunity — innate, adaptive, barrier, and microbiome",
      ],
      usage: "Take 2 capsules daily with a meal containing dietary fat (Vitamins D3 and K2 are fat-soluble). For acute exposure or at illness onset, take 3 capsules daily for a maximum of 7 days. Best taken in the morning to align with circadian immune function.",
      nutrition: [
        { label: "Beta-1,3/1,6-Glucan", value: "500mg" },
        { label: "Vitamin C", value: "1500mg" },
        { label: "Vitamin D3", value: "4000 IU" },
        { label: "Zinc", value: "30mg" },
        { label: "Elderberry Extract", value: "500mg" },
        { label: "Selenium", value: "200mcg" },
      ],
      certifications: ["GMP", "Lab Tested", "FSSAI", "Clinical Grade"],
      faqs: [
        { q: "What is Beta-Glucan and why is it the key ingredient?", a: "Beta-1,3/1,6-Glucan is a polysaccharide from yeast cell walls that is one of the most thoroughly studied immunomodulators. Unlike immune 'boosters' that nonspecifically stimulate immunity (risking autoimmune flares), Beta-Glucan primes innate immune cells to respond faster and more accurately to genuine threats." },
        { q: "Is 4000 IU of Vitamin D safe?", a: "For most Indian adults, the upper tolerable intake of Vitamin D3 is 4000 IU/day, and many authorities recommend higher. Given India's paradoxical Vitamin D deficiency problem (despite abundant sunshine), supplementation at this level is often appropriate. Periodic blood testing of 25(OH)D levels is advisable for long-term users." },
        { q: "Can I take it alongside an autoimmune condition?", a: "Those with autoimmune conditions (Lupus, Multiple Sclerosis, Rheumatoid Arthritis, Hashimoto's) should consult a rheumatologist or immunologist before using immune-modulating supplements. While our formula is immunomodulating rather than simply stimulating, medical supervision is advised." },
        { q: "When is the best time to start taking it?", a: "There is no wrong time. For optimal benefits, begin at least 4–6 weeks before high-risk seasons (monsoon, winter) or travel to allow baseline immune priming." },
      ],
    },
  ],
};

export default function FArmourPage() {
  return <BrandPageTemplate data={data} />;
}
