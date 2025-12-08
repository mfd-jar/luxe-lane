import { useState } from "react";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Star, ChevronDown, ChevronUp, X, Percent } from "lucide-react";
import { cn } from "@/lib/utils";

interface FilterSection {
  title: string;
  isOpen: boolean;
}

interface ProductFiltersProps {
  categories: { id: string; name: string; productCount: number }[];
  brands: string[];
  selectedCategories: string[];
  selectedBrands: string[];
  selectedRatings: number[];
  priceRange: number[];
  maxPrice: number;
  onlyOnSale: boolean;
  onCategoryChange: (category: string) => void;
  onBrandChange: (brand: string) => void;
  onRatingChange: (rating: number) => void;
  onPriceChange: (range: number[]) => void;
  onSaleChange: (onSale: boolean) => void;
  onReset: () => void;
  activeFiltersCount: number;
}

export function ProductFilters({
  categories,
  brands,
  selectedCategories,
  selectedBrands,
  selectedRatings,
  priceRange,
  maxPrice,
  onlyOnSale,
  onCategoryChange,
  onBrandChange,
  onRatingChange,
  onPriceChange,
  onSaleChange,
  onReset,
  activeFiltersCount,
}: ProductFiltersProps) {
  const [sections, setSections] = useState<Record<string, boolean>>({
    categories: true,
    price: true,
    brands: true,
    rating: true,
    deals: true,
  });

  const [minPriceInput, setMinPriceInput] = useState(priceRange[0].toString());
  const [maxPriceInput, setMaxPriceInput] = useState(priceRange[1].toString());

  const toggleSection = (section: string) => {
    setSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  const handlePriceInputBlur = () => {
    const min = Math.max(0, parseInt(minPriceInput) || 0);
    const max = Math.min(maxPrice, parseInt(maxPriceInput) || maxPrice);
    onPriceChange([Math.min(min, max), Math.max(min, max)]);
  };

  const ratings = [4, 3, 2, 1];

  return (
    <div className="space-y-1">
      {/* Active Filters Count */}
      {activeFiltersCount > 0 && (
        <div className="flex items-center justify-between p-4 bg-accent/10 rounded-xl mb-4">
          <span className="text-sm font-medium">
            {activeFiltersCount} filter{activeFiltersCount > 1 ? "s" : ""} active
          </span>
          <Button
            variant="ghost"
            size="sm"
            onClick={onReset}
            className="text-accent hover:text-accent/80 h-auto p-1"
          >
            <X className="h-4 w-4 mr-1" />
            Clear all
          </Button>
        </div>
      )}

      {/* Deals & Discounts */}
      <div className="glass rounded-xl overflow-hidden">
        <button
          onClick={() => toggleSection("deals")}
          className="flex items-center justify-between w-full p-4 hover:bg-muted/50 transition-colors"
        >
          <span className="font-semibold flex items-center gap-2">
            <Percent className="h-4 w-4 text-accent" />
            Deals & Discounts
          </span>
          {sections.deals ? (
            <ChevronUp className="h-4 w-4" />
          ) : (
            <ChevronDown className="h-4 w-4" />
          )}
        </button>
        {sections.deals && (
          <div className="px-4 pb-4 animate-fade-in">
            <label className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted/50 cursor-pointer transition-colors">
              <Checkbox
                checked={onlyOnSale}
                onCheckedChange={() => onSaleChange(!onlyOnSale)}
              />
              <span className="text-sm flex items-center gap-2">
                On Sale
                <Badge variant="destructive" className="text-[10px] px-1.5 py-0">
                  SAVE
                </Badge>
              </span>
            </label>
          </div>
        )}
      </div>

      {/* Categories */}
      <div className="glass rounded-xl overflow-hidden">
        <button
          onClick={() => toggleSection("categories")}
          className="flex items-center justify-between w-full p-4 hover:bg-muted/50 transition-colors"
        >
          <span className="font-semibold">Categories</span>
          {sections.categories ? (
            <ChevronUp className="h-4 w-4" />
          ) : (
            <ChevronDown className="h-4 w-4" />
          )}
        </button>
        {sections.categories && (
          <div className="px-4 pb-4 space-y-1 animate-fade-in max-h-[200px] overflow-y-auto">
            {categories.map((cat) => (
              <label
                key={cat.id}
                className="flex items-center justify-between p-2 rounded-lg hover:bg-muted/50 cursor-pointer transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Checkbox
                    checked={selectedCategories.includes(cat.name)}
                    onCheckedChange={() => onCategoryChange(cat.name)}
                  />
                  <span className="text-sm">{cat.name}</span>
                </div>
                <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
                  {cat.productCount}
                </span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Price Range */}
      <div className="glass rounded-xl overflow-hidden">
        <button
          onClick={() => toggleSection("price")}
          className="flex items-center justify-between w-full p-4 hover:bg-muted/50 transition-colors"
        >
          <span className="font-semibold">Price Range</span>
          {sections.price ? (
            <ChevronUp className="h-4 w-4" />
          ) : (
            <ChevronDown className="h-4 w-4" />
          )}
        </button>
        {sections.price && (
          <div className="px-4 pb-4 space-y-4 animate-fade-in">
            <Slider
              value={priceRange}
              onValueChange={onPriceChange}
              max={maxPrice}
              step={10}
              className="py-2"
            />
            <div className="flex items-center gap-2">
              <div className="flex-1">
                <label className="text-xs text-muted-foreground mb-1 block">Min</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">$</span>
                  <Input
                    type="number"
                    value={minPriceInput}
                    onChange={(e) => setMinPriceInput(e.target.value)}
                    onBlur={handlePriceInputBlur}
                    className="pl-6 h-9"
                  />
                </div>
              </div>
              <span className="text-muted-foreground mt-5">—</span>
              <div className="flex-1">
                <label className="text-xs text-muted-foreground mb-1 block">Max</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">$</span>
                  <Input
                    type="number"
                    value={maxPriceInput}
                    onChange={(e) => setMaxPriceInput(e.target.value)}
                    onBlur={handlePriceInputBlur}
                    className="pl-6 h-9"
                  />
                </div>
              </div>
            </div>
            {/* Quick Price Ranges */}
            <div className="flex flex-wrap gap-2">
              {[
                { label: "Under $100", range: [0, 100] },
                { label: "$100-$300", range: [100, 300] },
                { label: "$300-$500", range: [300, 500] },
                { label: "$500+", range: [500, maxPrice] },
              ].map((preset) => (
                <button
                  key={preset.label}
                  onClick={() => {
                    onPriceChange(preset.range);
                    setMinPriceInput(preset.range[0].toString());
                    setMaxPriceInput(preset.range[1].toString());
                  }}
                  className={cn(
                    "text-xs px-3 py-1.5 rounded-full border transition-colors",
                    priceRange[0] === preset.range[0] && priceRange[1] === preset.range[1]
                      ? "bg-accent text-accent-foreground border-accent"
                      : "hover:bg-muted border-border"
                  )}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Brands */}
      <div className="glass rounded-xl overflow-hidden">
        <button
          onClick={() => toggleSection("brands")}
          className="flex items-center justify-between w-full p-4 hover:bg-muted/50 transition-colors"
        >
          <span className="font-semibold">Brands</span>
          {sections.brands ? (
            <ChevronUp className="h-4 w-4" />
          ) : (
            <ChevronDown className="h-4 w-4" />
          )}
        </button>
        {sections.brands && (
          <div className="px-4 pb-4 space-y-1 animate-fade-in max-h-[200px] overflow-y-auto">
            {brands.map((brand) => (
              <label
                key={brand}
                className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50 cursor-pointer transition-colors"
              >
                <Checkbox
                  checked={selectedBrands.includes(brand)}
                  onCheckedChange={() => onBrandChange(brand)}
                />
                <span className="text-sm">{brand}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Customer Rating */}
      <div className="glass rounded-xl overflow-hidden">
        <button
          onClick={() => toggleSection("rating")}
          className="flex items-center justify-between w-full p-4 hover:bg-muted/50 transition-colors"
        >
          <span className="font-semibold">Customer Rating</span>
          {sections.rating ? (
            <ChevronUp className="h-4 w-4" />
          ) : (
            <ChevronDown className="h-4 w-4" />
          )}
        </button>
        {sections.rating && (
          <div className="px-4 pb-4 space-y-1 animate-fade-in">
            {ratings.map((rating) => (
              <label
                key={rating}
                className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50 cursor-pointer transition-colors"
              >
                <Checkbox
                  checked={selectedRatings.includes(rating)}
                  onCheckedChange={() => onRatingChange(rating)}
                />
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={cn(
                        "h-4 w-4",
                        i < rating
                          ? "fill-accent text-accent"
                          : "fill-muted text-muted"
                      )}
                    />
                  ))}
                  <span className="text-sm text-muted-foreground ml-1">& Up</span>
                </div>
              </label>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
