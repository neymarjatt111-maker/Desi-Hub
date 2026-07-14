import { Factory, FlaskConical, Leaf, Microscope, Recycle, ThermometerSun } from "lucide-react";

const capabilities = [
  { icon: Factory, label: "State-of-the-Art Facility", desc: "GMP-certified manufacturing plants equipped with cutting-edge machinery" },
  { icon: Microscope, label: "In-House R&D Lab", desc: "Dedicated research labs staffed by nutritionists and Ayurvedic scientists" },
  { icon: FlaskConical, label: "Quality Control", desc: "Multi-stage testing protocols at every production milestone" },
  { icon: ThermometerSun, label: "Cold Chain Integrity", desc: "Temperature-controlled storage and distribution for active compounds" },
  { icon: Leaf, label: "Organic Processing", desc: "Dedicated organic processing lines to prevent cross-contamination" },
  { icon: Recycle, label: "Sustainable Operations", desc: "Solar-powered facilities with zero-liquid-discharge systems" },
];

export default function ManufacturingSection() {
  return (
    <section className="section-padding bg-[#1A3A2A] relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full border border-[#C9A84C]/10" />
        <div className="absolute -bottom-32 -left-32 w-[400px] h-[400px] rounded-full border border-[#C9A84C]/10" />
      </div>

      <div className="container-luxury relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="divider-gold" />
              <span className="text-[#C9A84C] text-xs tracking-[0.3em] uppercase font-medium">
                Manufacturing Excellence
              </span>
            </div>
            <h2
              className="text-4xl md:text-5xl font-bold text-white leading-tight mb-6"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Where Quality is Engineered, Not Assumed
            </h2>
            <p className="text-white/70 text-lg leading-relaxed mb-6">
              Our manufacturing infrastructure represents decades of investment in quality,
              precision, and sustainability. Every Desi Hub product is born in an environment
              designed to preserve the integrity of every ingredient.
            </p>
            <p className="text-white/60 leading-relaxed mb-8">
              From raw material sourcing audits to finished goods testing, our quality management
              system leaves nothing to chance. Every batch carries a certificate of analysis
              before it leaves our facility.
            </p>
            <div className="flex flex-wrap gap-3">
              {["ISO 22000", "GMP Certified", "FSSAI Approved", "Organic Certified", "Halal Compliant"].map((cert) => (
                <span
                  key={cert}
                  className="px-4 py-2 rounded-full border border-[#C9A84C]/40 text-[#C9A84C] text-sm"
                >
                  {cert}
                </span>
              ))}
            </div>
          </div>

          {/* Right: Capabilities */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {capabilities.map(({ icon: Icon, label, desc }) => (
              <div
                key={label}
                className="p-5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-[#C9A84C]/20 flex items-center justify-center mb-3">
                  <Icon size={18} className="text-[#C9A84C]" />
                </div>
                <h4 className="text-white font-semibold text-sm mb-1">{label}</h4>
                <p className="text-white/50 text-xs leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
