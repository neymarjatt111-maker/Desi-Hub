export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  brandSlug: string;
  category: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  stock: number;
  emoji: string;
  imageUrl?: string;
  variant: string;
  description: string;
  benefits: string[];
  specs: { label: string; value: string }[];
  reviews: ProductReview[];
  tags: string[];
  featured?: boolean;
  badge?: string;
}

export interface ProductReview {
  id: string;
  name: string;
  location: string;
  rating: number;
  date: string;
  text: string;
  verified: boolean;
}

export interface CartItem {
  productId: string;
  slug: string;
  name: string;
  brand: string;
  price: number;
  emoji: string;
  variant: string;
  qty: number;
}

export interface WishlistItem {
  productId: string;
  slug: string;
  name: string;
  brand: string;
  price: number;
  emoji: string;
  addedAt: string;
}

export interface Toast {
  id: string;
  type: "success" | "error" | "info" | "warning";
  title: string;
  message?: string;
}
