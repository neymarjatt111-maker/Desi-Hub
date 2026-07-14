import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Leaf, FlaskConical, Globe, Heart, Lightbulb, Recycle, Shield, Star } from "lucide-react";

export const metadata: Metadata = {
  title: "About Desi Hub — Our Story, Mission & Vision",
  description: "Learn about Desi Hub's journey, mission to transform wellness, Ayurvedic roots, scientific innovation, and commitment to sustainability.",
};

const timeline = [
  { year: "Foundation", title: "The Vision Begins", desc: "Desi Hub was founded with a singular mission: to create a multi-brand wellness ecosystem that honours Indian traditions while embracing modern science." },
  { year: "Early Years", title: "First Brands Launched", desc: "DaMaulik Organic and Herbs & Hills became our foundational brands, establishing our credibility in organic foods and Ayurvedic wellness." },
  { year: "Expansion", title: "Broadening the Ecosystem", desc: "The portfolio expanded with Rootin, BE Nutrition, and DaRiv9 — entering digestive wellness, sports nutrition, and eco home care." },
  { year: "Innovation Era", title: "Science Meets Tradition", desc: "Our in-house R&D lab launched Energie9 Pro, Riv9, F-Armour, and Sages & Seas — bringing advanced wellness science to the ecosystem." },
  { year: "Today", title: "Nine Brands. One Promise.", desc: "With 100+ products across 9 brands, serving 50,000+ customers across India, we continue to grow — guided by our commitment to purity and efficacy." },
];

const values = [
  { icon: Leaf, title: "Purity", desc: "We never compromise on ingredient quality. Every formulation starts with the purest possible raw materials." },
  { icon: FlaskConical, title: "Innovation", desc: "Science-backed product development that respects traditional knowledge while embracing modern research." },
  { icon: Heart, title: "Care", desc: "Every product is designed with deep care for the person who will use it and the planet they inhabit." },
  { icon: Shield, title: "Trust", desc: "Transparent labelling, honest marketing, and third-party testing build the trust our customers deserve." },
  { icon: Lightbulb, title: "Education", desc: "We believe informed consumers make better wellness decisions. Education is built into everything we do." },
  { icon: Globe, title: "Responsibility", desc: "Environmental responsibility is not a strategy — it is a core value embedded in our operations." },
];

const sustainability = [
  { title: "Recyclable Packaging", desc: "Transitioning 100% of our packaging to recyclable or compostable materials by 2026." },
  { title: "Ethical Sourcing", desc: "Direct partnerships with certified organic farms ensuring fair pricing and sustainable agricultural practices." },
  { title: "Zero-Waste Manufacturing", desc: "Production facilities designed for waste minimisation with zero liquid discharge systems." },
  { title: "Carbon Footprint Reduction", desc: "Solar-powered manufacturing units and a fleet transition to electric vehicles for distribution." },
  { title: "Farmer Welfare", desc: "Farm-to-shelf traceability programs that ensure fair wages and safe working conditions at every link of the supply chain." },
  { title: "Community Impact", desc: "Wellness education and product access programs for underserved communities across rural India." },
];

