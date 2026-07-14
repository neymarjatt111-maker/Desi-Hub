"use client";

export default function ContactForm() {
  return (
    <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-medium text-[#3A3A3A] mb-2">
            Full Name *
          </label>
          <input
            type="text"
            required
            className="w-full px-4 py-3 rounded-xl border border-[#E8E4DC] bg-white text-[#1C1C1C] focus:outline-none focus:border-[#C9A84C] transition-colors"
            placeholder="Your full name"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-[#3A3A3A] mb-2">
            Email Address *
          </label>
          <input
            type="email"
            required
            className="w-full px-4 py-3 rounded-xl border border-[#E8E4DC] bg-white text-[#1C1C1C] focus:outline-none focus:border-[#C9A84C] transition-colors"
            placeholder="your@email.com"
          />
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-medium text-[#3A3A3A] mb-2">
            Phone Number
          </label>
          <input
            type="tel"
            className="w-full px-4 py-3 rounded-xl border border-[#E8E4DC] bg-white text-[#1C1C1C] focus:outline-none focus:border-[#C9A84C] transition-colors"
            placeholder="+91 98889 99110"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-[#3A3A3A] mb-2">
            Enquiry Type *
          </label>
          <select
            required
            className="w-full px-4 py-3 rounded-xl border border-[#E8E4DC] bg-white text-[#3A3A3A] focus:outline-none focus:border-[#C9A84C] transition-colors"
          >
            <option value="">Select an option</option>
            <option>Customer Support</option>
            <option>Trade &amp; Retail Partnership</option>
            <option>Media &amp; Press</option>
            <option>Product Quality</option>
            <option>Career Enquiry</option>
            <option>Other</option>
          </select>
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-[#3A3A3A] mb-2">
          Brand / Product (optional)
        </label>
        <input
          type="text"
          className="w-full px-4 py-3 rounded-xl border border-[#E8E4DC] bg-white text-[#1C1C1C] focus:outline-none focus:border-[#C9A84C] transition-colors"
          placeholder="e.g. Rootin Triphala Gold"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-[#3A3A3A] mb-2">
          Message *
        </label>
        <textarea
          required
          rows={5}
          className="w-full px-4 py-3 rounded-xl border border-[#E8E4DC] bg-white text-[#1C1C1C] focus:outline-none focus:border-[#C9A84C] transition-colors resize-none"
          placeholder="Please describe your enquiry in detail..."
        />
      </div>
      <button
        type="submit"
        className="btn-pop btn-glow-forest w-full py-4 bg-[#1A3A2A] text-white font-medium rounded-xl hover:bg-[#2D5A3D]"
      >
        Send Message
      </button>
    </form>
  );
}
