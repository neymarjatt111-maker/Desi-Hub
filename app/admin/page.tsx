"use client";

import { useState } from "react";
import Link from "next/link";
import {
  LayoutDashboard, Package, ShoppingCart, Users, TrendingUp,
  ArrowUpRight, ArrowDownRight, Search, Filter, Eye, Edit2,
  CheckCircle2, Clock, Truck, RotateCcw, AlertCircle, Plus,
} from "lucide-react";
import { products } from "@/lib/store/products";

type AdminNav = "dashboard" | "products" | "orders" | "customers";

const MOCK_ORDERS = [
  { id: "DH98765432", customer: "Priya Sharma", items: 3, total: 2720, status: "delivered" as const, date: "2024-11-20", city: "Mumbai" },
  { id: "DH87654321", customer: "Rahul Mehta",  items: 2, total: 1448, status: "shipped" as const,   date: "2024-11-22", city: "Delhi" },
  { id: "DH76543210", customer: "Anita Kapoor", items: 4, total: 3156, status: "processing" as const,date: "2024-11-24", city: "Bangalore" },
  { id: "DH65432109", customer: "Vikram Singh", items: 1, total: 899,  status: "cancelled" as const, date: "2024-11-25", city: "Chennai" },
  { id: "DH54321098", customer: "Sunita Patel", items: 2, total: 1598, status: "processing" as const,date: "2024-11-26", city: "Hyderabad" },
  { id: "DH43210987", customer: "Deepak Nair",  items: 3, total: 2247, status: "shipped" as const,   date: "2024-11-27", city: "Kochi" },
];

const MOCK_CUSTOMERS = [
  { id: "C001", name: "Priya Sharma",  email: "priya@gmail.com",  orders: 8,  spent: 18420, joined: "2024-06-10", city: "Mumbai"    },
  { id: "C002", name: "Rahul Mehta",   email: "rahul@gmail.com",  orders: 5,  spent: 11340, joined: "2024-08-22", city: "Delhi"     },
  { id: "C003", name: "Anita Kapoor",  email: "anita@yahoo.com",  orders: 12, spent: 27680, joined: "2024-04-05", city: "Bangalore" },
  { id: "C004", name: "Vikram Singh",  email: "vikram@gmail.com", orders: 3,  spent: 5890,  joined: "2024-09-18", city: "Chennai"   },
  { id: "C005", name: "Sunita Patel",  email: "sunita@gmail.com", orders: 7,  spent: 14230, joined: "2024-07-30", city: "Hyderabad" },
];

const statusConfig = {
  delivered:  { label: "Delivered",  color: "text-[#2D7A4F] bg-[#EAF5EE]",  icon: CheckCircle2 },
  shipped:    { label: "Shipped",    color: "text-blue-600 bg-blue-50",      icon: Truck        },
  processing: { label: "Processing", color: "text-amber-600 bg-amber-50",    icon: Clock        },
  cancelled:  { label: "Cancelled",  color: "text-red-500 bg-red-50",        icon: RotateCcw    },
};

