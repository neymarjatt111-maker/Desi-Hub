"use client";

import Link from "next/link";
import { ArrowRight, Heart, Leaf, FlaskConical, Globe } from "lucide-react";
import Reveal from "@/components/Reveal";

const values = [
  {
    icon: Leaf,
    title: "Nature First",
    desc: "Every formulation starts with nature's finest ingredients, ethically sourced and rigorously tested for purity.",
  },
  {
    icon: FlaskConical,
    title: "Science-Backed",
    desc: "Our R&D teams combine traditional wisdom with modern clinical research to create truly effective products.",
  },
  {
    icon: Heart,
    title: "Customer-Centric",
    desc: "Wellness outcomes for our customers are our only metric. Every decision traces back to this north star.",
  },
  {
    icon: Globe,
    title: "Sustainable Impact",
    desc: "From biodegradable packaging to responsible sourcing, sustainability is embedded in every choice we make.",
  },
];

export default function AboutSection() {
  return (
    <section className="section-padding bg-white">
      <div className="container-luxury">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left: Text */}
          <Reveal direction="left">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="divider-gold" />
                <span className="text-[#C9A84C] text-xs tracking-[0.3em] uppercase font-medium">
                  About Desi Hub
                </span>
              </div>
              <h2
                className="text-4xl md:text-5xl font-bold text-[#1A3A2A] leading-tight mb-6"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Building Better Lives Through Better Products
              </h2>
              <p className="text-[#6A6A6A] text-lg leading-relaxed mb-6">
                Desi Hub is a multi-brand wellness and consumer products ecosystem built on a
                singular belief — that every person deserves access to products that are pure,
                effective, and rooted in the wisdom of nature.
              </p>
              <p className="text-[#6A6A6A] leading-relaxed mb-8">
                Spanning nine distinct brands across organic foods, Ayurveda, nutraceuticals,
                sports nutrition, eco-home care, and preventive healthcare, we are committed to
                delivering products that transform the quality of everyday life.
              </p>
              <Link
                href="/about"
                className="group inline-flex items-center gap-2 text-[#1A3A2A] font-semibold hover:text-[#C9A84C] transition-colors"
              >
                Discover Our Story
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>

          {/* Right: Values grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {values.map(({ icon: Icon, title, desc }, i) => (
              <Reveal key={title} delay={i * 90} direction="right">
                <div className="p-6 rounded-2xl bg-[#FAF8F3] border border-[#E8E4DC] hover-lift h-full">
                  <div className="w-12 h-12 rounded-xl bg-[#1A3A2A] flex items-center justify-center mb-4">
                    <Icon size={22} className="text-[#C9A84C]" />
                  </div>
                  <h3
                    className="text-lg font-bold text-[#1A3A2A] mb-2"
                    style={{ fontFamily: "var(--font-playfair)" }}
                  >
                    {title}
                  </h3>
                  <p className="text-[#6A6A6A] text-sm leading-relaxed">{desc}</p>
                </div>
              </Reveal>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
