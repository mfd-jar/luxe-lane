import { Link } from "react-router-dom";
import { ArrowRight, TrendingUp } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import categories from "@/data/categories.json";
import products from "@/data/products.json";

const categoryImages: Record<string, string> = {
  electronics: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=600",
  fashion: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=600",
  home: "https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=600",
  sports: "https://images.unsplash.com/photo-1461896836934- voices-podcast?w=600",
  beauty: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600",
  books: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=600",
};

export default function Categories() {
  const getCategoryProductCount = (slug: string) => {
    return products.filter(p => p.category === slug).length;
  };

  const getTrendingCategories = () => {
    return categories.slice(0, 3);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="luxury-gradient text-primary-foreground py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Shop by Category
          </h1>
          <p className="text-lg opacity-80 max-w-2xl mx-auto">
            Explore our curated collections and find exactly what you're looking for
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        {/* Trending Categories */}
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-6">
            <TrendingUp className="h-5 w-5 text-accent" />
            <h2 className="text-2xl font-display font-bold">Trending Now</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {getTrendingCategories().map((category) => (
              <Link
                key={category.id}
                to={`/products?category=${category.slug}`}
                className="group relative h-64 rounded-2xl overflow-hidden hover-lift"
              >
                <img
                  src={categoryImages[category.slug] || "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600"}
                  alt={category.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <Badge className="gold-gradient text-primary-foreground mb-2">Trending</Badge>
                  <h3 className="text-2xl font-display font-bold text-white mb-1">
                    {category.name}
                  </h3>
                  <p className="text-white/70">{getCategoryProductCount(category.slug)} products</p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* All Categories Grid */}
        <div>
          <h2 className="text-2xl font-display font-bold mb-6">All Categories</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category) => (
              <Link
                key={category.id}
                to={`/products?category=${category.slug}`}
                className="group glass rounded-xl p-6 flex items-center gap-4 hover-lift"
              >
                <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                  <img
                    src={categoryImages[category.slug] || "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=200"}
                    alt={category.name}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {getCategoryProductCount(category.slug)} products
                  </p>
                </div>
                <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
              </Link>
            ))}
          </div>
        </div>

        {/* Category Banner */}
        <div className="mt-12 glass rounded-2xl overflow-hidden">
          <div className="grid md:grid-cols-2">
            <div className="p-8 md:p-12 flex flex-col justify-center">
              <Badge variant="outline" className="w-fit mb-4">New Arrivals</Badge>
              <h2 className="text-3xl font-display font-bold mb-4">
                Discover Our Latest Collections
              </h2>
              <p className="text-muted-foreground mb-6">
                Fresh styles, trending items, and exclusive products just arrived. Be the first to explore.
              </p>
              <Link
                to="/products?sort=newest"
                className="inline-flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all"
              >
                Shop New Arrivals
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="relative h-64 md:h-auto">
              <img
                src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=800"
                alt="New Arrivals"
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
