import type { Metadata } from "next";
import { CheckCircle, Download, FlaskConical, Microscope, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Lab Reports & Quality Certificates — Desi Hub",
  description: "View Desi Hub's third-party lab testing reports, quality certificates, and manufacturing compliance documentation for all brands.",
};

const testingTypes = [
  { icon: FlaskConical, title: "Heavy Metal Testing", desc: "NABL-accredited labs test for Lead, Mercury, Arsenic, Cadmium across all raw materials and finished products.", standards: ["WHO Safe Limits", "FSSAI Standards", "USP <232>"] },
  { icon: Microscope, title: "Microbial Safety", desc: "Total plate count, yeast, mould, E.coli, Salmonella, and Staphylococcus testing on every finished product batch.", standards: ["FDA Microbiological Standards", "IP Standards", "ISO 4833"] },
  { icon: ShieldCheck, title: "Pesticide Residue Analysis", desc: "Multi-residue pesticide screening covering 400+ agricultural chemicals — mandatory for all plant-based ingredients.", standards: ["EU MRL Standards", "Codex Alimentarius", "FSSAI Limits"] },
  { icon: CheckCircle, title: "Active Compound Potency", desc: "Standardisation testing to verify declared concentrations of bioactive compounds (curcumin, bacosides, withanolides, etc.).", standards: ["HPLC Analysis", "CoA Verification", "IP Method"] },
];

const reportCategories = [
  {
    brand: "DaMaulik Organic",
    reports: [
      { name: "Sabzi Masala — Batch COA Q1 2024", type: "Certificate of Analysis", date: "Jan 2024" },
      { name: "Organic Turmeric — Heavy Metal & Pesticide Report", type: "Safety Report", date: "Feb 2024" },
      { name: "Garam Masala — Microbiological Safety Certificate", type: "Microbial Report", date: "Mar 2024" },
    ],
  },
  {
    brand: "Herbs & Hills",
    reports: [
      { name: "Pain Relief Oil — Heavy Metal Screening", type: "Safety Report", date: "Jan 2024" },
      { name: "Joint Care Formula — Potency Assay", type: "Potency Report", date: "Feb 2024" },
      { name: "Herbs & Hills — GMP Compliance Certificate 2024", type: "Compliance Certificate", date: "Jan 2024" },
    ],
  },
  {
    brand: "Rootin",
    reports: [
      { name: "Triphala Gold — HPLC Tannin Assay", type: "Potency Report", date: "Feb 2024" },
      { name: "GUT 14 Detox — Microbiological Safety", type: "Microbial Report", date: "Mar 2024" },
      { name: "Triphala Gold — Heavy Metal Panel", type: "Safety Report", date: "Jan 2024" },
    ],
  },
  {
    brand: "BE Nutrition",
    reports: [
      { name: "Nutritional Shake Mix — Protein Assay (Kjeldahl)", type: "Potency Report", date: "Feb 2024" },
      { name: "Shake Mix — Banned Substance Screen", type: "Doping Compliance", date: "Jan 2024" },
      { name: "BE Nutrition — Nutritional Label Verification", type: "Label Compliance", date: "Mar 2024" },
    ],
  },
  {
    brand: "Energie9 Pro",
    reports: [
      { name: "EAA Formula — Amino Acid Profile (HPLC)", type: "Potency Report", date: "Feb 2024" },
      { name: "Electrolyte Formula — Banned Substance Screen", type: "Doping Compliance", date: "Mar 2024" },
      { name: "Energie9 Pro — Informed Sport Batch Certificate", type: "Third-Party Certification", date: "Jan 2024" },
    ],
  },
  {
    brand: "F-Armour",
    reports: [
      { name: "Immunity Defence Formula — Vitamin D3 Potency", type: "Potency Report", date: "Feb 2024" },
      { name: "Beta-Glucan Content Verification", type: "Potency Report", date: "Mar 2024" },
      { name: "F-Armour — GMP Compliance Audit 2024", type: "Compliance Certificate", date: "Jan 2024" },
    ],
  },
];

const labs = [
  { name: "Eurofins India", accreditation: "NABL, ISO 17025", speciality: "Heavy metals, Pesticides, Microbials" },
  { name: "VIMTA Labs", accreditation: "NABL, FDA Registered", speciality: "Nutritional analysis, Potency assays" },
  { name: "SGS India", accreditation: "ISO 17025, FSSAI Empanelled", speciality: "Multi-residue pesticide screening" },
  { name: "Intertek India", accreditation: "NABL, International Accreditation", speciality: "Sports nutrition, Banned substances" },
];

