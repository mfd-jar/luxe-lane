import { createContext, useContext, useState, ReactNode } from "react";

interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  originalPrice?: number | null;
  images: string[];
  category: string;
  subcategory: string;
  brand: string;
  stock: number;
  rating: number;
  reviewCount: number;
  tags?: string[];
  sold: number;
  createdAt: string;
}

interface CompareContextType {
  compareList: Product[];
  addToCompare: (product: Product) => void;
  removeFromCompare: (productId: string) => void;
  isInCompare: (productId: string) => boolean;
  clearCompare: () => void;
  maxCompareItems: number;
}

const CompareContext = createContext<CompareContextType | undefined>(undefined);

export function CompareProvider({ children }: { children: ReactNode }) {
  const [compareList, setCompareList] = useState<Product[]>([]);
  const maxCompareItems = 4;

  const addToCompare = (product: Product) => {
    if (compareList.length >= maxCompareItems) return;
    if (compareList.some((p) => p.id === product.id)) return;
    setCompareList((prev) => [...prev, product]);
  };

  const removeFromCompare = (productId: string) => {
    setCompareList((prev) => prev.filter((p) => p.id !== productId));
  };

  const isInCompare = (productId: string) => {
    return compareList.some((p) => p.id === productId);
  };

  const clearCompare = () => {
    setCompareList([]);
  };

  return (
    <CompareContext.Provider
      value={{
        compareList,
        addToCompare,
        removeFromCompare,
        isInCompare,
        clearCompare,
        maxCompareItems,
      }}
    >
      {children}
    </CompareContext.Provider>
  );
}

export function useCompare() {
  const context = useContext(CompareContext);
  if (!context) {
    throw new Error("useCompare must be used within a CompareProvider");
  }
  return context;
}
