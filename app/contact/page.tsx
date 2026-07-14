import type { Metadata } from "next";
import { Mail, MapPin, Phone, Clock, MessageSquare, Truck, Users } from "lucide-react";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Desi Hub — Get In Touch",
  description: "Contact Desi Hub for product enquiries, trade partnerships, media requests, or customer support. We're here to help.",
};

const contactTypes = [
  {
    icon: MessageSquare,
    title: "Customer Support",
    desc: "Product questions, usage guidance, or feedback on your experience.",
    email: "support@desihub.in",
    responseTime: "Within 24 hours",
  },
  {
    icon: Truck,
    title: "Trade & Retail",
    desc: "Wholesale enquiries, retail partnerships, and distribution opportunities.",
    email: "trade@desihub.in",
    responseTime: "Within 48 hours",
  },
  {
    icon: Users,
    title: "Media & Press",
    desc: "Interviews, press releases, product samples, and brand partnerships.",
    email: "media@desihub.in",
    responseTime: "Within 24 hours",
  },
  {
    icon: Mail,
    title: "Quality & Lab Reports",
    desc: "Batch-specific Certificates of Analysis and product safety documentation.",
    email: "quality@desihub.in",
    responseTime: "Within 2 business days",
  },
];

const faqs = [
  {
    q: "Where can I buy Desi Hub products?",
    a: "Desi Hub products are available through our brand-specific online channels, major e-commerce platforms, and select retail and pharmacy outlets across India.",
  },
  {
    q: "How do I know my product is genuine?",
    a: "All genuine Desi Hub products carry a QR code for batch verification. Scan it to verify authenticity, view the Certificate of Analysis, and check manufacturing and expiry dates.",
  },
  {
    q: "Do you ship internationally?",
    a: "Currently, Desi Hub products are available primarily within India. We are actively working on international distribution — join our mailing list for updates.",
  },
  {
    q: "Can I become a Desi Hub distributor?",
    a: "Yes — we are actively seeking distribution partners across India. Please email trade@desihub.in with your business details, territory, and current distribution network.",
  },
  {
    q: "What is your return policy?",
    a: "We accept returns within 15 days of purchase for unopened, undamaged products. For product quality concerns, we offer a full satisfaction guarantee — contact customer support.",
  },
  {
    q: "Are your products tested for allergens?",
    a: "Yes — all products carry allergen information on the label. Full allergen batch reports are available upon request from quality@desihub.in.",
  },
];

export default function ContactPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-24 bg-[#1A3A2A] overflow-hidden">
        <div className="container-luxury relative z-10 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="divider-gold" />
            <span className="text-[#C9A84C] text-xs tracking-[0.3em] uppercase font-medium">Let&apos;s Connect</span>
            <span className="divider-gold" />
          </div>
          <h1
            className="text-5xl md:text-6xl font-bold text-white mb-6"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Get In Touch
          </h1>
          <p className="text-white/70 text-xl max-w-2xl mx-auto">
            Whether you are a customer, partner, or journalist — we would love to hear from you.
            We are committed to responding promptly and helpfully.
          </p>
        </div>
      </section>

      {/* Contact types */}
      <section className="section-padding bg-[#FAF8F3]">
        <div className="container-luxury">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {contactTypes.map(({ icon: Icon, title, desc, email, responseTime }) => (
              <div key={title} className="p-6 rounded-2xl bg-white border border-[#E8E4DC] hover-lift">
                <div className="w-12 h-12 rounded-xl bg-[#1A3A2A] flex items-center justify-center mb-4">
                  <Icon size={22} className="text-[#C9A84C]" />
                </div>
                <h3 className="font-bold text-[#1A3A2A] mb-2" style={{ fontFamily: "var(--font-playfair)" }}>
                  {title}
                </h3>
                <p className="text-[#6A6A6A] text-sm leading-relaxed mb-4">{desc}</p>
                <a
                  href={`mailto:${email}`}
                  className="text-[#C9A84C] text-sm font-medium hover:underline block mb-1"
                >
                  {email}
                </a>
                <div className="flex items-center gap-1 text-[#6A6A6A] text-xs">
                  <Clock size={12} />
                  <span>{responseTime}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Contact form + info */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Form */}
            <div className="lg:col-span-2">
              <h2
                className="text-3xl font-bold text-[#1A3A2A] mb-8"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Send Us a Message
              </h2>
              <ContactForm />
            </div>

            {/* Info */}
            <div>
              <h3
                className="text-2xl font-bold text-[#1A3A2A] mb-6"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Contact Information
              </h3>
              <div className="space-y-5 mb-10">
                <div className="flex items-start gap-3">
                  <MapPin size={18} className="text-[#C9A84C] mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-[#1A3A2A] text-sm">Corporate Office</p>
                    <p className="text-[#6A6A6A] text-sm">India</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone size={18} className="text-[#C9A84C] flex-shrink-0" />
                  <div>
                    <p className="font-medium text-[#1A3A2A] text-sm">Customer Helpline</p>
                    <a href="tel:+919888999110" className="text-[#6A6A6A] text-sm hover:text-[#C9A84C] transition-colors">
                      +91 98889 99110
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Mail size={18} className="text-[#C9A84C] flex-shrink-0" />
                  <div>
                    <p className="font-medium text-[#1A3A2A] text-sm">General Enquiries</p>
                    <a href="mailto:info@desihub.in" className="text-[#6A6A6A] text-sm hover:text-[#C9A84C] transition-colors">
                      info@desihub.in
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Clock size={18} className="text-[#C9A84C] flex-shrink-0" />
                  <div>
                    <p className="font-medium text-[#1A3A2A] text-sm">Business Hours</p>
                    <p className="text-[#6A6A6A] text-sm">Mon–Sat: 9:00 AM – 6:00 PM IST</p>
                  </div>
                </div>
              </div>

              {/* FAQs */}
              <div>
                <h4
                  className="text-xl font-bold text-[#1A3A2A] mb-4"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  Quick Answers
                </h4>
                <div className="space-y-4">
                  {faqs.map(({ q, a }) => (
                    <details key={q} className="group">
                      <summary className="flex items-center justify-between cursor-pointer py-3 border-b border-[#E8E4DC] text-sm font-medium text-[#1A3A2A] hover:text-[#C9A84C] transition-colors list-none">
                        {q}
                        <span className="text-[#C9A84C] flex-shrink-0 ml-2 group-open:rotate-180 transition-transform">▾</span>
                      </summary>
                      <p className="text-[#6A6A6A] text-sm leading-relaxed pt-3 pb-1">{a}</p>
                    </details>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
