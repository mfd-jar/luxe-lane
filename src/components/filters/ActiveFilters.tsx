import { X } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface ActiveFiltersProps {
  selectedCategories: string[];
  selectedBrands: string[];
  selectedRatings: number[];
  priceRange: number[];
  maxPrice: number;
  onlyOnSale: boolean;
  onRemoveCategory: (category: string) => void;
  onRemoveBrand: (brand: string) => void;
  onRemoveRating: (rating: number) => void;
  onResetPrice: () => void;
  onRemoveSale: () => void;
  onClearAll: () => void;
}

export function ActiveFilters({
  selectedCategories,
  selectedBrands,
  selectedRatings,
  priceRange,
  maxPrice,
  onlyOnSale,
  onRemoveCategory,
  onRemoveBrand,
  onRemoveRating,
  onResetPrice,
  onRemoveSale,
  onClearAll,
}: ActiveFiltersProps) {
  const hasActiveFilters =
    selectedCategories.length > 0 ||
    selectedBrands.length > 0 ||
    selectedRatings.length > 0 ||
    priceRange[0] > 0 ||
    priceRange[1] < maxPrice ||
    onlyOnSale;

  if (!hasActiveFilters) return null;

  return (
    <div className="flex flex-wrap items-center gap-2 p-4 glass rounded-xl mb-6 animate-fade-in">
      <span className="text-sm font-medium text-muted-foreground mr-2">Active Filters:</span>
      
      {onlyOnSale && (
        <Badge
          variant="secondary"
          className="flex items-center gap-1 pr-1 hover:bg-secondary/80 cursor-pointer transition-colors"
          onClick={onRemoveSale}
        >
          On Sale
          <X className="h-3 w-3 ml-1" />
        </Badge>
      )}

      {selectedCategories.map((category) => (
        <Badge
          key={category}
          variant="secondary"
          className="flex items-center gap-1 pr-1 hover:bg-secondary/80 cursor-pointer transition-colors"
          onClick={() => onRemoveCategory(category)}
        >
          {category}
          <X className="h-3 w-3 ml-1" />
        </Badge>
      ))}

      {selectedBrands.map((brand) => (
        <Badge
          key={brand}
          variant="secondary"
          className="flex items-center gap-1 pr-1 hover:bg-secondary/80 cursor-pointer transition-colors"
          onClick={() => onRemoveBrand(brand)}
        >
          {brand}
          <X className="h-3 w-3 ml-1" />
        </Badge>
      ))}

      {selectedRatings.map((rating) => (
        <Badge
          key={rating}
          variant="secondary"
          className="flex items-center gap-1 pr-1 hover:bg-secondary/80 cursor-pointer transition-colors"
          onClick={() => onRemoveRating(rating)}
        >
          {rating}+ Stars
          <X className="h-3 w-3 ml-1" />
        </Badge>
      ))}

      {(priceRange[0] > 0 || priceRange[1] < maxPrice) && (
        <Badge
          variant="secondary"
          className="flex items-center gap-1 pr-1 hover:bg-secondary/80 cursor-pointer transition-colors"
          onClick={onResetPrice}
        >
          ${priceRange[0]} - ${priceRange[1]}
          <X className="h-3 w-3 ml-1" />
        </Badge>
      )}

      <button
        onClick={onClearAll}
        className="text-sm text-accent hover:text-accent/80 underline ml-2 transition-colors"
      >
        Clear All
      </button>
    </div>
  );
}
