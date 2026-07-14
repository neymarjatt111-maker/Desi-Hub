import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";

const mediaCoverage = [
  {
    outlet: "Economic Times",
    category: "Business",
    headline: "Desi Hub emerges as a formidable multi-brand wellness company in India's booming nutraceutical market",
    date: "2024",
  },
  {
    outlet: "Business Standard",
    category: "Health & Wellness",
    headline: "How Desi Hub is bridging the gap between ancient Ayurveda and modern performance nutrition",
    date: "2024",
  },
  {
    outlet: "Hindustan Times",
    category: "Lifestyle",
    headline: "DaRiv9's zero-plastic laundry sheets signal a new era for sustainable home care in India",
    date: "2023",
  },
  {
    outlet: "Mint",
    category: "FMCG",
    headline: "Desi Hub's DaMaulik Organic brand taps into India's appetite for premium certified organic foods",
    date: "2023",
  },
];

export default function MediaSection() {
  return (
    <section className="section-padding bg-[#FAF8F3]">
      <div className="container-luxury">
        <div className="flex items-end justify-between mb-14 flex-wrap gap-6">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="divider-gold" />
              <span className="text-[#C9A84C] text-xs tracking-[0.3em] uppercase font-medium">
                Press & Media
              </span>
            </div>
            <h2
              className="text-4xl md:text-5xl font-bold text-[#1A3A2A]"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              In the News
            </h2>
          </div>
          <Link
            href="/media"
            className="group inline-flex items-center gap-2 text-[#1A3A2A] font-semibold hover:text-[#C9A84C] transition-colors"
          >
            All Media Coverage
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {mediaCoverage.map(({ outlet, category, headline, date }) => (
            <div
              key={headline}
              className="group relative p-7 rounded-2xl bg-white border border-[#E8E4DC] cursor-pointer hover:-translate-y-1 hover:border-[#C9A84C] hover:shadow-[0_20px_56px_-12px_rgba(26,58,42,0.16)] transition-[transform,box-shadow,border-color] duration-400"
            >
              {/* Gold left accent bar grows in on hover */}
              <div className="absolute left-0 top-5 bottom-5 w-[3px] rounded-full bg-gradient-to-b from-transparent via-[#C9A84C] to-transparent origin-center scale-y-0 group-hover:scale-y-100 transition-transform duration-500" />

              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="px-3 py-1 rounded-full bg-[#1A3A2A] text-[#C9A84C] text-xs font-semibold transition-transform duration-300 group-hover:scale-105">
                    {outlet}
                  </div>
                  <span className="text-[#6A6A6A] text-xs">{category}</span>
                </div>
                <span className="text-[#6A6A6A] text-xs">{date}</span>
              </div>

              <p
                className="text-[#1A3A2A] font-semibold leading-snug group-hover:text-[#C9A84C] group-hover:translate-x-1 transition-[color,transform] duration-300"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                {headline}
              </p>

              <div className="mt-4 flex items-center gap-1 text-[#6A6A6A] text-sm group-hover:text-[#C9A84C] group-hover:translate-x-2 transition-[color,transform] duration-300">
                <span>Read story</span>
                <ExternalLink size={14} className="transition-transform duration-300 group-hover:rotate-6 group-hover:-translate-y-0.5" />
              </div>
            </div>
          ))}
        </div>

        {/* Awards strip */}
        <div className="mt-12 p-8 rounded-2xl bg-[#1A3A2A] flex flex-col md:flex-row items-center gap-8">
          <div className="text-center md:text-left">
            <p className="text-[#C9A84C] text-xs tracking-[0.2em] uppercase mb-2">Recognition</p>
            <h3
              className="text-2xl font-bold text-white"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Industry Awards & Recognition
            </h3>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              "Best Wellness Brand 2024",
              "Sustainability Excellence Award",
              "Innovation in Nutraceuticals",
              "Top Organic Brand India",
            ].map((award) => (
              <div
                key={award}
                className="px-4 py-2 rounded-full border border-[#C9A84C]/40 text-white/80 text-sm text-center hover:border-[#C9A84C] hover:text-white transition-colors duration-300"
              >
                {award}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