export default function AboutPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-24 bg-[#1A3A2A] overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#C9A84C]/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-white/3 rounded-full blur-3xl" />
        </div>
        <div className="container-luxury relative z-10 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="divider-gold" />
            <span className="text-[#C9A84C] text-xs tracking-[0.3em] uppercase font-medium">Our Story</span>
            <span className="divider-gold" />
          </div>
          <h1
            className="text-5xl md:text-6xl font-bold text-white mb-6"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            About Desi Hub
          </h1>
          <p className="text-white/70 text-xl max-w-3xl mx-auto leading-relaxed">
            We are a premium multi-brand wellness and consumer products ecosystem — built on the
            conviction that ancient wisdom and modern science are not opposites, but partners.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding bg-white" id="story">
        <div className="container-luxury">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="divider-gold" />
                <span className="text-[#C9A84C] text-xs tracking-[0.3em] uppercase font-medium">Our Mission</span>
              </div>
              <h2
                className="text-3xl md:text-4xl font-bold text-[#1A3A2A] mb-6"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Making Breakthroughs. Transforming Lives.
              </h2>
              <p className="text-[#6A6A6A] leading-relaxed mb-4">
                Our mission is to make premium, science-backed wellness products accessible to every
                Indian household — products that are rooted in the richness of our natural heritage
                and validated by modern research.
              </p>
              <p className="text-[#6A6A6A] leading-relaxed">
                We believe wellness is not a luxury. Through our nine brands, we serve diverse
                wellness needs — from the kitchen to the gym, from the medicine cabinet to the
                laundry room — with products that perform and inspire confidence.
              </p>
            </div>
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="divider-gold" />
                <span className="text-[#C9A84C] text-xs tracking-[0.3em] uppercase font-medium">Our Vision</span>
              </div>
              <h2
                className="text-3xl md:text-4xl font-bold text-[#1A3A2A] mb-6"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                India's Most Trusted Wellness Ecosystem
              </h2>
              <p className="text-[#6A6A6A] leading-relaxed mb-4">
                To become India's most trusted multi-category wellness brand portfolio — known for
                uncompromising quality, scientific rigour, transparent practices, and genuine
                customer impact.
              </p>
              <p className="text-[#6A6A6A] leading-relaxed">
                We envision a future where Desi Hub products are a daily companion in millions of
                Indian homes — trusted not just for their efficacy, but for the integrity of every
                ingredient and every claim we make.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-[#FAF8F3]">
        <div className="container-luxury">
          <div className="text-center mb-14">
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="divider-gold" />
              <span className="text-[#C9A84C] text-xs tracking-[0.3em] uppercase font-medium">Core Values</span>
              <span className="divider-gold" />
            </div>
            <h2
              className="text-4xl font-bold text-[#1A3A2A]"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              What We Stand For
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="p-7 rounded-2xl bg-white border border-[#E8E4DC] hover-lift">
                <div className="w-12 h-12 rounded-xl bg-[#1A3A2A] flex items-center justify-center mb-4">
                  <Icon size={22} className="text-[#C9A84C]" />
                </div>
                <h3
                  className="text-xl font-bold text-[#1A3A2A] mb-3"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  {title}
                </h3>
                <p className="text-[#6A6A6A] text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding bg-[#1A3A2A]">
        <div className="container-luxury">
          <div className="text-center mb-14">
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="divider-gold" />
              <span className="text-[#C9A84C] text-xs tracking-[0.3em] uppercase font-medium">Our Journey</span>
              <span className="divider-gold" />
            </div>
            <h2
              className="text-4xl font-bold text-white"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              The Desi Hub Story
            </h2>
          </div>
          <div className="relative">
            <div className="absolute left-1/2 -translate-x-px top-0 bottom-0 w-px bg-[#C9A84C]/30 hidden md:block" />
            <div className="space-y-12">
              {timeline.map(({ year, title, desc }, i) => (
                <div key={year} className={`relative flex flex-col md:flex-row gap-8 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}>
                  <div className="md:w-1/2 flex md:justify-end">
                    <div className={`max-w-md p-6 rounded-2xl bg-white/10 border border-white/10 ${i % 2 === 1 ? "md:text-right" : ""}`}>
                      <span className="text-[#C9A84C] text-sm font-semibold tracking-wider uppercase">{year}</span>
                      <h3
                        className="text-xl font-bold text-white mt-1 mb-3"
                        style={{ fontFamily: "var(--font-playfair)" }}
                      >
                        {title}
                      </h3>
                      <p className="text-white/60 text-sm leading-relaxed">{desc}</p>
                    </div>
                  </div>
                  <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 top-6 w-4 h-4 rounded-full bg-[#C9A84C] border-4 border-[#1A3A2A] z-10" />
                  <div className="md:w-1/2" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Sustainability */}
      <section className="section-padding bg-white" id="sustainability">
        <div className="container-luxury">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="divider-gold" />
                <span className="text-[#C9A84C] text-xs tracking-[0.3em] uppercase font-medium">Sustainability</span>
              </div>
              <h2
                className="text-4xl md:text-5xl font-bold text-[#1A3A2A] leading-tight mb-6"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Wellness for People and Planet
              </h2>
              <p className="text-[#6A6A6A] leading-relaxed mb-4">
                True wellness extends beyond the individual. At Desi Hub, sustainability is not a
                marketing position — it is a founding principle that shapes every decision we make.
              </p>
              <p className="text-[#6A6A6A] leading-relaxed">
                From our certified organic farms to our zero-liquid-discharge manufacturing plants,
                from our biodegradable packaging to our farmer welfare programs, every aspect of our
                operations is designed to leave the planet better than we found it.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {sustainability.map(({ title, desc }) => (
                <div key={title} className="p-5 rounded-xl border border-[#E8E4DC] bg-[#FAF8F3]">
                  <div className="flex items-start gap-3">
                    <Recycle size={18} className="text-[#C9A84C] mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-[#1A3A2A] text-sm mb-1">{title}</h4>
                      <p className="text-[#6A6A6A] text-xs leading-relaxed">{desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Innovation */}
      <section className="section-padding bg-[#FAF8F3]" id="innovation">
        <div className="container-luxury">
          <div className="text-center mb-14">
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="divider-gold" />
              <span className="text-[#C9A84C] text-xs tracking-[0.3em] uppercase font-medium">R&D Innovation</span>
              <span className="divider-gold" />
            </div>
            <h2
              className="text-4xl font-bold text-[#1A3A2A] mb-4"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Where Ancient Wisdom Meets Modern Science
            </h2>
            <p className="text-[#6A6A6A] text-lg max-w-2xl mx-auto">
              Our in-house R&D laboratory is where traditional Ayurvedic knowledge is validated,
              refined, and optimised through modern clinical science.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { stat: "50+", label: "Active Research Projects", desc: "Ongoing clinical validations of Ayurvedic formulations and new wellness innovations." },
              { stat: "20+", label: "Qualified Scientists & Nutritionists", desc: "A multidisciplinary team spanning nutrition, Ayurveda, food science, and biochemistry." },
              { stat: "100%", label: "Evidence-Based Claims", desc: "Every health claim on our products is backed by peer-reviewed research or clinical data." },
            ].map(({ stat, label, desc }) => (
              <div key={label} className="p-8 rounded-2xl bg-white border border-[#E8E4DC] text-center">
                <div
                  className="text-5xl font-bold text-[#C9A84C] mb-3"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  {stat}
                </div>
                <h3 className="font-bold text-[#1A3A2A] mb-3">{label}</h3>
                <p className="text-[#6A6A6A] text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#1A3A2A]">
        <div className="container-luxury text-center">
          <h2
            className="text-4xl font-bold text-white mb-6"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Explore Our Brand Portfolio
          </h2>
          <p className="text-white/70 text-lg mb-8 max-w-xl mx-auto">
            Nine distinct brands, each built for a specific wellness need. Discover the Desi Hub ecosystem.
          </p>
          <Link
            href="/brands"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#C9A84C] text-white font-medium rounded-full hover:bg-[#A8893C] transition-colors group"
          >
            View All Brands
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>
    </div>
  );
}
