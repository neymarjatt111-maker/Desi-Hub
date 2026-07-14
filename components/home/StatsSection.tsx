"use client";

import { useEffect, useRef, useState } from "react";

const stats = [
  { value: 9, suffix: "+", label: "Premium Brands" },
  { value: 100, suffix: "+", label: "Products Across Categories" },
  { value: 50000, suffix: "+", label: "Happy Customers" },
  { value: 15, suffix: "+", label: "Years of Expertise" },
  { value: 20, suffix: "+", label: "States Pan-India" },
  { value: 100, suffix: "%", label: "Lab-Tested Quality" },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 1800;
          const steps = 60;
          const step = value / steps;
          let current = 0;
          const timer = setInterval(() => {
            current += step;
            if (current >= value) {
              setCount(value);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function StatsSection() {
  return (
    <section className="py-20 bg-[#1A3A2A] relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-[#C9A84C]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-white/3 rounded-full blur-3xl" />
      </div>

      <div className="container-luxury relative z-10">
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="divider-gold" />
            <span className="text-[#C9A84C] text-xs tracking-[0.3em] uppercase font-medium">
              Our Scale
            </span>
            <span className="divider-gold" />
          </div>
          <h2
            className="text-3xl md:text-4xl font-bold text-white"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Numbers That Tell Our Story
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {stats.map(({ value, suffix, label }) => (
            <div key={label} className="text-center group">
              <div
                className="text-4xl md:text-5xl font-bold text-gradient-gold mb-2"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                <Counter value={value} suffix={suffix} />
              </div>
              <p className="text-white/60 text-sm leading-tight">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
