import { useState, useCallback } from "react";
import products from "@/data/products.json";

export interface QuickViewProduct {
  id: string;
  title: string;
  description: string;
  price: number;
  originalPrice?: number | null;
  images: string[];
  rating: number;
  reviewCount: number;
  stock: number;
  category: string;
  brand: string;
  tags?: string[];
}

export function useQuickView() {
  const [quickViewProduct, setQuickViewProduct] = useState<QuickViewProduct | null>(null);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);

  const openQuickView = useCallback((productId: string) => {
    const product = products.find(p => p.id === productId);
    if (product) {
      setQuickViewProduct({
        id: product.id,
        title: product.title,
        description: product.description,
        price: product.price,
        originalPrice: product.originalPrice,
        images: product.images,
        rating: product.rating,
        reviewCount: product.reviewCount,
        stock: product.stock,
        category: product.category,
        brand: product.brand,
        tags: product.tags,
      });
      setIsQuickViewOpen(true);
    }
  }, []);

  const closeQuickView = useCallback(() => {
    setIsQuickViewOpen(false);
    setQuickViewProduct(null);
  }, []);

  return {
    quickViewProduct,
    isQuickViewOpen,
    openQuickView,
    closeQuickView,
  };
}
