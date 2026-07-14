import { CheckCircle, FlaskConical, Leaf, Package, ShieldCheck, Star, Truck, Users } from "lucide-react";
import Reveal from "@/components/Reveal";

const reasons = [
  {
    icon: Leaf,
    title: "100% Natural Ingredients",
    desc: "We source only the finest natural and organic ingredients, free from harmful chemicals, artificial preservatives, and synthetic additives.",
  },
  {
    icon: FlaskConical,
    title: "Research-Driven Formulations",
    desc: "Every product is developed by qualified nutritionists, Ayurvedic experts, and food scientists using peer-reviewed research.",
  },
  {
    icon: ShieldCheck,
    title: "Third-Party Lab Tested",
    desc: "All products undergo rigorous third-party laboratory testing for purity, potency, and safety before reaching your hands.",
  },
  {
    icon: Package,
    title: "Premium Packaging",
    desc: "Our sustainable, tamper-proof packaging preserves product integrity while minimising environmental impact.",
  },
  {
    icon: Star,
    title: "GMP & ISO Certified",
    desc: "Manufacturing facilities hold GMP and ISO certifications, ensuring pharmaceutical-grade quality standards.",
  },
  {
    icon: Users,
    title: "Trusted by Thousands",
    desc: "Over 50,000 customers across India trust Desi Hub brands for their daily wellness routines.",
  },
  {
    icon: CheckCircle,
    title: "Transparent Labelling",
    desc: "Full ingredient disclosure, nutritional information, and clear usage guidelines on every product.",
  },
  {
    icon: Truck,
    title: "Pan-India Availability",
    desc: "Available across 20+ states through retail, pharmacy, and direct-to-consumer channels.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="section-padding bg-white">
      <div className="container-luxury">
        {/* Header */}
        <Reveal className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="divider-gold" />
            <span className="text-[#C9A84C] text-xs tracking-[0.3em] uppercase font-medium">
              Why Desi Hub
            </span>
            <span className="divider-gold" />
          </div>
          <h2
            className="text-4xl md:text-5xl font-bold text-[#1A3A2A] mb-4"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            The Desi Hub Difference
          </h2>
          <p className="text-[#6A6A6A] text-lg max-w-2xl mx-auto">
            From seed to shelf, every step of our process is governed by an unwavering
            commitment to quality, transparency, and efficacy.
          </p>
        </Reveal>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map(({ icon: Icon, title, desc }, i) => (
            <Reveal key={title} delay={i * 55}>
            <div
              className="group p-7 rounded-2xl border border-[#E8E4DC] bg-[#FAF8F3] hover:bg-[#1A3A2A] hover:border-[#1A3A2A] transition-all duration-400 hover-lift h-full"
            >
              <div className="w-12 h-12 rounded-xl bg-[#1A3A2A] group-hover:bg-[#C9A84C] flex items-center justify-center mb-5 transition-colors duration-400">
                <Icon size={22} className="text-[#C9A84C] group-hover:text-white transition-colors" />
              </div>
              <h3
                className="text-base font-bold text-[#1A3A2A] group-hover:text-white mb-3 transition-colors duration-400"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                {title}
              </h3>
              <p className="text-[#6A6A6A] group-hover:text-white/70 text-sm leading-relaxed transition-colors duration-400">
                {desc}
              </p>
            </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
