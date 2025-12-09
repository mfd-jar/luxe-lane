import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Star,
  X,
  ShoppingCart,
  Heart,
  GitCompare,
  ArrowLeft,
  Check,
  Minus,
} from "lucide-react";
import { useCompare } from "@/contexts/CompareContext";
import { useCart } from "@/contexts/CartContext";
import { cn } from "@/lib/utils";

export default function Compare() {
  const { compareList, removeFromCompare, clearCompare } = useCompare();
  const { addToCart } = useCart();

  if (compareList.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
        <div className="container mx-auto px-4 py-16">
          <div className="text-center max-w-md mx-auto">
            <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-muted flex items-center justify-center">
              <GitCompare className="h-12 w-12 text-muted-foreground" />
            </div>
            <h1 className="text-3xl font-display font-bold mb-4">
              No Products to Compare
            </h1>
            <p className="text-muted-foreground mb-8">
              Add products to compare by clicking the compare button on product cards.
            </p>
            <Link to="/products">
              <Button className="gold-gradient text-white">
                Browse Products
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const specs = [
    { label: "Price", key: "price", format: (v: number) => `$${v.toFixed(2)}` },
    { label: "Original Price", key: "originalPrice", format: (v: number | null) => v ? `$${v.toFixed(2)}` : "-" },
    { label: "Brand", key: "brand" },
    { label: "Category", key: "category" },
    { label: "Subcategory", key: "subcategory" },
    { label: "Rating", key: "rating", format: (v: number) => `${v} / 5` },
    { label: "Reviews", key: "reviewCount", format: (v: number) => v.toLocaleString() },
    { label: "Stock", key: "stock", format: (v: number) => v > 0 ? `${v} available` : "Out of stock" },
    { label: "Units Sold", key: "sold", format: (v: number) => v.toLocaleString() },
    { label: "Listed Date", key: "createdAt" },
  ];

  const getHighestValue = (key: string, isHigherBetter: boolean = true) => {
    const values = compareList.map((p) => {
      const value = p[key as keyof typeof p];
      return typeof value === "number" ? value : 0;
    });
    return isHigherBetter ? Math.max(...values) : Math.min(...values);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-4 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Products
            </Link>
            <h1 className="text-3xl font-display font-bold">
              Compare Products
            </h1>
            <p className="text-muted-foreground">
              Comparing {compareList.length} products side by side
            </p>
          </div>
          <Button variant="outline" onClick={clearCompare}>
            Clear All
          </Button>
        </div>

        {/* Comparison Table */}
        <div className="overflow-x-auto">
          <div className="min-w-[800px]">
            {/* Product Headers */}
            <div className="grid gap-4 mb-6" style={{ gridTemplateColumns: `200px repeat(${compareList.length}, 1fr)` }}>
              <div className="p-4 glass rounded-xl">
                <span className="font-semibold text-muted-foreground">Products</span>
              </div>
              {compareList.map((product) => (
                <div key={product.id} className="p-4 glass rounded-xl relative group">
                  {/* Remove Button */}
                  <button
                    onClick={() => removeFromCompare(product.id)}
                    className="absolute top-2 right-2 h-8 w-8 rounded-full bg-background border border-border flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-destructive hover:text-destructive-foreground hover:border-destructive"
                  >
                    <X className="h-4 w-4" />
                  </button>

                  {/* Product Image */}
                  <Link to={`/product/${product.id}`}>
                    <div className="aspect-square rounded-lg overflow-hidden mb-4 bg-muted">
                      <img
                        src={product.images[0]}
                        alt={product.title}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  </Link>

                  {/* Product Title */}
                  <Link to={`/product/${product.id}`}>
                    <h3 className="font-semibold mb-2 hover:text-accent transition-colors line-clamp-2">
                      {product.title}
                    </h3>
                  </Link>

                  {/* Tags */}
                  {product.tags && product.tags.length > 0 && (
                    <div className="flex gap-1 mb-3 flex-wrap">
                      {product.tags.map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-xs capitalize">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex gap-2 mt-4">
                    <Button
                      size="sm"
                      className="flex-1 gold-gradient text-white"
                      onClick={() =>
                        addToCart({
                          id: product.id,
                          title: product.title,
                          price: product.price,
                          image: product.images[0],
                        })
                      }
                    >
                      <ShoppingCart className="h-4 w-4 mr-1" />
                      Add
                    </Button>
                    <Button size="sm" variant="outline" className="px-3">
                      <Heart className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>

            {/* Specs Rows */}
            <div className="space-y-2">
              {specs.map((spec, idx) => {
                const highestRating = spec.key === "rating" ? getHighestValue("rating") : null;
                const lowestPrice = spec.key === "price" ? getHighestValue("price", false) : null;

                return (
                  <div
                    key={spec.key}
                    className={cn(
                      "grid gap-4 rounded-xl",
                      idx % 2 === 0 ? "bg-muted/30" : ""
                    )}
                    style={{ gridTemplateColumns: `200px repeat(${compareList.length}, 1fr)` }}
                  >
                    {/* Spec Label */}
                    <div className="p-4 font-medium text-muted-foreground">
                      {spec.label}
                    </div>

                    {/* Spec Values */}
                    {compareList.map((product) => {
                      const value = product[spec.key as keyof typeof product];
                      const displayValue = spec.format
                        ? spec.format(value as never)
                        : value ?? "-";

                      // Highlight best values
                      const isBestRating = spec.key === "rating" && value === highestRating;
                      const isBestPrice = spec.key === "price" && value === lowestPrice;
                      const isBest = isBestRating || isBestPrice;

                      return (
                        <div
                          key={`${product.id}-${spec.key}`}
                          className={cn(
                            "p-4 flex items-center gap-2",
                            isBest && "text-accent font-semibold"
                          )}
                        >
                          {spec.key === "rating" && (
                            <div className="flex items-center gap-1">
                              {Array.from({ length: 5 }).map((_, i) => (
                                <Star
                                  key={i}
                                  className={cn(
                                    "h-4 w-4",
                                    i < Math.floor(value as number)
                                      ? "fill-accent text-accent"
                                      : "fill-muted text-muted"
                                  )}
                                />
                              ))}
                              <span className="ml-1">{displayValue}</span>
                            </div>
                          )}
                          {spec.key === "stock" && (
                            <div className="flex items-center gap-2">
                              {(value as number) > 0 ? (
                                <>
                                  <Check className="h-4 w-4 text-green-500" />
                                  <span className="text-green-600">{displayValue}</span>
                                </>
                              ) : (
                                <>
                                  <Minus className="h-4 w-4 text-destructive" />
                                  <span className="text-destructive">{displayValue}</span>
                                </>
                              )}
                            </div>
                          )}
                          {spec.key !== "rating" && spec.key !== "stock" && (
                            <span>{displayValue}</span>
                          )}
                          {isBest && (
                            <Badge className="bg-accent/10 text-accent text-xs ml-auto">
                              Best
                            </Badge>
                          )}
                        </div>
                      );
                    })}
                  </div>
                );
              })}

              {/* Description Row */}
              <div
                className="grid gap-4 rounded-xl bg-muted/30"
                style={{ gridTemplateColumns: `200px repeat(${compareList.length}, 1fr)` }}
              >
                <div className="p-4 font-medium text-muted-foreground">
                  Description
                </div>
                {compareList.map((product) => (
                  <div key={`${product.id}-desc`} className="p-4">
                    <p className="text-sm text-muted-foreground line-clamp-4">
                      {product.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
