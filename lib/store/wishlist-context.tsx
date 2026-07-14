"use client";

import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { WishlistItem } from "./types";

interface WishlistContextType {
  items: WishlistItem[];
  hydrated: boolean;
  addItem: (item: Omit<WishlistItem, "addedAt">) => void;
  removeItem: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  toggle: (item: Omit<WishlistItem, "addedAt">) => void;
}

const WishlistContext = createContext<WishlistContextType | null>(null);

const WISHLIST_KEY = "desi_hub_wishlist";

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<WishlistItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(WISHLIST_KEY);
      if (saved) setItems(JSON.parse(saved));
    } catch {}
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(WISHLIST_KEY, JSON.stringify(items));
    } catch {}
  }, [items, hydrated]);

  const addItem = useCallback((newItem: Omit<WishlistItem, "addedAt">) => {
    setItems((prev) => {
      if (prev.some((i) => i.productId === newItem.productId)) return prev;
      return [...prev, { ...newItem, addedAt: new Date().toISOString() }];
    });
  }, []);

  const removeItem = useCallback((productId: string) => {
    setItems((prev) => prev.filter((i) => i.productId !== productId));
  }, []);

  const isWishlisted = useCallback(
    (productId: string) => items.some((i) => i.productId === productId),
    [items]
  );

  const toggle = useCallback(
    (item: Omit<WishlistItem, "addedAt">) => {
      if (items.some((i) => i.productId === item.productId)) {
        removeItem(item.productId);
      } else {
        addItem(item);
      }
    },
    [items, addItem, removeItem]
  );

  return (
    <WishlistContext.Provider value={{ items, hydrated, addItem, removeItem, isWishlisted, toggle }}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error("useWishlist must be used within WishlistProvider");
  return ctx;
}
