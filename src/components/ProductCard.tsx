import { Link } from "react-router-dom";
import { ShoppingCart, Heart, Star, Eye, GitCompare, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { useCart } from "@/contexts/CartContext";
import { useCompare } from "@/contexts/CompareContext";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  id: string;
  title: string;
  description?: string;
  price: number;
  originalPrice?: number | null;
  image: string;
  images?: string[];
  rating: number;
  reviewCount: number;
  tags?: string[];
  category?: string;
  subcategory?: string;
  brand?: string;
  stock?: number;
  sold?: number;
  createdAt?: string;
  viewMode?: "grid" | "large" | "list";
  onQuickView?: () => void;
}

export function ProductCard({
  id,
  title,
  description = "",
  price,
  originalPrice,
  image,
  images = [],
  rating,
  reviewCount,
  tags,
  category = "",
  subcategory = "",
  brand = "",
  stock = 0,
  sold = 0,
  createdAt = "",
  viewMode = "grid",
  onQuickView,
}: ProductCardProps) {
  const { addToCart } = useCart();
  const { addToCompare, removeFromCompare, isInCompare, maxCompareItems, compareList } = useCompare();
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const inCompare = isInCompare(id);
  const canAddToCompare = compareList.length < maxCompareItems;

  const handleToggleCompare = (e: React.MouseEvent) => {
    e.preventDefault();
    const product = {
      id,
      title,
      description,
      price,
      originalPrice,
      images: images.length > 0 ? images : [image],
      category,
      subcategory,
      brand,
      stock,
      rating,
      reviewCount,
      tags,
      sold,
      createdAt,
    };
    if (inCompare) {
      removeFromCompare(id);
    } else if (canAddToCompare) {
      addToCompare(product);
    }
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart({ id, title, price, image });
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsWishlisted(!isWishlisted);
  };

  const discount = originalPrice
    ? Math.round(((originalPrice - price) / originalPrice) * 100)
    : 0;

  // List View Layout
  if (viewMode === "list") {
    return (
      <Link to={`/product/${id}`} className="group">
        <div className="bg-card rounded-xl overflow-hidden hover-lift transition-all duration-300 flex gap-6 p-4">
          {/* Image */}
          <div className="relative w-48 h-48 flex-shrink-0 overflow-hidden rounded-lg">
            {!imageLoaded && (
              <div className="absolute inset-0 bg-muted animate-pulse" />
            )}
            <img
              src={image}
              alt={title}
              className={cn(
                "w-full h-full object-cover group-hover:scale-110 transition-transform duration-500",
                !imageLoaded && "opacity-0"
              )}
              onLoad={() => setImageLoaded(true)}
            />
            {discount > 0 && (
              <Badge className="absolute top-2 left-2 bg-destructive text-destructive-foreground">
                -{discount}%
              </Badge>
            )}
          </div>

          {/* Content */}
          <div className="flex-1 flex flex-col justify-between py-2">
            <div>
              {/* Tags */}
              {tags && tags.length > 0 && (
                <div className="flex gap-2 mb-2">
                  {tags.map((tag) => (
                    <Badge
                      key={tag}
                      variant="secondary"
                      className="text-xs capitalize"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              )}

              <h3 className="text-lg font-semibold mb-2 group-hover:text-accent transition-colors">
                {title}
              </h3>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-3">
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={cn(
                        "h-4 w-4",
                        i < Math.floor(rating)
                          ? "fill-accent text-accent"
                          : "fill-muted text-muted"
                      )}
                    />
                  ))}
                </div>
                <span className="text-sm font-medium">{rating}</span>
                <span className="text-sm text-muted-foreground">
                  ({reviewCount} reviews)
                </span>
              </div>
            </div>

            {/* Price & Actions */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-2xl font-bold">${price.toFixed(2)}</span>
                {originalPrice && (
                  <span className="text-base text-muted-foreground line-through">
                    ${originalPrice.toFixed(2)}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={handleToggleCompare}
                  className={cn(
                    "hover:border-accent",
                    inCompare && "border-accent bg-accent/10"
                  )}
                  disabled={!inCompare && !canAddToCompare}
                >
                  {inCompare ? (
                    <Check className="h-5 w-5 text-accent" />
                  ) : (
                    <GitCompare className="h-5 w-5" />
                  )}
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={handleWishlist}
                  className="hover:border-accent"
                >
                  <Heart
                    className={cn(
                      "h-5 w-5",
                      isWishlisted && "fill-red-500 text-red-500"
                    )}
                  />
                </Button>
                <Button onClick={handleAddToCart} className="gap-2">
                  <ShoppingCart className="h-4 w-4" />
                  Add to Cart
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  // Grid & Large View Layout
  return (
    <Link to={`/product/${id}`} className="group">
      <div className="bg-card rounded-xl overflow-hidden hover-lift transition-all duration-300 h-full flex flex-col">
        {/* Image */}
        <div
          className={cn(
            "relative overflow-hidden",
            viewMode === "large" ? "aspect-[4/3]" : "aspect-square"
          )}
        >
          {!imageLoaded && (
            <div className="absolute inset-0 bg-muted animate-pulse" />
          )}
          <img
            src={image}
            alt={title}
            className={cn(
              "w-full h-full object-cover group-hover:scale-110 transition-transform duration-500",
              !imageLoaded && "opacity-0"
            )}
            onLoad={() => setImageLoaded(true)}
          />

          {/* Discount Badge */}
          {discount > 0 && (
            <Badge className="absolute top-3 left-3 bg-destructive text-destructive-foreground font-bold">
              -{discount}%
            </Badge>
          )}

          {/* Tags - positioned below compare button */}
          {tags && tags.length > 0 && (
            <div className="absolute top-12 left-3 flex gap-2">
              {tags.slice(0, 2).map((tag) => (
                <Badge
                  key={tag}
                  className="bg-accent/90 text-accent-foreground capitalize backdrop-blur-sm"
                >
                  {tag}
                </Badge>
              ))}
            </div>
          )}

          {/* Discount Badge */}
          {discount > 0 && (
            <Badge className="absolute top-3 left-12 bg-destructive text-destructive-foreground font-bold">
              -{discount}%
            </Badge>
          )}

          {/* Wishlist Button */}
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-3 right-3 bg-background/80 backdrop-blur hover:bg-background shadow-sm"
            onClick={handleWishlist}
          >
            <Heart
              className={cn(
                "h-5 w-5 transition-colors",
                isWishlisted ? "fill-red-500 text-red-500" : "text-foreground"
              )}
            />
          </Button>

          {/* Compare Checkbox */}
          <button
            onClick={handleToggleCompare}
            disabled={!inCompare && !canAddToCompare}
            className={cn(
              "absolute top-3 left-3 h-8 w-8 rounded-lg flex items-center justify-center transition-all z-10",
              inCompare
                ? "bg-accent text-accent-foreground"
                : "bg-background/80 backdrop-blur hover:bg-background text-foreground",
              !inCompare && !canAddToCompare && "opacity-50 cursor-not-allowed"
            )}
          >
            {inCompare ? (
              <Check className="h-4 w-4" />
            ) : (
              <GitCompare className="h-4 w-4" />
            )}
          </button>

          {/* Hover Actions */}
          <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
            <div className="flex gap-2">
              <Button
                className="flex-1 bg-background text-foreground hover:bg-background/90"
                onClick={handleAddToCart}
              >
                <ShoppingCart className="h-4 w-4 mr-2" />
                Add to Cart
              </Button>
              <Button
                variant="secondary"
                size="icon"
                className="bg-background/80 hover:bg-background"
                onClick={(e) => {
                  e.preventDefault();
                  onQuickView?.();
                }}
              >
                <Eye className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-4 flex-1 flex flex-col">
          <h3
            className={cn(
              "font-semibold mb-2 line-clamp-2 group-hover:text-accent transition-colors",
              viewMode === "large" ? "text-lg" : "text-base"
            )}
          >
            {title}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-3">
            <div className="flex items-center gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={cn(
                    "h-3.5 w-3.5",
                    i < Math.floor(rating)
                      ? "fill-accent text-accent"
                      : "fill-muted text-muted"
                  )}
                />
              ))}
            </div>
            <span className="text-sm font-medium">{rating}</span>
            <span className="text-sm text-muted-foreground">({reviewCount})</span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-2 mt-auto">
            <span
              className={cn(
                "font-bold",
                viewMode === "large" ? "text-2xl" : "text-xl"
              )}
            >
              ${price.toFixed(2)}
            </span>
            {originalPrice && (
              <span className="text-sm text-muted-foreground line-through">
                ${originalPrice.toFixed(2)}
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
