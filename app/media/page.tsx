import type { Metadata } from "next";
import { ExternalLink, Award, TrendingUp, Newspaper } from "lucide-react";

export const metadata: Metadata = {
  title: "Media & Press — Desi Hub in the News",
  description: "Read about Desi Hub's media coverage, press releases, industry recognition, and awards across wellness, FMCG, and sustainable products.",
};

const pressFeatures = [
  { outlet: "Economic Times", date: "March 2024", category: "Business & FMCG", headline: "Desi Hub emerges as a formidable multi-brand wellness company in India's booming nutraceutical market", excerpt: "With 9 distinct brands across categories from organic spices to sports nutrition, Desi Hub is positioning itself as a comprehensive wellness ecosystem..." },
  { outlet: "Business Standard", date: "February 2024", category: "Health & Wellness", headline: "How Desi Hub is bridging the gap between ancient Ayurveda and modern performance nutrition", excerpt: "The company's dual approach — traditional botanical wisdom combined with rigorous clinical science — is resonating with India's increasingly health-conscious consumer base..." },
  { outlet: "Hindustan Times", date: "January 2024", category: "Lifestyle", headline: "DaRiv9's zero-plastic laundry sheets signal a new era for sustainable home care in India", excerpt: "Desi Hub's eco-home brand DaRiv9 has introduced a format that could reshape how Indian households think about their cleaning product carbon footprint..." },
  { outlet: "Mint", date: "December 2023", category: "FMCG", headline: "Desi Hub's DaMaulik Organic brand taps into India's appetite for premium certified organic foods", excerpt: "In a market where organic certifications are increasingly scrutinised, DaMaulik Organic's transparent sourcing and third-party verification is earning consumer trust..." },
  { outlet: "Pharmabiz", date: "November 2023", category: "Pharma & Nutraceuticals", headline: "Desi Hub's Energie9 Pro challenges imported sports nutrition brands with domestically manufactured EAA formula", excerpt: "The company's precision amino acid formulation, manufactured in GMP-certified Indian facilities, is drawing comparisons to international performance nutrition leaders..." },
  { outlet: "Outlook India", date: "October 2023", category: "Health", headline: "Rootin's Triphala Gold: How a 5000-year-old formula is finding new relevance in modern gut health", excerpt: "The ancient Ayurvedic formulation, reformulated by Rootin with aloe vera and modern extraction techniques, is attracting a new generation of wellness-conscious consumers..." },
  { outlet: "The Hindu BusinessLine", date: "September 2023", category: "Business", headline: "Desi Hub's manufacturing expansion reflects confidence in India's wellness market trajectory", excerpt: "The company's investment in GMP-certified manufacturing capacity signals a long-term commitment to the domestic wellness category..." },
  { outlet: "Indian Express", date: "August 2023", category: "Wellness", headline: "F-Armour's immunity defence formula: The science behind premium immune support", excerpt: "With ingredients like Beta-1,3/1,6-Glucan at clinical doses, F-Armour is demonstrating that Indian brands can match and exceed international standards..." },
];

const awards = [
  { year: "2024", award: "Best Multi-Brand Wellness Company", body: "India Health & Wellness Awards" },
  { year: "2024", award: "Sustainability Excellence Award", body: "FMCG India Sustainability Summit" },
  { year: "2023", award: "Innovation in Nutraceuticals", body: "Indian Nutraceuticals Association" },
  { year: "2023", award: "Top Organic Brand India", body: "Organic Food Association of India" },
  { year: "2023", award: "Eco-Friendly Brand of the Year", body: "Green Business Awards India" },
  { year: "2022", award: "Rising Brand in Sports Nutrition", body: "Sports Nutrition Council India" },
];

export default function MediaPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-24 bg-[#1A3A2A] overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#C9A84C]/5 rounded-full blur-3xl" />
        </div>
        <div className="container-luxury relative z-10 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="divider-gold" />
            <span className="text-[#C9A84C] text-xs tracking-[0.3em] uppercase font-medium">Press & Media</span>
            <span className="divider-gold" />
          </div>
          <h1
            className="text-5xl md:text-6xl font-bold text-white mb-6"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Desi Hub in the Media
          </h1>
          <p className="text-white/70 text-xl max-w-2xl mx-auto">
            Press coverage, industry recognition, and media features that follow our journey of
            building India's most trusted wellness ecosystem.
          </p>
        </div>
      </section>

      {/* Press features */}
      <section className="section-padding bg-[#FAF8F3]">
        <div className="container-luxury">
          <div className="flex items-center gap-3 mb-10">
            <Newspaper size={20} className="text-[#C9A84C]" />
            <h2
              className="text-3xl font-bold text-[#1A3A2A]"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Press Coverage
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {pressFeatures.map(({ outlet, date, category, headline, excerpt }) => (
              <article
                key={headline}
                className="group p-7 rounded-2xl bg-white border border-[#E8E4DC] hover:border-[#C9A84C] hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-[#1A3A2A] text-[#C9A84C] text-xs font-semibold">
                      {outlet}
                    </span>
                    <span className="text-[#6A6A6A] text-xs">{category}</span>
                  </div>
                  <span className="text-[#6A6A6A] text-xs">{date}</span>
                </div>
                <h3
                  className="text-[#1A3A2A] font-bold leading-snug mb-3 group-hover:text-[#C9A84C] transition-colors"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  {headline}
                </h3>
                <p className="text-[#6A6A6A] text-sm leading-relaxed mb-4">{excerpt}</p>
                <div className="flex items-center gap-1 text-[#C9A84C] text-sm font-medium">
                  <span>Read Full Article</span>
                  <ExternalLink size={14} />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Awards */}
      <section className="section-padding bg-[#1A3A2A]">
        <div className="container-luxury">
          <div className="flex items-center gap-3 mb-10">
            <Award size={20} className="text-[#C9A84C]" />
            <h2
              className="text-3xl font-bold text-white"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Awards & Recognition
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {awards.map(({ year, award, body }) => (
              <div key={award} className="p-6 rounded-xl border border-white/10 bg-white/5">
                <span className="text-[#C9A84C] text-sm font-bold">{year}</span>
                <h3 className="text-white font-bold mt-2 mb-1">{award}</h3>
                <p className="text-white/50 text-sm">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Press kit CTA */}
      <section className="py-20 bg-white">
        <div className="container-luxury text-center">
          <TrendingUp size={32} className="text-[#C9A84C] mx-auto mb-6" />
          <h2
            className="text-3xl font-bold text-[#1A3A2A] mb-4"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Media Enquiries & Press Kit
          </h2>
          <p className="text-[#6A6A6A] text-lg mb-8 max-w-xl mx-auto">
            Journalists, bloggers, and media professionals — please reach out to us for product
            samples, interviews, high-resolution assets, and background briefings.
          </p>
          <a
            href="mailto:media@desihub.in"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#1A3A2A] text-white font-medium rounded-full hover:bg-[#2D5A3D] transition-colors"
          >
            Contact Media Team
          </a>
        </div>
      </section>
    </div>
  );
}
