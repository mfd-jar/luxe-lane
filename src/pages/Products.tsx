import { useState, useMemo } from "react";
import { ProductCard } from "@/components/ProductCard";
import { ProductFilters } from "@/components/filters/ProductFilters";
import { ActiveFilters } from "@/components/filters/ActiveFilters";
import { Pagination } from "@/components/Pagination";
import { QuickViewModal } from "@/components/QuickViewModal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  SlidersHorizontal,
  Search,
  Grid3X3,
  LayoutGrid,
  List,
  TrendingUp,
  Sparkles,
  Clock,
  DollarSign,
  Star,
  Package,
} from "lucide-react";
import products from "@/data/products.json";
import categories from "@/data/categories.json";
import { cn } from "@/lib/utils";

type Product = (typeof products)[0];

type ViewMode = "grid" | "large" | "list";
type SortOption = "featured" | "newest" | "price-low" | "price-high" | "rating" | "popularity" | "bestseller";

export default function Products() {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedRatings, setSelectedRatings] = useState<number[]>([]);
  const [priceRange, setPriceRange] = useState([0, 1500]);
  const [onlyOnSale, setOnlyOnSale] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [searchQuery, setSearchQuery] = useState("");
  const [showFilters, setShowFilters] = useState(true);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  
  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(12);
  
  // Quick view state
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const maxPrice = 1500;

  // Extract unique brands from products
  const brands = useMemo(() => {
    const brandSet = new Set(products.map((p) => p.brand));
    return Array.from(brandSet).sort();
  }, []);

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let filtered = [...products];

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.title.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query) ||
          p.brand.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query)
      );
    }

    // Category filter
    if (selectedCategories.length > 0) {
      filtered = filtered.filter((p) => selectedCategories.includes(p.category));
    }

    // Brand filter
    if (selectedBrands.length > 0) {
      filtered = filtered.filter((p) => selectedBrands.includes(p.brand));
    }

    // Rating filter
    if (selectedRatings.length > 0) {
      const minRating = Math.min(...selectedRatings);
      filtered = filtered.filter((p) => p.rating >= minRating);
    }

    // Price filter
    filtered = filtered.filter(
      (p) => p.price >= priceRange[0] && p.price <= priceRange[1]
    );

    // Sale filter
    if (onlyOnSale) {
      filtered = filtered.filter((p) => p.originalPrice !== null);
    }

    // Sort
    switch (sortBy) {
      case "newest":
        filtered.sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        break;
      case "price-low":
        filtered.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        filtered.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case "popularity":
        filtered.sort((a, b) => b.reviewCount - a.reviewCount);
        break;
      case "bestseller":
        filtered.sort((a, b) => b.sold - a.sold);
        break;
      default:
        filtered.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }

    return filtered;
  }, [
    selectedCategories,
    selectedBrands,
    selectedRatings,
    priceRange,
    onlyOnSale,
    sortBy,
    searchQuery,
  ]);

  // Paginated products
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredProducts.slice(start, start + itemsPerPage);
  }, [filteredProducts, currentPage, itemsPerPage]);

  // Reset to page 1 when filters change
  const handleFilterChange = () => {
    setCurrentPage(1);
  };

  const toggleCategory = (category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
    handleFilterChange();
  };

  const toggleBrand = (brand: string) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
    handleFilterChange();
  };

  const toggleRating = (rating: number) => {
    setSelectedRatings((prev) =>
      prev.includes(rating)
        ? prev.filter((r) => r !== rating)
        : [...prev, rating]
    );
    handleFilterChange();
  };

  const resetFilters = () => {
    setSelectedCategories([]);
    setSelectedBrands([]);
    setSelectedRatings([]);
    setPriceRange([0, maxPrice]);
    setOnlyOnSale(false);
    setSearchQuery("");
    handleFilterChange();
  };

  const handleItemsPerPageChange = (items: number) => {
    setItemsPerPage(items);
    setCurrentPage(1);
  };

  const activeFiltersCount =
    selectedCategories.length +
    selectedBrands.length +
    selectedRatings.length +
    (priceRange[0] > 0 || priceRange[1] < maxPrice ? 1 : 0) +
    (onlyOnSale ? 1 : 0);

  const sortOptions: { value: SortOption; label: string; icon: React.ReactNode }[] = [
    { value: "featured", label: "Featured", icon: <Sparkles className="h-4 w-4" /> },
    { value: "newest", label: "Newest Arrivals", icon: <Clock className="h-4 w-4" /> },
    { value: "bestseller", label: "Best Sellers", icon: <TrendingUp className="h-4 w-4" /> },
    { value: "popularity", label: "Most Popular", icon: <Star className="h-4 w-4" /> },
    { value: "price-low", label: "Price: Low to High", icon: <DollarSign className="h-4 w-4" /> },
    { value: "price-high", label: "Price: High to Low", icon: <DollarSign className="h-4 w-4" /> },
    { value: "rating", label: "Highest Rated", icon: <Star className="h-4 w-4" /> },
  ];

  const FiltersContent = (
    <ProductFilters
      categories={categories}
      brands={brands}
      selectedCategories={selectedCategories}
      selectedBrands={selectedBrands}
      selectedRatings={selectedRatings}
      priceRange={priceRange}
      maxPrice={maxPrice}
      onlyOnSale={onlyOnSale}
      onCategoryChange={toggleCategory}
      onBrandChange={toggleBrand}
      onRatingChange={toggleRating}
      onPriceChange={setPriceRange}
      onSaleChange={setOnlyOnSale}
      onReset={resetFilters}
      activeFiltersCount={activeFiltersCount}
    />
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-display font-bold mb-2 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
            All Products
          </h1>
          <p className="text-muted-foreground">
            Discover our curated collection of {products.length} premium items
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search products, brands, categories..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-12 h-12 text-base glass border-border/50 focus:border-accent"
          />
          {searchQuery && (
            <Button
              variant="ghost"
              size="sm"
              className="absolute right-2 top-1/2 -translate-y-1/2"
              onClick={() => setSearchQuery("")}
            >
              Clear
            </Button>
          )}
        </div>

        {/* Active Filters */}
        <ActiveFilters
          selectedCategories={selectedCategories}
          selectedBrands={selectedBrands}
          selectedRatings={selectedRatings}
          priceRange={priceRange}
          maxPrice={maxPrice}
          onlyOnSale={onlyOnSale}
          onRemoveCategory={toggleCategory}
          onRemoveBrand={toggleBrand}
          onRemoveRating={toggleRating}
          onResetPrice={() => setPriceRange([0, maxPrice])}
          onRemoveSale={() => setOnlyOnSale(false)}
          onClearAll={resetFilters}
        />

        <div className="flex gap-8">
          {/* Desktop Filters Sidebar */}
          {showFilters && (
            <div className="hidden lg:block w-72 flex-shrink-0 space-y-4 animate-fade-in">
              {FiltersContent}
            </div>
          )}

          {/* Products Section */}
          <div className="flex-1">
            {/* Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6 p-4 glass rounded-xl">
              <div className="flex items-center gap-3">
                {/* Mobile Filter Button */}
                <Sheet open={mobileFiltersOpen} onOpenChange={setMobileFiltersOpen}>
                  <SheetTrigger asChild>
                    <Button variant="outline" size="sm" className="lg:hidden">
                      <SlidersHorizontal className="h-4 w-4 mr-2" />
                      Filters
                      {activeFiltersCount > 0 && (
                        <span className="ml-2 h-5 w-5 rounded-full bg-accent text-accent-foreground text-xs flex items-center justify-center">
                          {activeFiltersCount}
                        </span>
                      )}
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="left" className="w-80 overflow-y-auto">
                    <SheetHeader>
                      <SheetTitle>Filters</SheetTitle>
                    </SheetHeader>
                    <div className="mt-6">{FiltersContent}</div>
                  </SheetContent>
                </Sheet>

                {/* Desktop Toggle Filters */}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowFilters(!showFilters)}
                  className="hidden lg:flex"
                >
                  <SlidersHorizontal className="h-4 w-4 mr-2" />
                  {showFilters ? "Hide" : "Show"} Filters
                </Button>

                {/* Results Count */}
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Package className="h-4 w-4" />
                  <span>
                    <strong className="text-foreground">{filteredProducts.length}</strong> products
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                {/* View Mode Toggle */}
                <div className="hidden sm:flex items-center gap-1 p-1 glass rounded-lg">
                  <Button
                    variant={viewMode === "grid" ? "secondary" : "ghost"}
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => setViewMode("grid")}
                  >
                    <Grid3X3 className="h-4 w-4" />
                  </Button>
                  <Button
                    variant={viewMode === "large" ? "secondary" : "ghost"}
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => setViewMode("large")}
                  >
                    <LayoutGrid className="h-4 w-4" />
                  </Button>
                  <Button
                    variant={viewMode === "list" ? "secondary" : "ghost"}
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => setViewMode("list")}
                  >
                    <List className="h-4 w-4" />
                  </Button>
                </div>

                {/* Sort Dropdown */}
                <Select value={sortBy} onValueChange={(v) => setSortBy(v as SortOption)}>
                  <SelectTrigger className="w-[180px] glass">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-background border shadow-lg">
                    {sortOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        <div className="flex items-center gap-2">
                          {option.icon}
                          {option.label}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Products Grid */}
            <div
              className={cn(
                "grid gap-6 animate-fade-in",
                viewMode === "grid" && "grid-cols-1 sm:grid-cols-2 xl:grid-cols-3",
                viewMode === "large" && "grid-cols-1 sm:grid-cols-2",
                viewMode === "list" && "grid-cols-1"
              )}
            >
              {paginatedProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  id={product.id}
                  title={product.title}
                  description={product.description}
                  price={product.price}
                  originalPrice={product.originalPrice}
                  image={product.images[0]}
                  images={product.images}
                  rating={product.rating}
                  reviewCount={product.reviewCount}
                  tags={product.tags}
                  category={product.category}
                  subcategory={product.subcategory}
                  brand={product.brand}
                  stock={product.stock}
                  sold={product.sold}
                  createdAt={product.createdAt}
                  viewMode={viewMode}
                  onQuickView={() => setQuickViewProduct(product)}
                />
              ))}
            </div>

            {/* Pagination */}
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              totalItems={filteredProducts.length}
              itemsPerPage={itemsPerPage}
              onPageChange={setCurrentPage}
              onItemsPerPageChange={handleItemsPerPageChange}
            />

            {/* Empty State */}
            {filteredProducts.length === 0 && (
              <div className="text-center py-16 glass rounded-xl animate-fade-in">
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-muted flex items-center justify-center">
                  <Package className="h-10 w-10 text-muted-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-2">No products found</h3>
                <p className="text-muted-foreground mb-6">
                  Try adjusting your filters or search query
                </p>
                <Button onClick={resetFilters} className="gold-gradient text-white">
                  Clear All Filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Quick View Modal */}
      <QuickViewModal
        product={quickViewProduct}
        isOpen={!!quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
}
