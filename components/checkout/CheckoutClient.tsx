"use client";

import { useState, Fragment, useEffect } from "react";
import { useCart } from "@/lib/store/cart-context";
import Link from "next/link";
import {
  Check, Lock, Shield, Truck, Phone, RotateCcw,
  CreditCard, Smartphone, Building2, Wallet, Leaf, Package,
  Plus, Minus, Tag, X, ChevronDown, ChevronUp,
  AlertCircle, CheckCircle2, Star, ArrowRight,
} from "lucide-react";

// ─── Data ────────────────────────────────────────────────────────────────────

const INITIAL_CART = [
  { id: 1, name: "Triphala Gold with Aloe Vera", brand: "Rootin", variant: "60 Capsules", price: 899, qty: 1, emoji: "🌿" },
  { id: 2, name: "Ayurvedic Pain Relief Oil", brand: "Herbs & Hills", variant: "100 ml", price: 649, qty: 2, emoji: "🌱" },
  { id: 3, name: "Organic Sabzi Masala", brand: "DaMaulik Organic", variant: "250 g", price: 299, qty: 1, emoji: "🌾" },
];

const STEPS = ["Cart", "Shipping", "Payment", "Confirmation"];

const STATES = [
  "Andhra Pradesh", "Assam", "Bihar", "Chhattisgarh", "Delhi", "Goa",
  "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka",
  "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya",
  "Odisha", "Punjab", "Rajasthan", "Tamil Nadu", "Telangana",
  "Uttar Pradesh", "Uttarakhand", "West Bengal",
];

const BANKS = [
  "State Bank of India", "HDFC Bank", "ICICI Bank", "Axis Bank",
  "Kotak Mahindra Bank", "Yes Bank", "Punjab National Bank", "Bank of Baroda",
];

const WALLETS = ["Paytm", "PhonePe", "Google Pay", "Amazon Pay"];

const DELIVERY_RANGE = (() => {
  const fmt = (d: Date) => d.toLocaleDateString("en-IN", { month: "short", day: "numeric" });
  const d1 = new Date(); d1.setDate(d1.getDate() + 5);
  const d2 = new Date(); d2.setDate(d2.getDate() + 7);
  return `${fmt(d1)} – ${fmt(d2)}`;
})();

// ─── Types ───────────────────────────────────────────────────────────────────

type Step = 0 | 1 | 2 | 3;
type PayMethod = "card" | "upi" | "netbanking" | "wallet";

// ─── Helpers ─────────────────────────────────────────────────────────────────

const fmtCardNum = (v: string) =>
  v.replace(/\D/g, "").slice(0, 16).replace(/(\d{4})(?=\d)/g, "$1 ");

const fmtExpiry = (v: string) => {
  const d = v.replace(/\D/g, "").slice(0, 4);
  return d.length >= 3 ? `${d.slice(0, 2)}/${d.slice(2)}` : d;
};

const cardType = (n: string) => {
  const d = n.replace(/\s/g, "");
  if (d.startsWith("4")) return "Visa";
  if (/^5[1-5]/.test(d)) return "Mastercard";
  if (d.startsWith("6")) return "RuPay";
  if (d.startsWith("3")) return "Amex";
  return null;
};

// ─── Component ───────────────────────────────────────────────────────────────

