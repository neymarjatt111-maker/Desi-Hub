import Link from "next/link";
import { MapPin, Phone, Mail, Share2, MessageCircle, Globe, Rss } from "lucide-react";

const brands = [
  { name: "DaMaulik Organic", slug: "damaulik-organic" },
  { name: "Herbs & Hills", slug: "herbs-hills" },
  { name: "DaRiv9", slug: "dariv9" },
  { name: "Sages & Seas", slug: "sages-seas" },
  { name: "Rootin", slug: "rootin" },
  { name: "BE Nutrition", slug: "be-nutrition" },
  { name: "Energie9 Pro", slug: "energie9-pro" },
  { name: "Riv9", slug: "riv9" },
  { name: "F-Armour", slug: "f-armour" },
];

export default function Footer() {
  return (
    <footer className="bg-[#1A3A2A] text-white">
      {/* Top band */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* Brand */}
            <div className="lg:col-span-1">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-[#C9A84C] flex items-center justify-center flex-shrink-0">
                  <span
                    className="text-white font-bold text-sm"
                    style={{ fontFamily: "var(--font-playfair)" }}
                  >
                    DH
                  </span>
                </div>
                <div className="leading-none">
                  <div
                    className="text-xl font-bold text-white"
                    style={{ fontFamily: "var(--font-playfair)" }}
                  >
                    DESI HUB
                  </div>
                  <div className="text-[10px] tracking-[0.2em] text-[#C9A84C] uppercase">
                    Wellness Ecosystem
                  </div>
                </div>
              </div>
              <p className="text-white/60 text-sm leading-relaxed mb-6">
                Making Breakthroughs. Transforming Lives. A premium multi-brand wellness and
                consumer products company inspired by nature, tradition, and science.
              </p>
              <div className="flex gap-4">
                {[MessageCircle, Share2, Globe, Rss].map((Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-[#C9A84C] hover:border-[#C9A84C] transition-colors"
                    aria-label="Social media"
                  >
                    <Icon size={16} />
                  </a>
                ))}
              </div>
            </div>

            {/* Brands */}
            <div>
              <h4 className="text-sm font-semibold tracking-[0.15em] uppercase text-[#C9A84C] mb-6">
                Our Brands
              </h4>
              <ul className="space-y-3">
                {brands.map((b) => (
                  <li key={b.slug}>
                    <Link
                      href={`/brands/${b.slug}`}
                      className="text-sm text-white/60 hover:text-white transition-colors"
                    >
                      {b.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="text-sm font-semibold tracking-[0.15em] uppercase text-[#C9A84C] mb-6">
                Company
              </h4>
              <ul className="space-y-3">
                {[
                  { label: "About Desi Hub", href: "/about" },
                  { label: "Our Story", href: "/about#story" },
                  { label: "Innovation Lab", href: "/about#innovation" },
                  { label: "Sustainability", href: "/about#sustainability" },
                  { label: "Manufacturing", href: "/about#manufacturing" },
                  { label: "Certifications", href: "/about#certifications" },
                  { label: "Media", href: "/media" },
                  { label: "Lab Reports", href: "/lab-reports" },
                ].map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-white/60 hover:text-white transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-sm font-semibold tracking-[0.15em] uppercase text-[#C9A84C] mb-6">
                Contact Us
              </h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3 text-sm text-white/60">
                  <MapPin size={16} className="text-[#C9A84C] mt-0.5 flex-shrink-0" />
                  <span>India — Manufacturing &amp; Corporate Office</span>
                </li>
                <li className="flex items-center gap-3 text-sm text-white/60">
                  <Phone size={16} className="text-[#C9A84C] flex-shrink-0" />
                  <a href="tel:+919888999110" className="hover:text-white transition-colors">
                    +91 98889 99110
                  </a>
                </li>
                <li className="flex items-center gap-3 text-sm text-white/60">
                  <Mail size={16} className="text-[#C9A84C] flex-shrink-0" />
                  <a
                    href="mailto:info@desihub.in"
                    className="hover:text-white transition-colors"
                  >
                    info@desihub.in
                  </a>
                </li>
              </ul>

              {/* Certifications mini */}
              <div className="mt-8">
                <p className="text-xs tracking-[0.15em] uppercase text-[#C9A84C] mb-3">
                  Certified & Trusted
                </p>
                <div className="flex flex-wrap gap-2">
                  {["GMP", "ISO", "Organic", "FSSAI", "Lab Tested"].map((cert) => (
                    <span
                      key={cert}
                      className="px-2 py-1 text-xs border border-white/20 text-white/50 rounded"
                    >
                      {cert}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm">
            © {new Date().getFullYear()} Desi Hub. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Use", "Disclaimer"].map((item) => (
              <a
                key={item}
                href="#"
                className="text-white/40 text-sm hover:text-white/70 transition-colors"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
