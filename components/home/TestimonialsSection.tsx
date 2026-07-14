"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

const testimonials = [
  {
    name: "Priya S.",
    location: "Mumbai",
    brand: "Rootin",
    product: "Triphala Gold with Aloe Vera",
    rating: 5,
    text: "I've been using Rootin's Triphala Gold for three months and the difference in my digestion and energy levels is remarkable. Finally a product that lives up to its Ayurvedic claims with science to back it up.",
  },
  {
    name: "Rahul M.",
    location: "Delhi",
    brand: "BE Nutrition",
    product: "Nutritional Shake Mix",
    rating: 5,
    text: "The BE Nutrition shake has become an essential part of my morning routine. Clean ingredients, great taste, and noticeable results in my workout recovery. Nothing like the artificial stuff I was using before.",
  },
  {
    name: "Anita K.",
    location: "Bangalore",
    brand: "DaMaulik Organic",
    product: "Sabzi Masala",
    rating: 5,
    text: "DaMaulik's organic masalas have transformed our cooking. The freshness and aroma are incomparable to anything available in regular markets. My family notices the difference immediately.",
  },
  {
    name: "Vikram T.",
    location: "Pune",
    brand: "Herbs & Hills",
    product: "Pain Relief Oil",
    rating: 5,
    text: "After years of back pain, Herbs & Hills Pain Relief Oil has been a genuine game-changer. The Ayurvedic formulation provides lasting relief without any side effects. Completely natural and highly effective.",
  },
  {
    name: "Meera R.",
    location: "Chennai",
    brand: "Energie9 Pro",
    product: "EAA Formula",
    rating: 5,
    text: "As a competitive runner, recovery is everything. Energie9 Pro's EAA formula has cut my recovery time significantly. Tested clean, works clean. This is now a permanent part of my performance stack.",
  },
  {
    name: "Suresh P.",
    location: "Hyderabad",
    brand: "DaRiv9",
    product: "Laundry Detergent Sheets",
    rating: 5,
    text: "Switching to DaRiv9's laundry sheets was one of the best decisions we made. Cleans brilliantly, no plastic waste, and incredibly convenient for travel. Sustainability that actually works.",
  },
];

export default function TestimonialsSection() {
  const [page, setPage] = useState(0);
  const perPage = 3;
  const pages = Math.ceil(testimonials.length / perPage);
  const visible = testimonials.slice(page * perPage, page * perPage + perPage);

  return (
    <section className="section-padding bg-white">
      <div className="container-luxury">
        {/* Header */}
        <div className="flex items-end justify-between mb-14 flex-wrap gap-6">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="divider-gold" />
              <span className="text-[#C9A84C] text-xs tracking-[0.3em] uppercase font-medium">
                Customer Stories
              </span>
            </div>
            <h2
              className="text-4xl md:text-5xl font-bold text-[#1A3A2A]"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Real People. Real Results.
            </h2>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => setPage(Math.max(0, page - 1))}
              className="btn-pop btn-glow-neutral w-12 h-12 rounded-full border border-[#E8E4DC] flex items-center justify-center hover:border-[#C9A84C] hover:text-[#C9A84C] disabled:opacity-30"
              disabled={page === 0}
              aria-label="Previous"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={() => setPage(Math.min(pages - 1, page + 1))}
              className="btn-pop btn-glow-neutral w-12 h-12 rounded-full border border-[#E8E4DC] flex items-center justify-center hover:border-[#C9A84C] hover:text-[#C9A84C] disabled:opacity-30"
              disabled={page === pages - 1}
              aria-label="Next"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {visible.map(({ name, location, brand, product, rating, text }) => (
            <div
              key={name}
              className="group relative p-7 rounded-2xl border border-[#E8E4DC] bg-[#FAF8F3] flex flex-col cursor-default overflow-hidden"
              style={{
                transition: [
                  "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)",
                  "box-shadow 0.45s cubic-bezier(0.22, 1, 0.36, 1)",
                  "border-color 0.35s ease",
                  "background-color 0.35s ease",
                  "z-index 0s",
                ].join(", "),
                zIndex: 0,
              }}
              onMouseEnter={e => {
                const el = e.currentTarget as HTMLDivElement;
                el.style.transform = "translateY(-14px) scale(1.035)";
                el.style.boxShadow = [
                  "0 32px 80px -16px rgba(201, 168, 76, 0.45)",
                  "0 0 40px -8px rgba(201, 168, 76, 0.2)",
                  "0 0 0 1.5px rgba(201, 168, 76, 0.55)",
                  "inset 0 1px 0 rgba(255,255,255,0.8)",
                ].join(", ");
                el.style.borderColor = "rgba(201, 168, 76, 0.0)";
                el.style.backgroundColor = "#ffffff";
                el.style.zIndex = "10";
              }}
              onMouseLeave={e => {
                const el = e.currentTarget as HTMLDivElement;
                el.style.transform = "";
                el.style.boxShadow = "";
                el.style.borderColor = "";
                el.style.backgroundColor = "";
                el.style.zIndex = "0";
              }}
            >
              {/* Decorative quote mark — fades + scales in on hover */}
              <span
                className="pointer-events-none absolute -top-2 -right-1 text-[120px] leading-none font-serif select-none"
                style={{
                  color: "rgba(201, 168, 76, 0.07)",
                  transition: "opacity 0.45s ease, transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)",
                  fontFamily: "Georgia, serif",
                }}
              >
                &ldquo;
              </span>
              <span
                className="group-hover:opacity-100 group-hover:scale-100 pointer-events-none absolute -top-2 -right-1 text-[120px] leading-none font-serif select-none opacity-0 scale-75"
                style={{
                  color: "rgba(201, 168, 76, 0.13)",
                  transition: "opacity 0.45s ease, transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)",
                  fontFamily: "Georgia, serif",
                }}
              >
                &ldquo;
              </span>

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: rating }).map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    fill="#C9A84C"
                    className="text-[#C9A84C] transition-transform duration-300"
                    style={{ transitionDelay: `${i * 40}ms` }}
                  />
                ))}
              </div>

              {/* Quote */}
              <p className="relative z-10 text-[#3A3A3A] text-sm leading-relaxed mb-6 flex-1 group-hover:text-[#1C1C1C] transition-colors duration-300">
                &ldquo;{text}&rdquo;
              </p>

              {/* Footer */}
              <div className="relative z-10 border-t border-[#E8E4DC] group-hover:border-[#C9A84C]/30 pt-4 flex items-center justify-between transition-colors duration-300">
                <div>
                  <p className="font-semibold text-[#1A3A2A] text-sm">{name}</p>
                  <p className="text-[#6A6A6A] text-xs">{location}</p>
                </div>
                <div className="text-right">
                  <p className="text-[#C9A84C] text-xs font-semibold">{brand}</p>
                  <p className="text-[#6A6A6A] text-xs">{product}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {Array.from({ length: pages }).map((_, i) => (
            <button
              key={i}
              onClick={() => setPage(i)}
              className={`rounded-full transition-all ${
                i === page ? "w-8 h-2 bg-[#C9A84C]" : "w-2 h-2 bg-[#E8E4DC] hover:bg-[#C9A84C]/50"
              }`}
              aria-label={`Page ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
