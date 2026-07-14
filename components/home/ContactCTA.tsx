import Link from "next/link";
import { ArrowRight, Mail, Phone } from "lucide-react";

export default function ContactCTA() {
  return (
    <section className="py-24 bg-[#FAF8F3]">
      <div className="container-luxury">
        <div className="relative rounded-3xl bg-[#1A3A2A] overflow-hidden px-8 py-16 md:px-16 text-center">
          {/* Background decoration */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <div className="absolute -top-24 -right-24 w-[300px] h-[300px] rounded-full border border-[#C9A84C]/15" />
            <div className="absolute -bottom-24 -left-24 w-[250px] h-[250px] rounded-full border border-[#C9A84C]/15" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#C9A84C]/5 rounded-full blur-3xl" />
          </div>

          <div className="relative z-10 max-w-2xl mx-auto">
            <p className="text-[#C9A84C] text-xs tracking-[0.3em] uppercase mb-4">
              Get In Touch
            </p>
            <h2
              className="text-4xl md:text-5xl font-bold text-white mb-6"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Ready to Experience the Desi Hub Difference?
            </h2>
            <p className="text-white/70 text-lg mb-10">
              Whether you are a customer, retailer, or partner — we would love to hear from you.
              Let us transform your wellness journey together.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/contact"
                className="btn-pop btn-glow-gold group inline-flex items-center gap-2 px-8 py-4 bg-[#C9A84C] text-white font-medium rounded-full hover:bg-[#A8893C]"
              >
                Contact Us
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href="mailto:info@desihub.in"
                className="btn-pop btn-glow-white inline-flex items-center gap-2 px-8 py-4 border border-white/30 text-white font-medium rounded-full hover:bg-white/10"
              >
                <Mail size={18} />
                info@desihub.in
              </a>
            </div>

            <div className="mt-12 flex flex-wrap items-center justify-center gap-8 text-white/50 text-sm">
              <div className="flex items-center gap-2">
                <Phone size={14} />
                <span>Trade & Retail Enquiries</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={14} />
                <span>Media & Press Queries</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={14} />
                <span>Partnership Opportunities</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
