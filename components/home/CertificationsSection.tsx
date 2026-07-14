const certifications = [
  { code: "GMP", name: "Good Manufacturing Practice", desc: "Pharmaceutical-grade manufacturing standards" },
  { code: "ISO", name: "ISO 22000:2018", desc: "International food safety management" },
  { code: "FSSAI", name: "FSSAI Certified", desc: "Food Safety and Standards Authority of India" },
  { code: "ORG", name: "Organic Certified", desc: "Third-party organic product certification" },
  { code: "LAB", name: "Lab Tested", desc: "Independent analytical laboratory testing" },
  { code: "HALAL", name: "Halal Compliant", desc: "Meets halal dietary requirements" },
  { code: "VEGAN", name: "Vegan Friendly", desc: "No animal-derived ingredients" },
  { code: "NON-GMO", name: "Non-GMO", desc: "Free from genetically modified organisms" },
];

export default function CertificationsSection() {
  return (
    <section className="section-padding bg-[#FAF8F3]">
      <div className="container-luxury">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="divider-gold" />
            <span className="text-[#C9A84C] text-xs tracking-[0.3em] uppercase font-medium">
              Trust & Compliance
            </span>
            <span className="divider-gold" />
          </div>
          <h2
            className="text-4xl md:text-5xl font-bold text-[#1A3A2A] mb-4"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Certified. Verified. Trusted.
          </h2>
          <p className="text-[#6A6A6A] text-lg max-w-2xl mx-auto">
            Our certifications are not badges — they are promises. Each one represents a
            rigorous audit, an independent assessment, and a standard we maintain daily.
          </p>
        </div>

        {/* Certifications grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-12">
          {certifications.map(({ code, name, desc }) => (
            <div
              key={code}
              className="group p-6 rounded-2xl bg-white border border-[#E8E4DC] text-center hover:border-[#C9A84C] hover:shadow-lg transition-all duration-300"
            >
              <div className="w-16 h-16 rounded-full bg-[#1A3A2A] flex items-center justify-center mx-auto mb-4 group-hover:bg-[#C9A84C] transition-colors">
                <span className="text-white font-bold text-xs tracking-wide">{code}</span>
              </div>
              <h4
                className="text-sm font-bold text-[#1A3A2A] mb-1"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                {name}
              </h4>
              <p className="text-[#6A6A6A] text-xs">{desc}</p>
            </div>
          ))}
        </div>

        {/* Quality assurance bar */}
        <div className="rounded-2xl bg-[#1A3A2A] p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3
              className="text-2xl font-bold text-white mb-2"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Lab Tested. Quality Assured.
            </h3>
            <p className="text-white/60">
              Every batch undergoes a full Certificate of Analysis before release.
            </p>
          </div>
          <a
            href="/lab-reports"
            className="flex-shrink-0 px-8 py-3 bg-[#C9A84C] text-white font-medium rounded-full hover:bg-[#A8893C] transition-colors"
          >
            View Lab Reports →
          </a>
        </div>
      </div>
    </section>
  );
}