export default function LabReportsPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-24 bg-[#1A3A2A] overflow-hidden">
        <div className="container-luxury relative z-10 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="divider-gold" />
            <span className="text-[#C9A84C] text-xs tracking-[0.3em] uppercase font-medium">Transparency</span>
            <span className="divider-gold" />
          </div>
          <h1
            className="text-5xl md:text-6xl font-bold text-white mb-6"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Lab Reports & Quality Certifications
          </h1>
          <p className="text-white/70 text-xl max-w-2xl mx-auto">
            Every Desi Hub product is tested before it reaches you. Full transparency is not
            just a promise — it is a policy we enforce through independent third-party testing.
          </p>
        </div>
      </section>

      {/* Testing overview */}
      <section className="section-padding bg-white">
        <div className="container-luxury">
          <div className="text-center mb-14">
            <h2
              className="text-4xl font-bold text-[#1A3A2A] mb-4"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Our Testing Protocol
            </h2>
            <p className="text-[#6A6A6A] text-lg max-w-2xl mx-auto">
              We test for more than the law requires — because our customers deserve more than
              the legal minimum.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testingTypes.map(({ icon: Icon, title, desc, standards }) => (
              <div key={title} className="p-7 rounded-2xl border border-[#E8E4DC] bg-[#FAF8F3]">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#1A3A2A] flex items-center justify-center flex-shrink-0">
                    <Icon size={22} className="text-[#C9A84C]" />
                  </div>
                  <div>
                    <h3
                      className="text-xl font-bold text-[#1A3A2A] mb-2"
                      style={{ fontFamily: "var(--font-playfair)" }}
                    >
                      {title}
                    </h3>
                    <p className="text-[#6A6A6A] text-sm leading-relaxed mb-3">{desc}</p>
                    <div className="flex flex-wrap gap-2">
                      {standards.map((s) => (
                        <span key={s} className="text-xs px-2 py-1 rounded border border-[#C9A84C]/40 text-[#C9A84C]">{s}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partner labs */}
      <section className="py-16 bg-[#FAF8F3]">
        <div className="container-luxury">
          <h2
            className="text-3xl font-bold text-[#1A3A2A] mb-8 text-center"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Our Laboratory Partners
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {labs.map(({ name, accreditation, speciality }) => (
              <div key={name} className="p-5 rounded-xl bg-white border border-[#E8E4DC] text-center">
                <div className="w-12 h-12 rounded-full bg-[#1A3A2A] flex items-center justify-center mx-auto mb-3">
                  <Microscope size={20} className="text-[#C9A84C]" />
                </div>
                <h4 className="font-bold text-[#1A3A2A] mb-1">{name}</h4>
                <p className="text-[#C9A84C] text-xs font-medium mb-1">{accreditation}</p>
                <p className="text-[#6A6A6A] text-xs">{speciality}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reports by brand */}
      <section className="section-padding bg-white">
        <div className="container-luxury">
          <h2
            className="text-3xl font-bold text-[#1A3A2A] mb-10 text-center"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Reports by Brand
          </h2>
          <div className="space-y-6">
            {reportCategories.map(({ brand, reports }) => (
              <div key={brand} className="rounded-2xl border border-[#E8E4DC] overflow-hidden">
                <div className="px-6 py-4 bg-[#1A3A2A] flex items-center justify-between">
                  <h3 className="text-white font-bold" style={{ fontFamily: "var(--font-playfair)" }}>
                    {brand}
                  </h3>
                  <span className="text-[#C9A84C] text-xs tracking-wider uppercase">
                    {reports.length} Documents
                  </span>
                </div>
                <div className="divide-y divide-[#E8E4DC]">
                  {reports.map(({ name, type, date }) => (
                    <div key={name} className="px-6 py-4 flex items-center justify-between gap-4 hover:bg-[#FAF8F3] transition-colors">
                      <div>
                        <p className="font-medium text-[#1A3A2A] text-sm">{name}</p>
                        <div className="flex items-center gap-3 mt-1">
                          <span className="text-xs text-[#C9A84C] font-medium">{type}</span>
                          <span className="text-xs text-[#6A6A6A]">{date}</span>
                        </div>
                      </div>
                      <button className="flex items-center gap-1.5 text-xs font-medium text-[#1A3A2A] hover:text-[#C9A84C] transition-colors flex-shrink-0">
                        <Download size={14} />
                        <span className="hidden sm:block">Request PDF</span>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <p className="text-center text-[#6A6A6A] text-sm mt-8">
            All lab reports are available upon request. Contact{" "}
            <a href="mailto:quality@desihub.in" className="text-[#C9A84C] hover:underline">
              quality@desihub.in
            </a>
            {" "}with your product and batch enquiry.
          </p>
        </div>
      </section>
    </div>
  );
}
