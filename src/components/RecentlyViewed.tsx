import { Link } from "react-router-dom";
import { useRecentlyViewed } from "@/contexts/RecentlyViewedContext";
import { ProductCard } from "./ProductCard";
import { Button } from "./ui/button";
import { Clock, X } from "lucide-react";

interface RecentlyViewedProps {
  excludeProductId?: string;
}

export function RecentlyViewed({ excludeProductId }: RecentlyViewedProps) {
  const { recentlyViewed, clearRecentlyViewed } = useRecentlyViewed();
  
  const filteredProducts = excludeProductId 
    ? recentlyViewed.filter(p => p.id !== excludeProductId)
    : recentlyViewed;

  if (filteredProducts.length === 0) {
    return null;
  }

  return (
    <section className="py-12">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
            <Clock className="h-5 w-5 text-accent" />
          </div>
          <div>
            <h2 className="text-2xl font-display font-bold">Recently Viewed</h2>
            <p className="text-muted-foreground text-sm">Continue where you left off</p>
          </div>
        </div>
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={clearRecentlyViewed}
          className="text-muted-foreground hover:text-foreground"
        >
          <X className="h-4 w-4 mr-1" />
          Clear
        </Button>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {filteredProducts.slice(0, 4).map(product => (
          <ProductCard
            key={product.id}
            id={product.id}
            title={product.title}
            price={product.price}
            originalPrice={product.originalPrice}
            image={product.image}
            rating={product.rating}
            reviewCount={product.reviewCount}
          />
        ))}
      </div>
    </section>
  );
}
