"use client";

import { createContext, useContext, useState, useCallback, useEffect } from "react";
import { CheckCircle2, AlertCircle, Info, AlertTriangle, X } from "lucide-react";
import { Toast } from "./types";

interface ToastContextType {
  toasts: Toast[];
  toast: (type: Toast["type"], title: string, message?: string) => void;
  dismiss: (id: string) => void;
}

const ToastContext = createContext<ToastContextType | null>(null);

function ToastItem({ t, dismiss }: { t: Toast; dismiss: (id: string) => void }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const enter = setTimeout(() => setVisible(true), 10);
    const exit = setTimeout(() => setVisible(false), 3600);
    const remove = setTimeout(() => dismiss(t.id), 4000);
    return () => { clearTimeout(enter); clearTimeout(exit); clearTimeout(remove); };
  }, [t.id, dismiss]);

  const configs = {
    success: { icon: CheckCircle2, bg: "bg-[#1A3A2A]", accent: "bg-[#C9A84C]", iconColor: "text-[#C9A84C]" },
    error:   { icon: AlertCircle,  bg: "bg-white", accent: "bg-red-500",    iconColor: "text-red-500" },
    info:    { icon: Info,          bg: "bg-white", accent: "bg-[#1A3A2A]", iconColor: "text-[#1A3A2A]" },
    warning: { icon: AlertTriangle, bg: "bg-white", accent: "bg-amber-500", iconColor: "text-amber-500" },
  };

  const { icon: Icon, bg, accent, iconColor } = configs[t.type];
  const isForest = t.type === "success";

  return (
    <div
      className={`relative overflow-hidden rounded-2xl shadow-2xl border border-[#E8E4DC]/60 max-w-sm w-full transition-all duration-300 ${bg} ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
      }`}
    >
      <div className={`absolute left-0 top-0 bottom-0 w-1 ${accent}`} />
      <div className="flex items-start gap-3 px-5 py-4 pl-6">
        <Icon size={18} className={`${iconColor} flex-shrink-0 mt-0.5`} />
        <div className="flex-1 min-w-0">
          <p className={`text-sm font-semibold leading-snug ${isForest ? "text-white" : "text-[#1A3A2A]"}`}>
            {t.title}
          </p>
          {t.message && (
            <p className={`text-xs mt-0.5 leading-relaxed ${isForest ? "text-white/70" : "text-[#6A6A6A]"}`}>
              {t.message}
            </p>
          )}
        </div>
        <button
          onClick={() => dismiss(t.id)}
          aria-label="Dismiss notification"
          className={`p-0.5 rounded-lg transition-colors flex-shrink-0 ${
            isForest ? "text-white/50 hover:text-white hover:bg-white/10" : "text-[#ABA49C] hover:text-[#1A3A2A] hover:bg-[#F5F2ED]"
          }`}
        >
          <X size={13} />
        </button>
      </div>
    </div>
  );
}

function ToastContainer() {
  const ctx = useContext(ToastContext);
  if (!ctx || ctx.toasts.length === 0) return null;
  return (
    <div
      aria-live="polite"
      aria-label="Notifications"
      className="fixed top-4 right-4 z-[9999] flex flex-col gap-2 pointer-events-none"
    >
      {ctx.toasts.map((t) => (
        <div key={t.id} className="pointer-events-auto">
          <ToastItem t={t} dismiss={ctx.dismiss} />
        </div>
      ))}
    </div>
  );
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const toast = useCallback((type: Toast["type"], title: string, message?: string) => {
    const id = Math.random().toString(36).slice(2);
    setToasts((prev) => [...prev.slice(-4), { id, type, title, message }]);
  }, []);

  const dismiss = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ toasts, toast, dismiss }}>
      {children}
      <ToastContainer />
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within ToastProvider");
  return ctx;
}
