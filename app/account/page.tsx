"use client";

import { useState } from "react";
import Link from "next/link";
import {
  User, Package, Heart, MapPin, ChevronRight,
  Star, ShoppingBag, Clock, CheckCircle2, Truck, RotateCcw,
} from "lucide-react";
import { useWishlist } from "@/lib/store/wishlist-context";
import { useCart } from "@/lib/store/cart-context";
import { useToast } from "@/lib/store/toast-context";

type NavItem = "overview" | "orders" | "wishlist" | "addresses";

const MOCK_ORDERS = [
  {
    id: "DH87654321",
    date: "2024-11-20",
    items: [
      { name: "Triphala Gold with Aloe Vera", emoji: "🌿", qty: 1, price: 899 },
      { name: "Ayurvedic Pain Relief Oil", emoji: "🌺", qty: 2, price: 1298 },
    ],
    total: 2297,
    status: "delivered" as const,
    deliveredOn: "2024-11-27",
  },
  {
    id: "DH76543210",
    date: "2024-11-10",
    items: [
      { name: "Lakadong Turmeric Powder", emoji: "✨", qty: 1, price: 349 },
      { name: "Ashwagandha KSM-66 Extract", emoji: "🌙", qty: 1, price: 999 },
    ],
    total: 1448,
    status: "shipped" as const,
    trackingId: "DHLEXP123456",
  },
  {
    id: "DH65432109",
    date: "2024-10-25",
    items: [
      { name: "Eco Laundry Detergent Sheets", emoji: "♻️", qty: 2, price: 898 },
    ],
    total: 997,
    status: "delivered" as const,
    deliveredOn: "2024-11-02",
  },
];

const SAVED_ADDRESSES = [
  {
    id: "a1",
    label: "Home",
    default: true,
    name: "Rahul Mehta",
    address: "204, Sunrise Heights, Andheri West",
    city: "Mumbai",
    state: "Maharashtra",
    postal: "400058",
    phone: "+91 98765 43210",
  },
  {
    id: "a2",
    label: "Office",
    default: false,
    name: "Rahul Mehta",
    address: "Unit 14, Mindspace IT Park, Malad",
    city: "Mumbai",
    state: "Maharashtra",
    postal: "400064",
    phone: "+91 98765 43210",
  },
];

const statusConfig = {
  delivered:  { label: "Delivered",  color: "text-[#2D7A4F] bg-[#EAF5EE]",  icon: CheckCircle2 },
  shipped:    { label: "Shipped",    color: "text-blue-600 bg-blue-50",      icon: Truck        },
  processing: { label: "Processing", color: "text-amber-600 bg-amber-50",    icon: Clock        },
  cancelled:  { label: "Cancelled",  color: "text-red-500 bg-red-50",        icon: RotateCcw    },
};