export default function AdminPage() {
  const [activeNav, setActiveNav] = useState<AdminNav>("dashboard");
  const [productSearch, setProductSearch] = useState("");
  const [orderSearch, setOrderSearch] = useState("");

  const totalRevenue = MOCK_ORDERS.filter(o => o.status !== "cancelled").reduce((s, o) => s + o.total, 0);
  const totalOrders = MOCK_ORDERS.length;
  const avgOrder = Math.round(totalRevenue / MOCK_ORDERS.filter(o => o.status !== "cancelled").length);

  const filteredProducts = products.filter(p =>
    productSearch === "" ||
    p.name.toLowerCase().includes(productSearch.toLowerCase()) ||
    p.brand.toLowerCase().includes(productSearch.toLowerCase())
  );

  const filteredOrders = MOCK_ORDERS.filter(o =>
    orderSearch === "" ||
    o.id.toLowerCase().includes(orderSearch.toLowerCase()) ||
    o.customer.toLowerCase().includes(orderSearch.toLowerCase())
  );

  const navItems = [
    { key: "dashboard" as const, label: "Dashboard", icon: LayoutDashboard },
    { key: "products" as const, label: "Products", icon: Package, badge: products.length },
    { key: "orders" as const, label: "Orders", icon: ShoppingCart, badge: MOCK_ORDERS.length },
    { key: "customers" as const, label: "Customers", icon: Users, badge: MOCK_CUSTOMERS.length },
  ];

  return (
    <div className="min-h-screen bg-[#FAF8F3] pt-28 pb-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <div className="flex items-center gap-2 text-xs text-[#C9A84C] font-semibold tracking-widest uppercase mb-1">
              <AlertCircle size={12} />
              Admin Panel
            </div>
            <h1 className="text-3xl font-bold text-[#1A3A2A]" style={{ fontFamily: "var(--font-playfair)" }}>
              Desi Hub Dashboard
            </h1>
          </div>
          <Link
            href="/"
            className="text-sm text-[#8A8A8A] hover:text-[#1A3A2A] transition-colors flex items-center gap-1"
          >
            ← Back to Site
          </Link>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar */}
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
                  {badge !== undefined && (
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${activeNav === key ? "bg-[#C9A84C] text-white" : "bg-[#E8E4DC] text-[#5A5A5A]"}`}>
                      {badge}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </aside>

          {/* Main */}
          <div className="flex-1 min-w-0">

            {/* Dashboard */}
            {activeNav === "dashboard" && (
              <div className="space-y-6">
                {/* Stats */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    { label: "Total Revenue", value: `₹${totalRevenue.toLocaleString("en-IN")}`, change: "+18%", up: true, icon: TrendingUp },
                    { label: "Total Orders", value: totalOrders, change: "+12%", up: true, icon: ShoppingCart },
                    { label: "Products", value: products.length, change: "+3", up: true, icon: Package },
                    { label: "Avg Order Value", value: `₹${avgOrder.toLocaleString("en-IN")}`, change: "+5%", up: true, icon: TrendingUp },
                  ].map(({ label, value, change, up, icon: Icon }) => (
                    <div key={label} className="bg-white rounded-2xl border border-[#E8E4DC] p-5">
                      <div className="flex items-center justify-between mb-3">
                        <div className="w-9 h-9 rounded-xl bg-[#FAF8F3] flex items-center justify-center">
                          <Icon size={16} className="text-[#C9A84C]" />
                        </div>
                        <span className={`flex items-center gap-0.5 text-xs font-semibold ${up ? "text-[#2D7A4F]" : "text-red-500"}`}>
                          {up ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                          {change}
                        </span>
                      </div>
                      <p className="text-2xl font-bold text-[#1A3A2A] mb-0.5">{value}</p>
                      <p className="text-xs text-[#8A8A8A]">{label}</p>
                    </div>
                  ))}
                </div>

                {/* Recent orders */}
                <div className="bg-white rounded-2xl border border-[#E8E4DC]">
                  <div className="px-6 py-4 border-b border-[#E8E4DC] flex items-center justify-between">
                    <h2 className="font-bold text-[#1A3A2A]" style={{ fontFamily: "var(--font-playfair)" }}>Recent Orders</h2>
                    <button onClick={() => setActiveNav("orders")} className="text-xs font-semibold text-[#C9A84C] hover:underline">
                      View all →
                    </button>
                  </div>
                  <div className="divide-y divide-[#F5F2ED]">
                    {MOCK_ORDERS.slice(0, 4).map((order) => {
                      const cfg = statusConfig[order.status];
                      const StatusIcon = cfg.icon;
                      return (
                        <div key={order.id} className="px-6 py-4 flex items-center gap-4">
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold text-[#1A3A2A]">{order.customer}</p>
                            <p className="text-xs text-[#8A8A8A] font-mono">{order.id} · {order.city}</p>
                          </div>
                          <p className="text-sm font-bold text-[#1A3A2A] flex-shrink-0">₹{order.total.toLocaleString("en-IN")}</p>
                          <span className={`flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full flex-shrink-0 ${cfg.color}`}>
                            <StatusIcon size={10} />
                            {cfg.label}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Category breakdown */}
                <div className="bg-white rounded-2xl border border-[#E8E4DC] p-6">
                  <h2 className="font-bold text-[#1A3A2A] mb-4" style={{ fontFamily: "var(--font-playfair)" }}>Products by Category</h2>
                  <div className="space-y-3">
                    {Array.from(new Set(products.map(p => p.category))).map((cat) => {
                      const count = products.filter(p => p.category === cat).length;
                      const pct = Math.round((count / products.length) * 100);
                      return (
                        <div key={cat}>
                          <div className="flex justify-between text-sm mb-1.5">
                            <span className="text-[#3A3A3A] font-medium">{cat}</span>
                            <span className="text-[#8A8A8A]">{count} products</span>
                          </div>
                          <div className="h-2 rounded-full bg-[#F0EDE4] overflow-hidden">
                            <div className="h-full bg-[#C9A84C] rounded-full" style={{ width: `${pct}%` }} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* Products */}
            {activeNav === "products" && (
              <div>
                <div className="flex items-center justify-between mb-4 gap-3 flex-wrap">
                  <h2 className="font-bold text-[#1A3A2A] text-xl" style={{ fontFamily: "var(--font-playfair)" }}>Products</h2>
                  <div className="flex gap-2">
                    <div className="relative">
                      <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8A8A8A]" />
                      <input
                        type="search"
                        value={productSearch}
                        onChange={(e) => setProductSearch(e.target.value)}
                        placeholder="Search products…"
                        aria-label="Search products"
                        className="pl-9 pr-4 py-2 rounded-xl border border-[#E8E4DC] bg-white text-sm outline-none focus:border-[#C9A84C] w-52"
                      />
                    </div>
                    <button className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#E8E4DC] bg-white text-sm text-[#6A6A6A] hover:border-[#C9A84C] transition-colors">
                      <Plus size={14} /> Add Product
                    </button>
                  </div>
                </div>
                <div className="bg-white rounded-2xl border border-[#E8E4DC] overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="bg-[#FAF8F3] border-b border-[#E8E4DC]">
                          {["Product", "Brand", "Category", "Price", "Stock", "Rating", ""].map((h) => (
                            <th key={h} className="text-left px-4 py-3 text-[11px] font-bold text-[#5A5A5A] uppercase tracking-wider">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#F5F2ED]">
                        {filteredProducts.map((p) => (
                          <tr key={p.id} className="hover:bg-[#FAF8F3] transition-colors">
                            <td className="px-4 py-3">
                              <div className="flex items-center gap-3">
                                <span className="text-xl">{p.emoji}</span>
                                <div>
                                  <p className="font-medium text-[#1A3A2A] line-clamp-1">{p.name}</p>
                                  <p className="text-[11px] text-[#8A8A8A]">{p.variant}</p>
                                </div>
                              </div>
                            </td>
                            <td className="px-4 py-3 text-[#5A5A5A]">{p.brand}</td>
                            <td className="px-4 py-3">
                              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#FAF8F3] border border-[#E8E4DC] text-[#5A5A5A]">
                                {p.category}
                              </span>
                            </td>
                            <td className="px-4 py-3 font-semibold text-[#1A3A2A]">₹{p.price.toLocaleString("en-IN")}</td>
                            <td className="px-4 py-3">
                              <span className={`text-xs font-semibold ${p.stock <= 20 ? "text-amber-600" : "text-[#2D7A4F]"}`}>
                                {p.stock}
                              </span>
                            </td>
                            <td className="px-4 py-3 text-[#C9A84C] font-bold">{p.rating} ★</td>
                            <td className="px-4 py-3">
                              <div className="flex items-center gap-2">
                                <Link href={`/products/${p.slug}`} aria-label="View product">
                                  <Eye size={14} className="text-[#8A8A8A] hover:text-[#1A3A2A] transition-colors cursor-pointer" />
                                </Link>
                                <Edit2 size={14} className="text-[#8A8A8A] hover:text-[#C9A84C] transition-colors cursor-pointer" />
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* Orders */}
            {activeNav === "orders" && (
              <div>
                <div className="flex items-center justify-between mb-4 gap-3 flex-wrap">
                  <h2 className="font-bold text-[#1A3A2A] text-xl" style={{ fontFamily: "var(--font-playfair)" }}>Orders</h2>
                  <div className="flex gap-2">
                    <div className="relative">
                      <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8A8A8A]" />
                      <input
                        type="search"
                        value={orderSearch}
                        onChange={(e) => setOrderSearch(e.target.value)}
                        placeholder="Search orders…"
                        aria-label="Search orders"
                        className="pl-9 pr-4 py-2 rounded-xl border border-[#E8E4DC] bg-white text-sm outline-none focus:border-[#C9A84C] w-52"
                      />
                    </div>
                    <button className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#E8E4DC] bg-white text-sm text-[#6A6A6A] hover:border-[#C9A84C] transition-colors">
                      <Filter size={14} /> Filter
                    </button>
                  </div>
                </div>
                <div className="bg-white rounded-2xl border border-[#E8E4DC] overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="bg-[#FAF8F3] border-b border-[#E8E4DC]">
                          {["Order ID", "Customer", "Date", "Items", "Total", "Status", ""].map((h) => (
                            <th key={h} className="text-left px-4 py-3 text-[11px] font-bold text-[#5A5A5A] uppercase tracking-wider">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#F5F2ED]">
                        {filteredOrders.map((order) => {
                          const cfg = statusConfig[order.status];
                          const StatusIcon = cfg.icon;
                          return (
                            <tr key={order.id} className="hover:bg-[#FAF8F3] transition-colors">
                              <td className="px-4 py-3 font-mono text-xs text-[#5A5A5A]">{order.id}</td>
                              <td className="px-4 py-3">
                                <p className="font-medium text-[#1A3A2A]">{order.customer}</p>
                                <p className="text-[11px] text-[#8A8A8A]">{order.city}</p>
                              </td>
                              <td className="px-4 py-3 text-[#6A6A6A]">
                                {new Date(order.date).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
                              </td>
                              <td className="px-4 py-3 text-[#6A6A6A]">{order.items}</td>
                              <td className="px-4 py-3 font-semibold text-[#1A3A2A]">₹{order.total.toLocaleString("en-IN")}</td>
                              <td className="px-4 py-3">
                                <span className={`flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full w-fit ${cfg.color}`}>
                                  <StatusIcon size={10} />
                                  {cfg.label}
                                </span>
                              </td>
                              <td className="px-4 py-3">
                                <Eye size={14} className="text-[#8A8A8A] hover:text-[#1A3A2A] transition-colors cursor-pointer" />
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* Customers */}
            {activeNav === "customers" && (
              <div>
                <h2 className="font-bold text-[#1A3A2A] text-xl mb-4" style={{ fontFamily: "var(--font-playfair)" }}>Customers</h2>
                <div className="bg-white rounded-2xl border border-[#E8E4DC] overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="bg-[#FAF8F3] border-b border-[#E8E4DC]">
                          {["Customer", "Email", "City", "Orders", "Total Spent", "Since"].map((h) => (
                            <th key={h} className="text-left px-4 py-3 text-[11px] font-bold text-[#5A5A5A] uppercase tracking-wider">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#F5F2ED]">
                        {MOCK_CUSTOMERS.map((c) => (
                          <tr key={c.id} className="hover:bg-[#FAF8F3] transition-colors">
                            <td className="px-4 py-3">
                              <div className="flex items-center gap-2.5">
                                <div className="w-8 h-8 rounded-full bg-[#1A3A2A] flex items-center justify-center flex-shrink-0">
                                  <span className="text-[#C9A84C] font-bold text-xs">{c.name[0]}</span>
                                </div>
                                <span className="font-medium text-[#1A3A2A]">{c.name}</span>
                              </div>
                            </td>
                            <td className="px-4 py-3 text-[#6A6A6A]">{c.email}</td>
                            <td className="px-4 py-3 text-[#6A6A6A]">{c.city}</td>
                            <td className="px-4 py-3 font-semibold text-[#1A3A2A]">{c.orders}</td>
                            <td className="px-4 py-3 font-semibold text-[#2D7A4F]">₹{c.spent.toLocaleString("en-IN")}</td>
                            <td className="px-4 py-3 text-[#8A8A8A]">
                              {new Date(c.joined).toLocaleDateString("en-IN", { month: "short", year: "numeric" })}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}
