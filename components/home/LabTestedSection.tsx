import Link from "next/link";
import { CheckCircle, FlaskConical, Microscope, ShieldCheck } from "lucide-react";

const testingSteps = [
  {
    icon: FlaskConical,
    step: "01",
    title: "Raw Material Testing",
    desc: "Every ingredient batch is tested for identity, purity, and potency before entering our facility.",
  },
  {
    icon: Microscope,
    step: "02",
    title: "In-Process Monitoring",
    desc: "Continuous quality checks at each stage of manufacturing to ensure consistency.",
  },
  {
    icon: ShieldCheck,
    step: "03",
    title: "Finished Product Analysis",
    desc: "Comprehensive third-party laboratory analysis of the finished product before release.",
  },
  {
    icon: CheckCircle,
    step: "04",
    title: "Certificate of Analysis",
    desc: "Every batch ships with a full Certificate of Analysis available for customer review.",
  },
];

export default function LabTestedSection() {
  return (
    <section className="section-padding bg-white">
      <div className="container-luxury">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="divider-gold" />
              <span className="text-[#C9A84C] text-xs tracking-[0.3em] uppercase font-medium">
                Our Lab Promise
              </span>
            </div>
            <h2
              className="text-4xl md:text-5xl font-bold text-[#1A3A2A] leading-tight mb-6"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Pure Science. Zero Compromise.
            </h2>
            <p className="text-[#6A6A6A] text-lg leading-relaxed mb-6">
              When we say lab tested, we mean it comprehensively. Our testing protocol covers
              heavy metals, microbials, pesticide residues, active compound potency, and shelf-life
              stability.
            </p>
            <p className="text-[#6A6A6A] leading-relaxed mb-8">
              We partner with NABL-accredited and internationally recognised laboratories to ensure
              our test results carry the highest credibility. Full transparency — always.
            </p>
            <Link
              href="/lab-reports"
              className="btn-pop btn-glow-forest inline-flex items-center gap-2 px-8 py-4 bg-[#1A3A2A] text-white font-medium rounded-full hover:bg-[#2D5A3D]"
            >
              View Lab Reports
            </Link>
          </div>

          {/* Right: Testing steps */}
          <div className="space-y-4">
            {testingSteps.map(({ icon: Icon, step, title, desc }) => (
              <div
                key={step}
                className="flex items-start gap-5 p-5 rounded-xl border border-[#E8E4DC] bg-[#FAF8F3] hover:border-[#C9A84C] transition-colors"
              >
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-xl bg-[#1A3A2A] flex items-center justify-center">
                    <Icon size={20} className="text-[#C9A84C]" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[#C9A84C] text-xs font-bold tracking-wider">{step}</span>
                    <h4
                      className="text-[#1A3A2A] font-bold"
                      style={{ fontFamily: "var(--font-playfair)" }}
                    >
                      {title}
                    </h4>
                  </div>
                  <p className="text-[#6A6A6A] text-sm leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
