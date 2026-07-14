import type { Metadata } from "next";
import BrandPageTemplate, { type BrandPageData } from "@/components/BrandPageTemplate";

export const metadata: Metadata = {
  title: "Herbs & Hills — Ayurvedic Wellness & Natural Remedies | Desi Hub",
  description: "Experience the power of authentic Ayurvedic formulations from Herbs & Hills. Pain relief, joint care, and holistic wellness rooted in ancient wisdom.",
};

const data: BrandPageData = {
  name: "Herbs & Hills",
  slug: "herbs-hills",
  tagline: "Ayurvedic Wellness & Natural Remedies",
  heroDesc: "Five thousand years of Ayurvedic wisdom, elevated by modern extraction science. Every Herbs & Hills product is a bridge between ancient healing traditions and contemporary wellness needs.",
  about: "Herbs & Hills draws from the rich tradition of Indian Ayurvedic medicine, where plants from mountains, forests, and valleys have been used for centuries to support the body's natural healing processes. We work with traditional Vaidyas (Ayurvedic practitioners) and botanists to ensure every formulation respects classical principles while meeting modern safety and efficacy standards.",
  philosophy: "We believe the body already knows how to heal. Herbs & Hills formulations are designed to support, not suppress — working with the body's innate intelligence to restore balance, reduce pain, and promote lasting wellness. Every ingredient is traceable, every claim evidence-supported.",
  gradient: "from-[#5A2A0A] to-[#8B4513]",
  accentColor: "#D4A574",
  keyIngredients: [
    { name: "Ashwagandha (Withania somnifera)", desc: "Adaptogenic root that reduces inflammation, stress, and supports joint health and muscle recovery." },
    { name: "Mahanarayan Oil Base", desc: "Classical Ayurvedic oil formulation for deep joint and muscle penetration." },
    { name: "Eucalyptus Oil", desc: "Powerful analgesic and anti-inflammatory compound for topical pain relief." },
    { name: "Shallaki (Boswellia serrata)", desc: "Clinically validated anti-inflammatory for osteoarthritis and joint pain management." },
    { name: "Nirgundi (Vitex negundo)", desc: "Traditionally used for musculoskeletal pain, inflammation, and nerve discomfort." },
    { name: "Camphor (Cinnamomum camphora)", desc: "Natural cooling and analgesic compound that activates TRPM8 cold receptors for relief." },
  ],
  certifications: ["GMP Certified", "Ayurvedic Product License", "Lab Tested", "AYUSH Compliant"],
  products: [
    {
      name: "Pain Relief Oil",
      subtitle: "Fast-Acting Ayurvedic Analgesic Oil",
      desc: "Our most celebrated formulation — a potent blend of 21 Ayurvedic herbs and oils that delivers fast, deep penetrating relief from muscular pain, joint stiffness, and nerve discomfort. The formulation is based on classical Mahanarayan and Dhanvantari oil traditions, enhanced with targeted extracts for modern therapeutic efficacy.",
      ingredients: [
        "Mahanarayan Oil Base", "Eucalyptus Essential Oil", "Camphor",
        "Wintergreen Oil (Methyl Salicylate)", "Turpentine Oil",
        "Nirgundi Leaf Extract", "Ashwagandha Root Extract",
        "Castor Oil", "Sesame Oil (Cold-pressed)", "Clove Bud Oil"
      ],
      benefits: [
        "Fast-acting pain relief within 10–15 minutes of application",
        "Deep tissue penetration for joint and muscle pain",
        "Anti-inflammatory — reduces localised swelling",
        "Improves circulation to pain site for accelerated healing",
        "Non-greasy, absorbs quickly without staining",
        "Suitable for chronic and acute musculoskeletal conditions",
      ],
      usage: "Apply 3–5 ml to the affected area and massage gently in circular motions for 2–3 minutes until absorbed. For best results, use 2–3 times daily — morning, mid-day, and before bed. For chronic conditions, consistent use for a minimum of 4–6 weeks is recommended. Do not apply to broken skin or open wounds.",
      certifications: ["Ayurvedic License", "GMP", "Lab Tested", "AYUSH"],
      faqs: [
        { q: "How quickly does it work?", a: "Most users report a warming sensation and initial relief within 10–15 minutes of application. For deep-seated chronic pain, consistent daily use over 2–4 weeks shows cumulative benefit." },
        { q: "Is it safe for elderly users?", a: "Yes — the formulation is well-tolerated by elderly individuals. However, those with skin sensitivity should do a patch test first. Consult a physician if taking anticoagulant medication." },
        { q: "Can it be used during pregnancy?", a: "We recommend consulting a qualified physician before use during pregnancy, as some herbal constituents (particularly Camphor and Wintergreen) should be used with caution in pregnancy." },
        { q: "Is it habit-forming?", a: "No. Herbs & Hills Pain Relief Oil contains no habit-forming substances. It can be used continuously as needed, with no dependence concerns." },
      ],
    },
    {
      name: "Joint Care Formula",
      subtitle: "Ayurvedic Capsules for Joint Health & Mobility",
      desc: "A comprehensive oral Ayurvedic formulation for joint health, mobility support, and inflammation reduction. Combines clinically studied Boswellia (Shallaki) with Ashwagandha, Guggul, and Giloy in a synergistic blend designed for both acute and chronic joint conditions.",
      ingredients: [
        "Shallaki (Boswellia serrata) Extract (65% AKBA)",
        "Ashwagandha Root Extract (5% Withanolides)",
        "Guggul (Commiphora wightii) Extract",
        "Giloy (Tinospora cordifolia) Stem Extract",
        "Turmeric Extract (95% Curcuminoids)",
        "Ginger Root Extract", "Piperine (for bioavailability)"
      ],
      benefits: [
        "Reduces joint pain and morning stiffness (Boswellia: RCT-validated)",
        "Supports cartilage health and joint fluid production",
        "Anti-inflammatory without GI side effects of NSAIDs",
        "Improves range of motion and mobility",
        "Antioxidant protection for joint tissue",
        "Supports uric acid metabolism (Gout support)",
      ],
      usage: "Take 2 capsules twice daily after meals with warm water. For optimal results, continue for a minimum of 8–12 weeks. Can be taken alongside Pain Relief Oil for a comprehensive joint care protocol.",
      nutrition: [
        { label: "Shallaki Extract", value: "400mg" },
        { label: "Ashwagandha", value: "300mg" },
        { label: "Guggul Extract", value: "200mg" },
        { label: "Turmeric Extract", value: "150mg" },
        { label: "Giloy Extract", value: "100mg" },
      ],
      certifications: ["Ayurvedic License", "GMP", "Lab Tested", "FSSAI"],
      faqs: [
        { q: "Is it safe to take with conventional arthritis medications?", a: "The ingredients have a good safety profile. However, as Boswellia and Turmeric may have mild blood-thinning effects, always inform your physician about supplements you are taking, especially if on NSAIDs or anticoagulants." },
        { q: "How long before I see results?", a: "Most users notice meaningful improvement in pain and stiffness within 4–6 weeks of consistent use. Full therapeutic benefit is typically experienced at 8–12 weeks." },
        { q: "Is this suitable for osteoarthritis and rheumatoid arthritis?", a: "The formulation addresses inflammatory mechanisms common to both conditions. Shallaki (Boswellia) has specific clinical evidence for osteoarthritis. For RA, use as a complementary approach alongside your rheumatologist's treatment plan." },
        { q: "Are there any dietary recommendations?", a: "For best results, reduce pro-inflammatory foods (refined sugar, processed vegetable oils, alcohol). An anti-inflammatory diet rich in vegetables, turmeric, omega-3 fatty acids, and ginger synergises with the formula." },
      ],
    },
  ],
};

export default function HerbsHillsPage() {
  return <BrandPageTemplate data={data} />;
}
