"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown, Leaf, Shield, Zap, Award } from "lucide-react";

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
const entry = (delay: number, visible: boolean): CSSProperties => ({
  opacity: visible ? 1 : 0,
  transform: visible ? "none" : "translateY(24px)",
  transition: `opacity 0.75s ${EASE} ${delay}ms, transform 0.75s ${EASE} ${delay}ms`,
});

const heroSlides = [
  {
    tagline: "Making Breakthroughs.",
    title: "Transforming Lives.",
    subtitle:
      "A premium multi-brand wellness ecosystem spanning Organic Foods, Ayurveda, Nutraceuticals, and Sustainable Living.",
    cta: "Explore Our Brands",
    ctaHref: "/brands",
    accent: "#C9A84C",
    bg: "from-[#0D2318] via-[#1A3A2A] to-[#0D2318]",
  },
  {
    tagline: "Nature, Nutrition",
    title: "and Innovation Together.",
    subtitle:
      "Nine powerful brands. One unified vision. Science-backed formulations rooted in the wisdom of ancient traditions.",
    cta: "Our Innovation Story",
    ctaHref: "/about#innovation",
    accent: "#C17F3C",
    bg: "from-[#1A200D] via-[#2A3A1A] to-[#1A200D]",
  },
  {
    tagline: "Wellness Inspired",
    title: "by Tradition.",
    subtitle:
      "From Ayurvedic remedies to certified organic foods — every product carries the promise of purity and efficacy.",
    cta: "View Lab Reports",
    ctaHref: "/lab-reports",
    accent: "#8FAF8A",
    bg: "from-[#1A2A3A] via-[#1A3A2A] to-[#1A2A3A]",
  },
];

const pillars = [
  { icon: Leaf, label: "100% Natural" },
  { icon: Shield, label: "GMP Certified" },
  { icon: Zap, label: "Science-Backed" },
  { icon: Award, label: "Lab Tested" },
];

export default function HeroSection() {
  const [current, setCurrent] = useState(0);
  const [fading, setFading] = useState(false);
  const [entered, setEntered] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    const t = setTimeout(() => setEntered(true), 80);
    return () => clearTimeout(t);
  }, []);

  const goTo = (idx: number) => {
    setFading(true);
    setTimeout(() => {
      setCurrent(idx);
      setFading(false);
    }, 400);
  };

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      goTo((current + 1) % heroSlides.length);
    }, 5500);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [current]);

  const slide = heroSlides[current];

  return (
    <section className={`relative min-h-screen flex flex-col bg-gradient-to-br ${slide.bg} transition-all duration-1000`}>
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-96 h-96 bg-[#C9A84C]/5 rounded-full blur-3xl animate-float" />
        <div
          className="absolute bottom-32 left-20 w-80 h-80 bg-[#4A7A5A]/10 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "2s" }}
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/3 rounded-full blur-3xl" />
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "linear-gradient(rgba(201,168,76,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.3) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 flex-1 flex items-center">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-28 pb-16 w-full">
          <div className="max-w-3xl">
            {/* Eyebrow */}
            <div className="flex items-center gap-3 mb-6" style={entry(150, entered)}>
              <div className="h-px w-12 bg-[#C9A84C]" />
              <span className="text-[#C9A84C] text-xs tracking-[0.3em] uppercase font-medium">
                Desi Hub — Wellness Ecosystem
              </span>
            </div>

            {/* Headline */}
            <div
              style={{
                opacity: fading ? 0 : 1,
                transform: fading ? "translateY(16px)" : "translateY(0)",
                transition: fading
                  ? "opacity 0.28s ease, transform 0.28s ease"
                  : `opacity 0.65s ${EASE} 300ms, transform 0.65s ${EASE} 300ms`,
                ...(!entered ? { opacity: 0, transform: "translateY(24px)" } : {}),
              }}
            >
              <p className="text-[#C9A84C] text-2xl md:text-3xl lg:text-4xl mb-2 font-light"
                style={{ fontFamily: "var(--font-playfair)" }}>
                {slide.tagline}
              </p>
              <h1
                className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                {slide.title}
              </h1>
              <p className="text-white/70 text-lg md:text-xl leading-relaxed mb-10 max-w-2xl">
                {slide.subtitle}
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4" style={entry(550, entered)}>
              <Link
                href={slide.ctaHref}
                className="btn-pop btn-glow-gold group inline-flex items-center gap-2 px-8 py-4 bg-[#C9A84C] text-white font-medium rounded-full hover:bg-[#A8893C] hover:gap-3"
              >
                {slide.cta}
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/about"
                className="btn-pop btn-glow-white inline-flex items-center gap-2 px-8 py-4 border border-white/30 text-white font-medium rounded-full hover:bg-white/10"
              >
                Learn More
              </Link>
            </div>
          </div>

          {/* Pillars row */}
          <div className="mt-20 flex flex-wrap gap-6 md:gap-8">
            {pillars.map(({ icon: Icon, label }, i) => (
              <div
                key={label}
                className="flex items-center gap-2 text-white/60"
                style={entry(700 + i * 80, entered)}
              >
                <div className="w-8 h-8 rounded-full border border-[#C9A84C]/40 flex items-center justify-center">
                  <Icon size={14} className="text-[#C9A84C]" />
                </div>
                <span className="text-sm">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Slide indicators */}
      <div className="relative z-10 pb-8 flex justify-center gap-2">
        {heroSlides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={`transition-all duration-300 rounded-full ${
              i === current ? "w-8 h-2 bg-[#C9A84C]" : "w-2 h-2 bg-white/30 hover:bg-white/50"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 right-8 z-10 flex flex-col items-center gap-2 text-white/40">
        <span className="text-xs tracking-[0.2em] uppercase" style={{ writingMode: "vertical-rl" }}>
          Scroll
        </span>
        <ChevronDown size={16} className="animate-bounce" />
      </div>
    </section>
  );
}
