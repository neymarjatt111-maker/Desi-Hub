import Link from "next/link";
import { ArrowRight, CheckCircle, Star } from "lucide-react";

export interface Product {
  name: string;
  subtitle: string;
  desc: string;
  ingredients: string[];
  benefits: string[];
  usage: string;
  nutrition?: { label: string; value: string }[];
  certifications: string[];
  faqs: { q: string; a: string }[];
}

export interface BrandPageData {
  name: string;
  slug: string;
  tagline: string;
  heroDesc: string;
  about: string;
  gradient: string;
  accentColor: string;
  philosophy: string;
  keyIngredients: { name: string; desc: string }[];
  products: Product[];
  certifications: string[];
  testimonials?: { name: string; text: string; rating: number }[];
}

export default function BrandPageTemplate({ data }: { data: BrandPageData }) {
  return (
    <div className="pt-20">
      {/* Brand Hero */}
      <section className={`relative py-24 bg-gradient-to-br ${data.gradient} overflow-hidden`}>
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-black/10 rounded-full blur-3xl" />
        </div>
        <div className="container-luxury relative z-10">
          <Link
            href="/brands"
            className="inline-flex items-center gap-2 text-white/60 text-sm mb-8 hover:text-white transition-colors"
          >
            ← All Brands
          </Link>
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-px w-12" style={{ background: data.accentColor }} />
              <span className="text-xs tracking-[0.3em] uppercase font-medium" style={{ color: data.accentColor }}>
                {data.tagline}
              </span>
            </div>
            <h1
              className="text-5xl md:text-6xl font-bold text-white mb-6"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              {data.name}
            </h1>
            <p className="text-white/75 text-xl leading-relaxed mb-8">{data.heroDesc}</p>
            <div className="flex flex-wrap gap-3">
              {data.certifications.map((cert) => (
                <span key={cert} className="px-4 py-2 rounded-full border border-white/30 text-white/80 text-sm">
                  {cert}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* About the brand */}
      <section className="section-padding bg-white">
        <div className="container-luxury">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="h-px w-12 block" style={{ background: data.accentColor }} />
                <span className="text-xs tracking-[0.3em] uppercase font-medium" style={{ color: data.accentColor }}>
                  The Brand
                </span>
              </div>
              <h2
                className="text-4xl font-bold text-[#1A3A2A] mb-6"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                About {data.name}
              </h2>
              <p className="text-[#6A6A6A] leading-relaxed mb-6">{data.about}</p>
              <p className="text-[#6A6A6A] leading-relaxed">{data.philosophy}</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2 text-xs tracking-[0.2em] uppercase font-medium mb-2" style={{ color: data.accentColor }}>
                Key Ingredients
              </div>
              {data.keyIngredients.map(({ name, desc }) => (
                <div key={name} className="p-4 rounded-xl bg-[#FAF8F3] border border-[#E8E4DC]">
                  <h4 className="font-bold text-[#1A3A2A] text-sm mb-1">{name}</h4>
                  <p className="text-[#6A6A6A] text-xs leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="section-padding bg-[#FAF8F3]" id="products">
        <div className="container-luxury">
          <div className="text-center mb-14">
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="h-px w-12 block" style={{ background: data.accentColor }} />
              <span className="text-xs tracking-[0.3em] uppercase font-medium" style={{ color: data.accentColor }}>
                Product Range
              </span>
              <span className="h-px w-12 block" style={{ background: data.accentColor }} />
            </div>
            <h2
              className="text-4xl font-bold text-[#1A3A2A]"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Our Products
            </h2>
          </div>

          <div className="space-y-8">
            {data.products.map((product, i) => (
              <div key={product.name} className="rounded-2xl bg-white border border-[#E8E4DC] overflow-hidden">
                <div className="grid grid-cols-1 lg:grid-cols-3">
                  {/* Product visual placeholder */}
                  <div
                    className="min-h-[240px] flex items-center justify-center"
                    style={{ background: `linear-gradient(135deg, ${data.accentColor}20, ${data.accentColor}10)` }}
                  >
                    <div className="text-center p-8">
                      <div
                        className="w-24 h-24 rounded-2xl mx-auto mb-4 flex items-center justify-center text-4xl"
                        style={{ background: `${data.accentColor}30` }}
                      >
                        🌿
                      </div>
                      <p
                        className="text-xl font-bold text-[#1A3A2A]"
                        style={{ fontFamily: "var(--font-playfair)" }}
                      >
                        {product.name}
                      </p>
                      <p className="text-[#6A6A6A] text-sm mt-1">{product.subtitle}</p>
                    </div>
                  </div>

                  {/* Product content */}
                  <div className="lg:col-span-2 p-8">
                    <p className="text-[#6A6A6A] leading-relaxed mb-6">{product.desc}</p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                      {/* Ingredients */}
                      <div>
                        <h4 className="text-xs tracking-[0.2em] uppercase font-semibold mb-3" style={{ color: data.accentColor }}>
                          Key Ingredients
                        </h4>
                        <ul className="space-y-1">
                          {product.ingredients.map((ing) => (
                            <li key={ing} className="flex items-start gap-2 text-sm text-[#3A3A3A]">
                              <CheckCircle size={14} className="mt-0.5 flex-shrink-0" style={{ color: data.accentColor }} />
                              {ing}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Benefits */}
                      <div>
                        <h4 className="text-xs tracking-[0.2em] uppercase font-semibold mb-3" style={{ color: data.accentColor }}>
                          Key Benefits
                        </h4>
                        <ul className="space-y-1">
                          {product.benefits.map((b) => (
                            <li key={b} className="flex items-start gap-2 text-sm text-[#3A3A3A]">
                              <Star size={12} className="mt-1 flex-shrink-0" style={{ color: data.accentColor }} fill={data.accentColor} />
                              {b}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Usage */}
                    <div className="p-4 rounded-xl bg-[#FAF8F3] border border-[#E8E4DC] mb-4">
                      <h4 className="text-xs tracking-[0.2em] uppercase font-semibold mb-2" style={{ color: data.accentColor }}>
                        Suggested Usage
                      </h4>
                      <p className="text-[#6A6A6A] text-sm leading-relaxed">{product.usage}</p>
                    </div>

                    {/* Nutritional info */}
                    {product.nutrition && product.nutrition.length > 0 && (
                      <div className="mb-4">
                        <h4 className="text-xs tracking-[0.2em] uppercase font-semibold mb-3" style={{ color: data.accentColor }}>
                          Nutritional Information (per serving)
                        </h4>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                          {product.nutrition.map(({ label, value }) => (
                            <div key={label} className="p-2 rounded bg-[#FAF8F3] border border-[#E8E4DC] text-center">
                              <p className="text-xs text-[#6A6A6A]">{label}</p>
                              <p className="text-sm font-bold text-[#1A3A2A]">{value}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Certifications */}
                    <div className="flex flex-wrap gap-2">
                      {product.certifications.map((c) => (
                        <span key={c} className="text-xs px-3 py-1 rounded-full border" style={{ borderColor: `${data.accentColor}60`, color: data.accentColor }}>
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* FAQs */}
                <div className="border-t border-[#E8E4DC] p-8 bg-[#FAF8F3]">
                  <h4
                    className="text-lg font-bold text-[#1A3A2A] mb-4"
                    style={{ fontFamily: "var(--font-playfair)" }}
                  >
                    Frequently Asked Questions
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {product.faqs.map(({ q, a }) => (
                      <div key={q} className="p-4 rounded-xl bg-white border border-[#E8E4DC]">
                        <p className="font-semibold text-[#1A3A2A] text-sm mb-2">{q}</p>
                        <p className="text-[#6A6A6A] text-sm leading-relaxed">{a}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#1A3A2A]">
        <div className="container-luxury text-center">
          <h2
            className="text-4xl font-bold text-white mb-4"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Explore More Desi Hub Brands
          </h2>
          <p className="text-white/70 mb-8 max-w-xl mx-auto">
            {data.name} is one of nine purpose-built brands in the Desi Hub ecosystem.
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