export default function CheckoutClient() {
  const { items: contextItems, clearCart, hydrated } = useCart();

  // — Core state —
  const [step, setStep] = useState<Step>(0);
  const [cart, setCart] = useState(INITIAL_CART);

  // Sync cart from localStorage once hydrated
  useEffect(() => {
    if (hydrated && contextItems.length > 0) {
      setCart(
        contextItems.map((item) => ({
          id: Number(item.productId),
          name: item.name,
          brand: item.brand,
          variant: item.variant || "—",
          price: item.price,
          qty: item.qty,
          emoji: item.emoji,
        }))
      );
    }
  }, [hydrated]); // eslint-disable-line react-hooks/exhaustive-deps
  const [payMethod, setPayMethod] = useState<PayMethod>("card");
  const [loading, setLoading] = useState(false);
  const [summaryOpen, setSummaryOpen] = useState(false);
  const [orderNumber] = useState(() => `DH${Date.now().toString().slice(-8)}`);

  // — Discount —
  const [discountCode, setDiscountCode] = useState("");
  const [discountApplied, setDiscountApplied] = useState(false);
  const [discountError, setDiscountError] = useState("");

  // — Shipping form —
  const [form, setForm] = useState({
    name: "", email: "", phone: "", address: "",
    city: "", state: "", postal: "", country: "India",
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  // — Card —
  const [card, setCard] = useState({ number: "", expiry: "", cvv: "", name: "" });
  const [cardErrors, setCardErrors] = useState<Record<string, string>>({});
  const [useSavedCard, setUseSavedCard] = useState<string | null>(null);

  // — UPI / netbanking / wallet —
  const [upiId, setUpiId] = useState("");
  const [upiError, setUpiError] = useState("");
  const [selectedBank, setSelectedBank] = useState("");
  const [selectedWallet, setSelectedWallet] = useState("");
  const [paymentError, setPaymentError] = useState("");

  // — Pricing —
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const shipping = subtotal >= 999 ? 0 : 99;
  const tax = Math.round(subtotal * 0.05);
  const discount = discountApplied ? Math.round(subtotal * 0.1) : 0;
  const total = subtotal + shipping + tax - discount;

  // ─── Handlers ──────────────────────────────────────────────────────────────

  const updateQty = (id: number, delta: number) =>
    setCart(prev => prev.map(i => i.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i));

  const removeItem = (id: number) => setCart(prev => prev.filter(i => i.id !== id));

  const setField = (key: string, val: string) => {
    setForm(prev => ({ ...prev, [key]: val }));
    setFormErrors(prev => ({ ...prev, [key]: "" }));
  };

  const applyDiscount = () => {
    if (discountCode.trim().toUpperCase() === "WELLNESS10") {
      setDiscountApplied(true); setDiscountError("");
    } else {
      setDiscountApplied(false); setDiscountError("Invalid code. Try WELLNESS10");
    }
  };

  const validateShipping = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Full name is required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Valid email address required";
    if (!/^[6-9]\d{9}$/.test(form.phone)) e.phone = "Valid 10-digit mobile number required";
    if (!form.address.trim()) e.address = "Street address is required";
    if (!form.city.trim()) e.city = "City is required";
    if (!form.state) e.state = "Please select your state";
    if (!/^\d{6}$/.test(form.postal)) e.postal = "Valid 6-digit PIN code required";
    return e;
  };

  const validateCard = () => {
    if (useSavedCard) return {};
    const e: Record<string, string> = {};
    if (card.number.replace(/\s/g, "").length < 16) e.number = "Enter a valid 16-digit card number";
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(card.expiry)) e.expiry = "Enter valid expiry (MM / YY)";
    if (card.cvv.length < 3) e.cvv = "Enter 3 or 4 digit CVV";
    if (!card.name.trim()) e.name = "Cardholder name is required";
    return e;
  };

  const handleNext = () => {
    setPaymentError("");
    if (step === 0) {
      if (cart.length > 0) setStep(1);
    } else if (step === 1) {
      const e = validateShipping();
      setFormErrors(e);
      if (!Object.keys(e).length) setStep(2);
    } else if (step === 2) {
      if (payMethod === "card") {
        const ce = validateCard();
        setCardErrors(ce);
        if (Object.keys(ce).length) return;
      } else if (payMethod === "upi") {
        if (!/^[\w.\-]+@[\w]+$/.test(upiId)) { setUpiError("Enter a valid UPI ID (e.g. name@okicici)"); return; }
        else setUpiError("");
      } else if (payMethod === "netbanking" && !selectedBank) {
        setPaymentError("Please select a bank to continue"); return;
      } else if (payMethod === "wallet" && !selectedWallet) {
        setPaymentError("Please select a wallet to continue"); return;
      }
      setLoading(true);
      setTimeout(() => {
        const itemsList = cart
          .map(i => `• ${i.name} (${i.variant}) × ${i.qty} — ₹${(i.price * i.qty).toLocaleString("en-IN")}`)
          .join("\n");
        const lines = [
          `🛒 *New Order — Desi Hub*`,
          `Order ID: ${orderNumber}`,
          ``,
          `👤 *Customer Details*`,
          `Name: ${form.name}`,
          `Phone: +91 ${form.phone}`,
          `Email: ${form.email}`,
          ``,
          `📦 *Items Ordered*`,
          itemsList,
          ``,
          `💰 *Order Summary*`,
          `Subtotal: ₹${subtotal.toLocaleString("en-IN")}`,
          `Shipping: ${shipping === 0 ? "FREE" : `₹${shipping}`}`,
          `GST (5%): ₹${tax.toLocaleString("en-IN")}`,
          ...(discountApplied ? [`Discount (WELLNESS10): −₹${discount.toLocaleString("en-IN")}`] : []),
          `*Total: ₹${total.toLocaleString("en-IN")}*`,
          ``,
          `📍 *Delivery Address*`,
          `${form.address}, ${form.city}, ${form.state} − ${form.postal}`,
        ];
        const waUrl = `https://wa.me/919888999110?text=${encodeURIComponent(lines.join("\n"))}`;
        window.open(waUrl, "_blank");
        setLoading(false);
        setStep(3);
        clearCart();
      }, 1500);
    }
  };

  // ─── Style helpers ─────────────────────────────────────────────────────────

  const input = (err?: string) =>
    `w-full px-4 py-3 rounded-xl border text-sm text-[#1C1C1C] bg-white outline-none transition-all duration-200 focus:ring-2 ${
      err ? "border-red-300 focus:ring-red-100 focus:border-red-400" : "border-[#E8E4DC] focus:ring-[#C9A84C]/20 focus:border-[#C9A84C]"
    }`;

  const select = (err?: string) =>
    `w-full px-4 py-3 rounded-xl border text-sm text-[#1C1C1C] bg-white appearance-none outline-none transition-all duration-200 focus:ring-2 ${
      err ? "border-red-300 focus:ring-red-100 focus:border-red-400" : "border-[#E8E4DC] focus:ring-[#C9A84C]/20 focus:border-[#C9A84C]"
    }`;

  const label = "block text-[11px] font-semibold text-[#5A5A5A] mb-1.5 tracking-widest uppercase";
  const errorMsg = "text-red-500 text-xs mt-1.5 flex items-center gap-1";
  const sectionBadge = (n: string) => (
    <span className="w-5 h-5 rounded-full bg-[#C9A84C] text-white flex items-center justify-center text-[10px] font-bold flex-shrink-0">{n}</span>
  );

  // ─── Order Summary ─────────────────────────────────────────────────────────

  const renderOrderSummary = () => (
    <div className="bg-white rounded-2xl border border-[#E8E4DC] overflow-hidden shadow-sm">
      <div className="px-6 py-4 bg-[#FAF8F3] border-b border-[#E8E4DC] flex items-center justify-between">
        <h3 className="font-bold text-[#1A3A2A] text-sm" style={{ fontFamily: "var(--font-playfair)" }}>
          Order Summary
        </h3>
        <span className="text-[11px] text-[#6A6A6A] bg-white border border-[#E8E4DC] px-2.5 py-0.5 rounded-full">
          {cart.reduce((s, i) => s + i.qty, 0)} items
        </span>
      </div>

      {/* Items */}
      <div className="divide-y divide-[#F5F2ED]">
        {cart.map(item => (
          <div key={item.id} className="flex items-start gap-3 px-6 py-4">
            <div className="w-12 h-12 rounded-xl bg-[#FAF8F3] border border-[#E8E4DC] flex items-center justify-center text-2xl flex-shrink-0">
              {item.emoji}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[13px] font-semibold text-[#1A3A2A] leading-snug">{item.name}</p>
              <p className="text-[11px] text-[#C9A84C] font-medium mt-0.5">{item.brand}</p>
              <p className="text-[11px] text-[#8A8A8A] mt-0.5">{item.variant} · Qty {item.qty}</p>
            </div>
            <p className="text-sm font-bold text-[#1A3A2A] flex-shrink-0">
              ₹{(item.price * item.qty).toLocaleString("en-IN")}
            </p>
          </div>
        ))}
      </div>

      {/* Pricing breakdown */}
      <div className="px-6 py-4 space-y-2.5 border-t border-[#E8E4DC]">
        {[
          { label: "Subtotal", value: `₹${subtotal.toLocaleString("en-IN")}` },
          { label: "Shipping", value: shipping === 0 ? "FREE" : `₹${shipping}`, green: shipping === 0 },
          { label: "GST (5%)", value: `₹${tax.toLocaleString("en-IN")}` },
        ].map(({ label: l, value, green }) => (
          <div key={l} className="flex justify-between text-sm text-[#6A6A6A]">
            <span>{l}</span>
            <span className={green ? "text-[#2D7A4F] font-semibold" : ""}>{value}</span>
          </div>
        ))}
        {discountApplied && (
          <div className="flex justify-between text-sm font-medium text-[#2D7A4F]">
            <span>Discount (WELLNESS10)</span>
            <span>−₹{discount.toLocaleString("en-IN")}</span>
          </div>
        )}
        <div className="pt-3 border-t border-[#E8E4DC] flex justify-between items-end">
          <span className="font-bold text-[#1A3A2A]">Total</span>
          <div className="text-right">
            <p className="text-xl font-bold text-[#1A3A2A]">₹{total.toLocaleString("en-IN")}</p>
            <p className="text-[11px] text-[#8A8A8A]">Incl. all taxes</p>
          </div>
        </div>
      </div>

      {/* Delivery estimate */}
      <div className="mx-5 mb-4 px-4 py-3 bg-[#F2F8F4] rounded-xl flex items-center gap-3">
        <Truck size={15} className="text-[#2D7A4F] flex-shrink-0" />
        <div>
          <p className="text-[12px] font-semibold text-[#1A3A2A]">Estimated Delivery</p>
          <p className="text-[11px] text-[#6A6A6A]">{DELIVERY_RANGE}</p>
        </div>
      </div>

      {/* Trust badges */}
      <div className="px-5 pb-5 grid grid-cols-2 gap-2">
        {[
          { icon: Lock, label: "256-bit SSL\nSecured" },
          { icon: RotateCcw, label: "30-Day\nMoney Back" },
          { icon: Shield, label: "100%\nAuthentic" },
          { icon: Package, label: "Tamper-Proof\nPackaging" },
        ].map(({ icon: Icon, label: l }) => (
          <div key={l} className="flex items-center gap-2 p-2.5 rounded-xl bg-[#FAF8F3] border border-[#F0EDE6]">
            <div className="w-7 h-7 rounded-lg bg-[#E8F0E8] flex items-center justify-center flex-shrink-0">
              <Icon size={13} className="text-[#1A3A2A]" />
            </div>
            <span className="text-[10px] text-[#3A3A3A] leading-tight whitespace-pre-line font-medium">{l}</span>
          </div>
        ))}
      </div>

      {/* Support */}
      <div className="border-t border-[#F0EDE6] px-6 py-3.5 flex items-center justify-between">
        <p className="text-[11px] text-[#8A8A8A]">Need help?</p>
        <a href="tel:+919888999110" className="text-[11px] font-semibold text-[#C9A84C] hover:underline flex items-center gap-1">
          <Phone size={11} />
          +91 98889 99110
        </a>
      </div>
    </div>
  );

  // ─── Step 0: Cart ──────────────────────────────────────────────────────────

  const renderCartStep = () => (
    <div className="bg-white rounded-2xl border border-[#E8E4DC] overflow-hidden shadow-sm">
      <div className="px-6 py-5 border-b border-[#E8E4DC]">
        <h2 className="text-xl font-bold text-[#1A3A2A]" style={{ fontFamily: "var(--font-playfair)" }}>
          Your Cart
        </h2>
        <p className="text-sm text-[#8A8A8A] mt-0.5">Review items before checkout</p>
      </div>

      {cart.length === 0 ? (
        <div className="py-16 text-center">
          <div className="text-5xl mb-3">🛒</div>
          <p className="text-[#8A8A8A] text-sm mb-4">Your cart is empty</p>
          <Link href="/brands" className="text-sm font-semibold text-[#C9A84C] hover:underline">Browse Products →</Link>
        </div>
      ) : (
        <>
          <div className="divide-y divide-[#F5F2ED]">
            {cart.map(item => (
              <div key={item.id} className="px-6 py-5 flex items-start gap-4">
                <div className="w-16 h-16 rounded-xl bg-[#FAF8F3] border border-[#E8E4DC] flex items-center justify-center text-3xl flex-shrink-0">
                  {item.emoji}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-semibold text-[#1A3A2A] text-sm leading-snug">{item.name}</p>
                      <p className="text-xs text-[#C9A84C] font-medium mt-0.5">{item.brand}</p>
                      <p className="text-xs text-[#8A8A8A] mt-0.5">{item.variant}</p>
                    </div>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="p-1 text-[#C0BAB2] hover:text-red-400 transition-colors rounded-lg hover:bg-red-50"
                      aria-label={`Remove ${item.name}`}
                    >
                      <X size={14} />
                    </button>
                  </div>
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center rounded-full border border-[#E8E4DC] bg-[#FAF8F3] overflow-hidden">
                      <button
                        onClick={() => updateQty(item.id, -1)}
                        className="w-8 h-8 flex items-center justify-center text-[#1A3A2A] hover:bg-[#E8E4DC] transition-colors"
                        aria-label="Decrease quantity"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="w-8 text-center text-sm font-bold text-[#1A3A2A]">{item.qty}</span>
                      <button
                        onClick={() => updateQty(item.id, 1)}
                        className="w-8 h-8 flex items-center justify-center text-[#1A3A2A] hover:bg-[#E8E4DC] transition-colors"
                        aria-label="Increase quantity"
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                    <p className="font-bold text-[#1A3A2A]">₹{(item.price * item.qty).toLocaleString("en-IN")}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Discount */}
          <div className="px-6 py-4 border-t border-[#E8E4DC] bg-[#FAF8F3]">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Tag size={13} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8A8A8A]" />
                <input
                  type="text"
                  value={discountCode}
                  onChange={e => { setDiscountCode(e.target.value.toUpperCase()); setDiscountError(""); }}
                  placeholder="Promo code"
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-[#E8E4DC] bg-white text-sm outline-none focus:border-[#C9A84C] focus:ring-2 focus:ring-[#C9A84C]/15 transition-all"
                  aria-label="Promo code"
                />
              </div>
              <button
                onClick={applyDiscount}
                className="px-5 py-2.5 rounded-xl bg-[#1A3A2A] text-white text-sm font-semibold hover:bg-[#2D5A3D] transition-colors"
              >
                Apply
              </button>
            </div>
            {discountApplied && (
              <p className="text-[#2D7A4F] text-xs mt-2 flex items-center gap-1 font-medium">
                <Check size={11} /> 10% discount applied — you save ₹{discount.toLocaleString("en-IN")}
              </p>
            )}
            {discountError && (
              <p className="text-red-500 text-xs mt-2 flex items-center gap-1">
                <AlertCircle size={11} /> {discountError}
              </p>
            )}
          </div>

          {/* Free shipping nudge */}
          {subtotal < 999 && (
            <div className="mx-6 mb-5 px-4 py-3 bg-[#FDF9F0] rounded-xl border border-[#C9A84C]/20 flex items-center gap-2.5">
              <Truck size={13} className="text-[#C9A84C] flex-shrink-0" />
              <p className="text-xs text-[#5A4A1A]">
                Add <span className="font-semibold">₹{(999 - subtotal).toLocaleString("en-IN")}</span> more for free shipping
              </p>
            </div>
          )}
        </>
      )}
    </div>
  );

  // ─── Step 1: Shipping ──────────────────────────────────────────────────────

  const renderShippingStep = () => (
    <div className="bg-white rounded-2xl border border-[#E8E4DC] overflow-hidden shadow-sm">
      <div className="px-6 py-5 border-b border-[#E8E4DC]">
        <h2 className="text-xl font-bold text-[#1A3A2A]" style={{ fontFamily: "var(--font-playfair)" }}>
          Shipping Information
        </h2>
        <p className="text-sm text-[#8A8A8A] mt-0.5">Enter your delivery details</p>
      </div>

      <div className="px-6 py-6 space-y-7">
        {/* Contact */}
        <div>
          <p className="text-xs font-bold text-[#5A5A5A] uppercase tracking-widest mb-4 flex items-center gap-2">
            {sectionBadge("1")} Contact Details
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className={label} htmlFor="name">Full Name *</label>
              <input id="name" type="text" value={form.name} onChange={e => setField("name", e.target.value)}
                placeholder="As per your government ID" autoComplete="name" className={input(formErrors.name)} />
              {formErrors.name && <p className={errorMsg}><AlertCircle size={11} />{formErrors.name}</p>}
            </div>
            <div>
              <label className={label} htmlFor="email">Email Address *</label>
              <input id="email" type="email" value={form.email} onChange={e => setField("email", e.target.value)}
                placeholder="your@email.com" autoComplete="email" className={input(formErrors.email)} />
              {formErrors.email && <p className={errorMsg}><AlertCircle size={11} />{formErrors.email}</p>}
            </div>
            <div>
              <label className={label} htmlFor="phone">Phone Number *</label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm text-[#8A8A8A] select-none">+91</span>
                <input id="phone" type="tel" value={form.phone}
                  onChange={e => setField("phone", e.target.value.replace(/\D/g, "").slice(0, 10))}
                  placeholder="98889 99110" autoComplete="tel" className={`${input(formErrors.phone)} pl-12`} />
              </div>
              {formErrors.phone && <p className={errorMsg}><AlertCircle size={11} />{formErrors.phone}</p>}
            </div>
          </div>
        </div>

        {/* Address */}
        <div>
          <p className="text-xs font-bold text-[#5A5A5A] uppercase tracking-widest mb-4 flex items-center gap-2">
            {sectionBadge("2")} Delivery Address
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className={label} htmlFor="address">Street Address *</label>
              <input id="address" type="text" value={form.address} onChange={e => setField("address", e.target.value)}
                placeholder="House/Flat no., Building, Street, Landmark"
                autoComplete="street-address" className={input(formErrors.address)} />
              {formErrors.address && <p className={errorMsg}><AlertCircle size={11} />{formErrors.address}</p>}
            </div>
            <div>
              <label className={label} htmlFor="city">City *</label>
              <input id="city" type="text" value={form.city} onChange={e => setField("city", e.target.value)}
                placeholder="Mumbai" autoComplete="address-level2" className={input(formErrors.city)} />
              {formErrors.city && <p className={errorMsg}><AlertCircle size={11} />{formErrors.city}</p>}
            </div>
            <div>
              <label className={label} htmlFor="state">State *</label>
              <div className="relative">
                <select id="state" value={form.state} onChange={e => setField("state", e.target.value)}
                  className={select(formErrors.state)} aria-label="State">
                  <option value="">Select state</option>
                  {STATES.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
                <ChevronDown size={13} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#8A8A8A] pointer-events-none" />
              </div>
              {formErrors.state && <p className={errorMsg}><AlertCircle size={11} />{formErrors.state}</p>}
            </div>
            <div>
              <label className={label} htmlFor="postal">PIN Code *</label>
              <input id="postal" type="text" value={form.postal}
                onChange={e => setField("postal", e.target.value.replace(/\D/g, "").slice(0, 6))}
                placeholder="400 001" autoComplete="postal-code" maxLength={6} className={input(formErrors.postal)} />
              {formErrors.postal && <p className={errorMsg}><AlertCircle size={11} />{formErrors.postal}</p>}
            </div>
            <div>
              <label className={label} htmlFor="country">Country</label>
              <div className="relative">
                <select id="country" value={form.country} onChange={e => setField("country", e.target.value)}
                  className={select()} aria-label="Country">
                  <option value="India">India 🇮🇳</option>
                </select>
                <ChevronDown size={13} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#8A8A8A] pointer-events-none" />
              </div>
            </div>
          </div>
        </div>

        {/* Shipping method */}
        <div>
          <p className="text-xs font-bold text-[#5A5A5A] uppercase tracking-widest mb-3 flex items-center gap-2">
            {sectionBadge("3")} Shipping Method
          </p>
          <label className="flex items-center justify-between p-4 rounded-xl border-2 border-[#C9A84C] bg-[#FDF9F0] cursor-pointer">
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 rounded-full border-2 border-[#C9A84C] bg-[#C9A84C] flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-white" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#1A3A2A]">Standard Delivery</p>
                <p className="text-xs text-[#8A8A8A]">Expected by {DELIVERY_RANGE}</p>
              </div>
            </div>
            <span className={`text-sm font-bold ${shipping === 0 ? "text-[#2D7A4F]" : "text-[#1A3A2A]"}`}>
              {shipping === 0 ? "FREE" : `₹${shipping}`}
            </span>
          </label>
          {subtotal < 999 && (
            <p className="text-[11px] text-[#8A8A8A] mt-2 flex items-center gap-1.5">
              <Leaf size={11} className="text-[#C9A84C]" />
              Spend ₹{(999 - subtotal).toLocaleString("en-IN")} more to unlock free delivery
            </p>
          )}
        </div>
      </div>
    </div>
  );

  // ─── Step 2: Payment ───────────────────────────────────────────────────────

  const renderPaymentStep = () => {
    const ct = cardType(card.number);
    return (
      <div className="bg-white rounded-2xl border border-[#E8E4DC] overflow-hidden shadow-sm">
        <div className="px-6 py-5 border-b border-[#E8E4DC]">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold text-[#1A3A2A]" style={{ fontFamily: "var(--font-playfair)" }}>
                Payment
              </h2>
              <p className="text-sm text-[#8A8A8A] mt-0.5">All transactions are encrypted and secure</p>
            </div>
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#2D7A4F] bg-[#EAF5EE] px-3 py-1.5 rounded-full flex-shrink-0">
              <Lock size={10} /> SSL Secured
            </div>
          </div>
        </div>

        <div className="px-6 py-6 space-y-6">
          {/* Saved payment methods */}
          <div className="p-4 rounded-xl bg-[#FAF8F3] border border-[#F0EDE6]">
            <p className="text-[11px] font-bold text-[#5A5A5A] uppercase tracking-widest mb-3">Saved Methods</p>
            {[
              { id: "4242", type: "Visa", label: "•••• •••• •••• 4242", sub: "Expires 08/27" },
              { id: "1234", type: "Mastercard", label: "•••• •••• •••• 1234", sub: "Expires 03/26" },
            ].map(sc => (
              <label key={sc.id} className={`flex items-center gap-3 p-3 rounded-xl mb-1.5 cursor-pointer border transition-all ${
                useSavedCard === sc.id ? "border-[#C9A84C] bg-white shadow-sm" : "border-transparent hover:bg-white"
              }`}>
                <input type="radio" name="savedCard" checked={useSavedCard === sc.id}
                  onChange={() => { setUseSavedCard(sc.id); setPayMethod("card"); }}
                  className="accent-[#C9A84C]" />
                <div className="w-8 h-6 rounded bg-[#E8E4DC] flex items-center justify-center">
                  <CreditCard size={13} className="text-[#5A5A5A]" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-[#1A3A2A]">{sc.type} {sc.label}</p>
                  <p className="text-[11px] text-[#8A8A8A]">{sc.sub}</p>
                </div>
                {useSavedCard === sc.id && <Check size={14} className="text-[#C9A84C]" />}
              </label>
            ))}
            <button
              onClick={() => setUseSavedCard(null)}
              className={`w-full flex items-center gap-2 p-3 rounded-xl border transition-all text-sm ${
                !useSavedCard ? "border-[#C9A84C] bg-white text-[#1A3A2A] font-semibold shadow-sm"
                             : "border-transparent text-[#8A8A8A] hover:bg-white"
              }`}
            >
              <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${!useSavedCard ? "border-[#C9A84C]" : "border-[#C0BAB2]"}`}>
                {!useSavedCard && <div className="w-2 h-2 rounded-full bg-[#C9A84C]" />}
              </div>
              <Plus size={13} className="text-[#C9A84C]" />
              Add new payment method
            </button>
          </div>

          {/* Method tabs + form (only when not using saved card) */}
          {!useSavedCard && (
            <>
              <div className="grid grid-cols-4 gap-2">
                {([
                  { key: "card" as const, icon: CreditCard, label: "Card" },
                  { key: "upi" as const, icon: Smartphone, label: "UPI" },
                  { key: "netbanking" as const, icon: Building2, label: "Net Banking" },
                  { key: "wallet" as const, icon: Wallet, label: "Wallet" },
                ]).map(({ key, icon: Icon, label: l }) => (
                  <button
                    key={key}
                    onClick={() => { setPayMethod(key); setPaymentError(""); setUpiError(""); }}
                    className={`flex flex-col items-center gap-1.5 py-3 px-2 rounded-xl border-2 text-xs font-semibold transition-all ${
                      payMethod === key
                        ? "border-[#C9A84C] bg-[#FDF9F0] text-[#1A3A2A]"
                        : "border-[#E8E4DC] text-[#8A8A8A] hover:border-[#C9A84C]/40 hover:text-[#5A5A5A]"
                    }`}
                  >
                    <Icon size={18} />
                    <span className="text-center leading-tight">{l}</span>
                  </button>
                ))}
              </div>

              {/* ── Card form ── */}
              {payMethod === "card" && (
                <div className="space-y-4">
                  <div>
                    <label className={label} htmlFor="cardNum">Card Number *</label>
                    <div className="relative">
                      <input id="cardNum" type="text" value={card.number} inputMode="numeric"
                        onChange={e => { setCard(p => ({ ...p, number: fmtCardNum(e.target.value) })); setCardErrors(p => ({ ...p, number: "" })); }}
                        placeholder="1234  5678  9012  3456" maxLength={19} className={input(cardErrors.number)} />
                      {ct && (
                        <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[11px] font-bold text-[#1A3A2A] bg-[#EAF5EE] px-2 py-0.5 rounded-md">
                          {ct}
                        </span>
                      )}
                    </div>
                    {cardErrors.number && <p className={errorMsg}><AlertCircle size={11} />{cardErrors.number}</p>}
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className={label} htmlFor="expiry">Expiry Date *</label>
                      <input id="expiry" type="text" value={card.expiry} inputMode="numeric"
                        onChange={e => { setCard(p => ({ ...p, expiry: fmtExpiry(e.target.value) })); setCardErrors(p => ({ ...p, expiry: "" })); }}
                        placeholder="MM / YY" maxLength={5} className={input(cardErrors.expiry)} />
                      {cardErrors.expiry && <p className={errorMsg}><AlertCircle size={11} />{cardErrors.expiry}</p>}
                    </div>
                    <div>
                      <label className={label} htmlFor="cvv">CVV *</label>
                      <input id="cvv" type="password" value={card.cvv} inputMode="numeric"
                        onChange={e => { setCard(p => ({ ...p, cvv: e.target.value.replace(/\D/g, "").slice(0, 4) })); setCardErrors(p => ({ ...p, cvv: "" })); }}
                        placeholder="•••" maxLength={4} className={input(cardErrors.cvv)} aria-label="CVV security code" />
                      {cardErrors.cvv && <p className={errorMsg}><AlertCircle size={11} />{cardErrors.cvv}</p>}
                    </div>
                  </div>
                  <div>
                    <label className={label} htmlFor="cardName">Cardholder Name *</label>
                    <input id="cardName" type="text" value={card.name} autoComplete="cc-name"
                      onChange={e => { setCard(p => ({ ...p, name: e.target.value.toUpperCase() })); setCardErrors(p => ({ ...p, name: "" })); }}
                      placeholder="AS ON YOUR CARD" className={input(cardErrors.name)} />
                    {cardErrors.name && <p className={errorMsg}><AlertCircle size={11} />{cardErrors.name}</p>}
                  </div>
                  <div className="flex items-start gap-2.5 bg-[#F2F8F4] px-4 py-3 rounded-xl">
                    <Shield size={13} className="text-[#2D7A4F] flex-shrink-0 mt-0.5" />
                    <p className="text-[11px] text-[#5A7A6A] leading-relaxed">
                      Your card details are encrypted with 256-bit SSL and are never stored on our servers.
                    </p>
                  </div>
                </div>
              )}

              {/* ── UPI form ── */}
              {payMethod === "upi" && (
                <div className="space-y-4">
                  <div>
                    <label className={label} htmlFor="upi">UPI ID *</label>
                    <input id="upi" type="text" value={upiId}
                      onChange={e => { setUpiId(e.target.value); setUpiError(""); }}
                      placeholder="yourname@okicici" className={input(upiError)} />
                    {upiError && <p className={errorMsg}><AlertCircle size={11} />{upiError}</p>}
                  </div>
                  <div>
                    <p className="text-[11px] text-[#8A8A8A] mb-2">Quick select</p>
                    <div className="grid grid-cols-4 gap-2">
                      {["Paytm", "PhonePe", "GPay", "AmazonPay"].map((w, i) => {
                        const suffixes = ["@paytm", "@ybl", "@okicici", "@amazon"];
                        return (
                          <button key={w} onClick={() => { setUpiId(`yourname${suffixes[i]}`); setUpiError(""); }}
                            className="py-2.5 rounded-xl border border-[#E8E4DC] text-xs font-medium text-[#3A3A3A] hover:border-[#C9A84C] hover:bg-[#FDF9F0] transition-all">
                            {w}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  <p className="text-[11px] text-[#8A8A8A]">
                    You will receive a payment request on your UPI app. Open the app and approve to complete your purchase.
                  </p>
                </div>
              )}

              {/* ── Net Banking ── */}
              {payMethod === "netbanking" && (
                <div className="space-y-3">
                  <div className="relative">
                    <label className={label} htmlFor="bank">Select Bank *</label>
                    <select id="bank" value={selectedBank} onChange={e => { setSelectedBank(e.target.value); setPaymentError(""); }}
                      className={select()} aria-label="Select your bank">
                      <option value="">Choose your bank</option>
                      {BANKS.map(b => <option key={b} value={b}>{b}</option>)}
                    </select>
                    <ChevronDown size={13} className="absolute right-3.5 bottom-3.5 text-[#8A8A8A] pointer-events-none" />
                  </div>
                  <p className="text-[11px] text-[#8A8A8A]">
                    You will be securely redirected to your bank&apos;s portal to authorise the payment.
                  </p>
                </div>
              )}

              {/* ── Wallet ── */}
              {payMethod === "wallet" && (
                <div className="space-y-3">
                  <p className={label}>Select Wallet *</p>
                  <div className="grid grid-cols-2 gap-3">
                    {WALLETS.map(w => (
                      <button key={w} onClick={() => { setSelectedWallet(w); setPaymentError(""); }}
                        className={`py-4 rounded-xl border-2 text-sm font-semibold transition-all ${
                          selectedWallet === w
                            ? "border-[#C9A84C] bg-[#FDF9F0] text-[#1A3A2A]"
                            : "border-[#E8E4DC] text-[#6A6A6A] hover:border-[#C9A84C]/40"
                        }`}>
                        {selectedWallet === w && <Check size={13} className="inline mr-1.5 text-[#C9A84C]" />}
                        {w}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {paymentError && (
                <div className="flex items-center gap-2 p-3 bg-red-50 rounded-xl border border-red-200">
                  <AlertCircle size={14} className="text-red-500 flex-shrink-0" />
                  <p className="text-xs text-red-600">{paymentError}</p>
                </div>
              )}
            </>
          )}

          {/* Accepted cards row */}
          <div className="flex items-center justify-center gap-2 pt-1 flex-wrap">
            {["Visa", "Mastercard", "RuPay", "UPI", "Amex", "Maestro"].map(b => (
              <div key={b} className="px-2.5 py-1 rounded border border-[#E8E4DC] bg-white text-[10px] font-bold text-[#5A5A5A]">{b}</div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  // ─── Step 3: Confirmation ──────────────────────────────────────────────────

  const renderConfirmation = () => (
    <div className="bg-white rounded-2xl border border-[#E8E4DC] overflow-hidden shadow-sm text-center py-14 px-8">
      {/* Animated success ring */}
      <div className="relative mx-auto w-24 h-24 mb-8">
        <div className="absolute inset-0 rounded-full bg-[#EAF5EE] animate-pulse" />
        <div className="absolute inset-2 rounded-full bg-[#D0EDD8]" />
        <div className="absolute inset-0 flex items-center justify-center">
          <CheckCircle2 size={46} className="text-[#2D7A4F]" strokeWidth={1.5} />
        </div>
      </div>

      <h2 className="text-2xl font-bold text-[#1A3A2A] mb-2" style={{ fontFamily: "var(--font-playfair)" }}>
        Order Placed Successfully!
      </h2>
      <p className="text-sm text-[#8A8A8A] mb-7 max-w-sm mx-auto leading-relaxed">
        Thank you, <span className="text-[#1A3A2A] font-semibold">{form.name || "valued customer"}</span>!
        We&apos;ve sent a confirmation to{" "}
        <span className="text-[#1A3A2A] font-semibold">{form.email || "your email"}</span>.
      </p>

      {/* Order details card */}
      <div className="bg-[#FAF8F3] rounded-2xl p-5 mb-7 text-left max-w-xs mx-auto border border-[#E8E4DC]">
        {[
          { label: "Order ID", value: orderNumber, mono: true },
          { label: "Amount Paid", value: `₹${total.toLocaleString("en-IN")}` },
          { label: "Payment Method", value: useSavedCard ? "Saved Card" : payMethod === "card" ? "Credit / Debit Card" : payMethod === "upi" ? "UPI" : payMethod === "netbanking" ? selectedBank || "Net Banking" : selectedWallet || "Wallet" },
          { label: "Estimated Delivery", value: DELIVERY_RANGE, green: true },
        ].map(({ label: l, value, mono, green }) => (
          <div key={l} className="flex justify-between items-center py-2.5 border-b border-[#EEE9E0] last:border-0">
            <span className="text-xs text-[#8A8A8A]">{l}</span>
            <span className={`text-sm font-semibold ${mono ? "font-mono text-xs" : ""} ${green ? "text-[#2D7A4F]" : "text-[#1A3A2A]"}`}>
              {value}
            </span>
          </div>
        ))}
      </div>

      {/* Delivery tracking note */}
      {form.city && (
        <div className="flex items-center justify-center gap-5 mb-8 text-xs text-[#8A8A8A]">
          <div className="flex items-center gap-1.5"><Truck size={12} className="text-[#C9A84C]" />Ships to {form.city}</div>
          <span className="text-[#E8E4DC]">·</span>
          <div className="flex items-center gap-1.5"><Star size={12} className="text-[#C9A84C]" fill="#C9A84C" />Rate experience</div>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
        <Link href="/brands"
          className="btn-pop btn-glow-gold px-8 py-3 bg-[#C9A84C] text-white font-semibold rounded-full text-sm hover:bg-[#A8893C]">
          Continue Shopping
        </Link>
        <Link href="/"
          className="btn-pop btn-glow-forest px-8 py-3 bg-[#1A3A2A] text-white font-semibold rounded-full text-sm hover:bg-[#2D5A3D]">
          Back to Home
        </Link>
      </div>

      {/* Wellness tip */}
      <div className="inline-flex items-start gap-2.5 bg-[#F2F8F4] rounded-xl px-5 py-4 max-w-sm text-left">
        <Leaf size={14} className="text-[#2D7A4F] flex-shrink-0 mt-0.5" />
        <p className="text-xs text-[#4A6A5A] leading-relaxed">
          <span className="font-semibold">Wellness tip:</span> Store your Desi Hub supplements in a cool, dry place away from direct sunlight for maximum potency and shelf life.
        </p>
      </div>
    </div>
  );

  // ─── CTA label ─────────────────────────────────────────────────────────────

  const ctaText = step === 0 ? "Proceed to Shipping" : step === 1 ? "Continue to Payment" : "Place Order via WhatsApp";

  // ─── Main render ───────────────────────────────────────────────────────────

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#F7F4EF" }}>

      {/* ── Header ── */}
      <header className="bg-white border-b border-[#E8E4DC] sticky top-0 z-50 shadow-[0_1px_12px_rgba(0,0,0,0.06)]">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 hover:opacity-80 transition-opacity">
            <div className="w-9 h-9 rounded-full bg-[#1A3A2A] flex items-center justify-center">
              <span className="text-[#C9A84C] font-bold text-sm" style={{ fontFamily: "var(--font-playfair)" }}>DH</span>
            </div>
            <div className="hidden sm:block">
              <p className="font-bold text-[#1A3A2A] text-sm tracking-tight leading-tight" style={{ fontFamily: "var(--font-playfair)" }}>DESI HUB</p>
              <p className="text-[9px] text-[#C9A84C] tracking-[0.2em] uppercase">Wellness Ecosystem</p>
            </div>
          </Link>

          <div className="flex items-center gap-2 font-semibold text-[#1A3A2A] text-sm">
            <Lock size={13} className="text-[#C9A84C]" />
            Secure Checkout
          </div>

          <a href="tel:+919888999110" className="hidden sm:flex items-center gap-1.5 text-xs text-[#8A8A8A] hover:text-[#1A3A2A] transition-colors">
            <Phone size={12} className="text-[#C9A84C]" />
            +91 98889 99110
          </a>
        </div>
      </header>

      {/* ── Progress bar ── */}
      <div className="bg-white border-b border-[#E8E4DC]">
        <div className="max-w-6xl mx-auto px-4 py-5">
          <div className="flex items-center justify-center">
            {STEPS.map((lbl, i) => (
              <Fragment key={lbl}>
                <div className="flex flex-col items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-400 ${
                    i < step  ? "bg-[#1A3A2A] text-white" :
                    i === step ? "bg-[#C9A84C] text-white shadow-lg shadow-[#C9A84C]/30" :
                                 "bg-[#EDE9E1] text-[#ABA49C]"
                  }`}>
                    {i < step ? <Check size={13} /> : i + 1}
                  </div>
                  <span className={`text-[11px] mt-1.5 font-semibold hidden sm:block ${
                    i === step ? "text-[#C9A84C]" : i < step ? "text-[#1A3A2A]" : "text-[#ABA49C]"
                  }`}>{lbl}</span>
                </div>
                {i < STEPS.length - 1 && (
                  <div className={`h-px flex-1 max-w-[72px] mx-2 md:mx-3 transition-all duration-400 ${
                    i < step ? "bg-[#1A3A2A]" : "bg-[#E8E4DC]"
                  }`} />
                )}
              </Fragment>
            ))}
          </div>
        </div>
      </div>

      {/* ── Mobile order summary toggle ── */}
      <div className="lg:hidden bg-[#1A3A2A] text-white">
        <button onClick={() => setSummaryOpen(!summaryOpen)}
          className="w-full px-4 py-3 flex items-center justify-between" aria-expanded={summaryOpen}>
          <div className="flex items-center gap-2 text-sm font-medium">
            <Package size={14} className="text-[#C9A84C]" />
            <span>Order Summary</span>
            <span className="text-[#C9A84C] font-bold ml-1">({cart.reduce((s, i) => s + i.qty, 0)} items)</span>
          </div>
          <div className="flex items-center gap-2.5">
            <span className="font-bold">₹{total.toLocaleString("en-IN")}</span>
            {summaryOpen ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
          </div>
        </button>
        {summaryOpen && <div className="bg-white">{renderOrderSummary()}</div>}
      </div>

      {/* ── Main content ── */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        {step === 3 ? (
          <div className="max-w-xl mx-auto">{renderConfirmation()}</div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6 items-start">

            {/* Left column */}
            <div className="space-y-4">
              {step > 0 && (
                <button onClick={() => setStep((step - 1) as Step)}
                  className="flex items-center gap-1.5 text-sm text-[#8A8A8A] hover:text-[#1A3A2A] transition-colors py-1">
                  ← Back
                </button>
              )}

              {step === 0 && renderCartStep()}
              {step === 1 && renderShippingStep()}
              {step === 2 && renderPaymentStep()}

              {/* CTA button */}
              <button
                onClick={handleNext}
                disabled={loading || cart.length === 0}
                aria-label={ctaText}
                className={`w-full py-4 rounded-2xl font-bold text-white text-base flex items-center justify-center gap-2.5 transition-all duration-300 ${
                  loading || cart.length === 0
                    ? "bg-[#C9A84C]/50 cursor-not-allowed"
                    : "btn-pop btn-glow-gold bg-[#C9A84C] hover:bg-[#A8893C]"
                }`}
              >
                {loading ? (
                  <>
                    <svg className="animate-spin w-5 h-5 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Opening WhatsApp…
                  </>
                ) : (
                  <>
                    {step === 2 && <Lock size={15} />}
                    {ctaText}
                    {step < 2 && <ArrowRight size={15} />}
                  </>
                )}
              </button>

              {/* Micro-trust row under button */}
              <div className="flex items-center justify-center gap-5 text-[11px] text-[#8A8A8A]">
                <span className="flex items-center gap-1"><Lock size={10} className="text-[#C9A84C]" /> Encrypted</span>
                <span className="text-[#E8E4DC]">·</span>
                <span className="flex items-center gap-1"><Shield size={10} className="text-[#C9A84C]" /> Data protected</span>
                <span className="text-[#E8E4DC]">·</span>
                <span className="flex items-center gap-1"><RotateCcw size={10} className="text-[#C9A84C]" /> 30-day returns</span>
              </div>
            </div>

            {/* Right sidebar (desktop only) */}
            <div className="hidden lg:block sticky top-24">
              {renderOrderSummary()}
            </div>
          </div>
        )}
      </div>

      {/* ── Footer ── */}
      <footer className="border-t border-[#E8E4DC] bg-white mt-8 py-7">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-[11px] text-[#8A8A8A] mb-4">
            {[
              { icon: Lock, text: "256-bit SSL Encryption" },
              { icon: Shield, text: "PCI DSS Compliant" },
              { icon: RotateCcw, text: "30-Day Money Back" },
              { icon: Phone, text: "24/7 Customer Support" },
              { icon: Truck, text: "Pan-India Delivery" },
            ].map(({ icon: Icon, text }) => (
              <span key={text} className="flex items-center gap-1.5">
                <Icon size={11} className="text-[#C9A84C]" /> {text}
              </span>
            ))}
          </div>
          <p className="text-center text-[10px] text-[#B8B0A8]">
            © 2024 Desi Hub Wellness Pvt. Ltd. · Secure payments powered by Razorpay ·
            All transactions are 256-bit encrypted
          </p>
        </div>
      </footer>
    </div>
  );
}