export default function AccountPage() {
  const [activeNav, setActiveNav] = useState<NavItem>("overview");
  const { items: wishlistItems, removeItem: removeWishlist } = useWishlist();
  const { addItem: addToCart } = useCart();
  const { toast } = useToast();

  const navItems = [
    { key: "overview" as const, label: "Overview", icon: User },
    { key: "orders" as const, label: "My Orders", icon: Package, badge: MOCK_ORDERS.length },
    { key: "wishlist" as const, label: "Wishlist", icon: Heart, badge: wishlistItems.length || undefined },
    { key: "addresses" as const, label: "Addresses", icon: MapPin },
  ];

  const moveToCart = (item: typeof wishlistItems[0]) => {
    addToCart({
      productId: item.productId,
      slug: item.slug,
      name: item.name,
      brand: item.brand,
      price: item.price,
      emoji: item.emoji,
      variant: "",
    });
    removeWishlist(item.productId);
    toast("success", "Moved to cart!", item.name);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F3] pt-28 pb-16">
      <div className="max-w-5xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <div className="w-14 h-14 rounded-full bg-[#1A3A2A] flex items-center justify-center flex-shrink-0">
            <span className="text-[#C9A84C] font-bold text-xl" style={{ fontFamily: "var(--font-playfair)" }}>R</span>
          </div>
          <div>
            <h1 className="text-2xl font-bold text-[#1A3A2A]" style={{ fontFamily: "var(--font-playfair)" }}>
              Welcome back, Rahul
            </h1>
            <p className="text-sm text-[#6A6A6A]">Desi Hub member since October 2024</p>
          </div>
        </div>

        {/* Quick stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
          {[
            { label: "Total Orders", value: MOCK_ORDERS.length },
            { label: "Items Ordered", value: MOCK_ORDERS.reduce((s, o) => s + o.items.reduce((si, i) => si + i.qty, 0), 0) },
            { label: "Amount Spent", value: `₹${MOCK_ORDERS.reduce((s, o) => s + o.total, 0).toLocaleString("en-IN")}` },
            { label: "Wishlist Items", value: wishlistItems.length },
          ].map(({ label, value }) => (
            <div key={label} className="bg-white rounded-2xl border border-[#E8E4DC] p-4 text-center">
              <div className="text-2xl font-bold text-[#1A3A2A] mb-0.5">{value}</div>
              <div className="text-xs text-[#8A8A8A]">{label}</div>
            </div>
          ))}
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar nav */}
          <aside className="w-full lg:w-56 flex-shrink-0">
            <div className="bg-white rounded-2xl border border-[#E8E4DC] p-3 sticky top-24">
              {navItems.map(({ key, label, icon: Icon, badge }) => (
                <button
                  key={key}
                  onClick={() => setActiveNav(key)}
                  className={`w-full flex items-center justify-between gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all mb-1 ${
                    activeNav === key
                      ? "bg-[#1A3A2A] text-white"
                      : "text-[#3A3A3A] hover:bg-[#FAF8F3] hover:text-[#1A3A2A]"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon size={16} />
                    {label}
                  </div>
                  {badge !== undefined && badge > 0 && (
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${activeNav === key ? "bg-[#C9A84C] text-white" : "bg-[#E8E4DC] text-[#5A5A5A]"}`}>
                      {badge}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </aside>

          {/* Main content */}
          <div className="flex-1">

            {/* Overview */}
            {activeNav === "overview" && (
              <div className="space-y-4">
                <div className="bg-white rounded-2xl border border-[#E8E4DC] p-6">
                  <h2 className="font-bold text-[#1A3A2A] mb-4" style={{ fontFamily: "var(--font-playfair)" }}>
                    Recent Orders
                  </h2>
                  <div className="space-y-3">
                    {MOCK_ORDERS.slice(0, 2).map((order) => {
                      const cfg = statusConfig[order.status];
                      const StatusIcon = cfg.icon;
                      return (
                        <div key={order.id} className="flex items-center gap-4 p-4 rounded-xl bg-[#FAF8F3] border border-[#E8E4DC]">
                          <div className="text-2xl">{order.items[0].emoji}</div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold text-[#1A3A2A] truncate">
                              {order.items[0].name}
                              {order.items.length > 1 && <span className="text-[#8A8A8A] font-normal"> +{order.items.length - 1} more</span>}
                            </p>
                            <p className="text-xs text-[#8A8A8A]">
                              {new Date(order.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })} · ₹{order.total.toLocaleString("en-IN")}
                            </p>
                          </div>
                          <span className={`flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full ${cfg.color}`}>
                            <StatusIcon size={10} />
                            {cfg.label}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                  <button
                    onClick={() => setActiveNav("orders")}
                    className="flex items-center gap-1 text-sm font-semibold text-[#C9A84C] hover:underline mt-3"
                  >
                    View all orders <ChevronRight size={14} />
                  </button>
                </div>

                <div className="bg-[#1A3A2A] rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div>
                    <p className="text-[#C9A84C] text-xs font-bold uppercase tracking-widest mb-1">Exclusive Offer</p>
                    <p className="text-white font-bold text-lg" style={{ fontFamily: "var(--font-playfair)" }}>
                      10% off your next order
                    </p>
                    <p className="text-white/60 text-sm">Use code WELLNESS10 at checkout</p>
                  </div>
                  <Link href="/shop" className="btn-pop btn-glow-gold flex items-center gap-2 px-6 py-3 bg-[#C9A84C] text-white font-semibold rounded-full text-sm whitespace-nowrap hover:bg-[#A8893C]">
                    <ShoppingBag size={15} /> Shop Now
                  </Link>
                </div>
              </div>
            )}

            {/* Orders */}
            {activeNav === "orders" && (
              <div className="space-y-4">
                <h2 className="font-bold text-[#1A3A2A] text-xl" style={{ fontFamily: "var(--font-playfair)" }}>My Orders</h2>
                {MOCK_ORDERS.map((order) => {
                  const cfg = statusConfig[order.status];
                  const StatusIcon = cfg.icon;
                  return (
                    <div key={order.id} className="bg-white rounded-2xl border border-[#E8E4DC] overflow-hidden">
                      <div className="flex items-center justify-between px-5 py-3.5 bg-[#FAF8F3] border-b border-[#E8E4DC]">
                        <div className="flex items-center gap-3">
                          <p className="text-xs font-bold text-[#1A3A2A] font-mono">{order.id}</p>
                          <span className={`flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full ${cfg.color}`}>
                            <StatusIcon size={10} />
                            {cfg.label}
                          </span>
                        </div>
                        <p className="text-xs text-[#8A8A8A]">
                          {new Date(order.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                        </p>
                      </div>
                      <div className="px-5 py-4">
                        <div className="space-y-2.5 mb-4">
                          {order.items.map((item) => (
                            <div key={item.name} className="flex items-center gap-3">
                              <span className="text-xl">{item.emoji}</span>
                              <div className="flex-1">
                                <p className="text-sm font-medium text-[#1A3A2A]">{item.name}</p>
                                <p className="text-xs text-[#8A8A8A]">Qty {item.qty} · ₹{item.price.toLocaleString("en-IN")}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                        <div className="flex items-center justify-between border-t border-[#F5F2ED] pt-3">
                          <p className="text-sm font-bold text-[#1A3A2A]">Total: ₹{order.total.toLocaleString("en-IN")}</p>
                          <div className="flex gap-2">
                            {order.status === "delivered" && (
                              <button className="text-xs font-semibold text-[#C9A84C] hover:underline flex items-center gap-1">
                                <Star size={11} /> Review
                              </button>
                            )}
                            {order.status === "shipped" && order.trackingId && (
                              <span className="text-xs text-[#6A6A6A]">Tracking: {order.trackingId}</span>
                            )}
                            <button className="text-xs font-semibold text-[#1A3A2A] hover:text-[#C9A84C] transition-colors">
                              Reorder
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Wishlist */}
            {activeNav === "wishlist" && (
              <div>
                <h2 className="font-bold text-[#1A3A2A] text-xl mb-4" style={{ fontFamily: "var(--font-playfair)" }}>Wishlist</h2>
                {wishlistItems.length === 0 ? (
                  <div className="bg-white rounded-2xl border border-[#E8E4DC] py-16 text-center">
                    <Heart size={40} className="text-[#D8D4CC] mx-auto mb-4" strokeWidth={1.5} />
                    <p className="font-semibold text-[#1A3A2A] mb-1">Your wishlist is empty</p>
                    <p className="text-sm text-[#8A8A8A] mb-5">Save products you love to buy later</p>
                    <Link href="/shop" className="text-sm font-semibold text-[#C9A84C] hover:underline">
                      Browse Products →
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {wishlistItems.map((item) => (
                      <div key={item.productId} className="bg-white rounded-2xl border border-[#E8E4DC] p-4 flex items-center gap-4">
                        <Link href={`/products/${item.slug}`}>
                          <div className="w-16 h-16 rounded-xl bg-[#FAF8F3] flex items-center justify-center text-3xl border border-[#E8E4DC] flex-shrink-0 hover:border-[#C9A84C]/40 transition-colors">
                            {item.emoji}
                          </div>
                        </Link>
                        <div className="flex-1 min-w-0">
                          <p className="text-[10px] font-bold text-[#C9A84C] uppercase tracking-wider mb-0.5">{item.brand}</p>
                          <Link href={`/products/${item.slug}`}>
                            <p className="text-sm font-semibold text-[#1A3A2A] hover:text-[#C9A84C] transition-colors line-clamp-1">{item.name}</p>
                          </Link>
                          <p className="text-sm font-bold text-[#1A3A2A] mt-0.5">₹{item.price.toLocaleString("en-IN")}</p>
                        </div>
                        <div className="flex flex-col gap-2">
                          <button
                            onClick={() => moveToCart(item)}
                            className="text-xs font-semibold px-3 py-1.5 bg-[#1A3A2A] text-white rounded-lg hover:bg-[#2D5A3D] transition-colors"
                          >
                            Add to Cart
                          </button>
                          <button
                            onClick={() => { removeWishlist(item.productId); toast("info", "Removed from wishlist", item.name); }}
                            className="text-xs text-[#8A8A8A] hover:text-red-400 transition-colors text-center"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Addresses */}
            {activeNav === "addresses" && (
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-bold text-[#1A3A2A] text-xl" style={{ fontFamily: "var(--font-playfair)" }}>Saved Addresses</h2>
                  <button className="text-sm font-semibold text-[#C9A84C] hover:underline flex items-center gap-1">
                    + Add New
                  </button>
                </div>
                <div className="space-y-4">
                  {SAVED_ADDRESSES.map((addr) => (
                    <div key={addr.id} className={`bg-white rounded-2xl border p-5 ${addr.default ? "border-[#C9A84C]" : "border-[#E8E4DC]"}`}>
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <div className="flex items-center gap-2">
                          <span className="px-2.5 py-0.5 rounded-full bg-[#1A3A2A] text-[#C9A84C] text-[10px] font-bold">
                            {addr.label}
                          </span>
                          {addr.default && (
                            <span className="text-[10px] text-[#2D7A4F] font-semibold">Default</span>
                          )}
                        </div>
                        <button className="text-xs text-[#8A8A8A] hover:text-[#1A3A2A] transition-colors">Edit</button>
                      </div>
                      <p className="text-sm font-semibold text-[#1A3A2A]">{addr.name}</p>
                      <p className="text-sm text-[#5A5A5A] leading-relaxed mt-0.5">
                        {addr.address}<br />
                        {addr.city}, {addr.state} — {addr.postal}
                      </p>
                      <p className="text-xs text-[#8A8A8A] mt-1">{addr.phone}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}
