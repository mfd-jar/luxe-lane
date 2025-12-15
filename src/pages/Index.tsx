import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/ProductCard";
import { RecentlyViewed } from "@/components/RecentlyViewed";
import { QuickViewModal } from "@/components/QuickViewModal";
import { useQuickView } from "@/hooks/useQuickView";
import { ArrowRight, TrendingUp, Shield, Truck, Zap, Tag } from "lucide-react";
import products from "@/data/products.json";
import categories from "@/data/categories.json";
import promotions from "@/data/promotions.json";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { CountdownTimer } from "@/components/CountdownTimer";

export default function Index() {
  const featuredProducts = products.filter(p => p.featured).slice(0, 4);
  const saleProducts = products.filter(p => p.originalPrice).slice(0, 4);
  const { quickViewProduct, isQuickViewOpen, openQuickView, closeQuickView } = useQuickView();
  
  // Flash sale ends in 6 hours from now
  const flashSaleEndTime = new Date(Date.now() + 6 * 60 * 60 * 1000);

  return (
    <div className="min-h-screen">
      {/* Quick View Modal */}
      <QuickViewModal
        product={quickViewProduct}
        isOpen={isQuickViewOpen}
        onClose={closeQuickView}
      />
      {/* Promotional Banners Carousel */}
      <section className="container mx-auto px-4 py-8">
        <Carousel className="w-full">
          <CarouselContent>
            {promotions.map((promo) => (
              <CarouselItem key={promo.id}>
                <Link to={promo.link} className="block group">
                  <div className="relative h-[400px] rounded-2xl overflow-hidden">
                    <img
                      src={promo.image}
                      alt={promo.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent flex items-center">
                      <div className="px-12 text-white max-w-xl">
                        <h2 className="text-5xl font-display font-bold mb-4">{promo.title}</h2>
                        <p className="text-2xl mb-6">{promo.subtitle}</p>
                        <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                          {promo.cta}
                          <ArrowRight className="ml-2 h-5 w-5" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </Link>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="left-4" />
          <CarouselNext className="right-4" />
        </Carousel>
      </section>

      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600')",
          }}
        >
          <div className="absolute inset-0 luxury-gradient opacity-80" />
        </div>
        
        <div className="relative z-10 text-center text-white px-4 animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-display font-bold mb-6">
            Luxury Redefined
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto">
            Discover premium products crafted for those who appreciate the finer things
          </p>
          <div className="flex gap-4 justify-center">
            <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
              <Link to="/products">
                Shop Collection
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
              <Link to="/categories">
                Explore Categories
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 gold-gradient rounded-full flex items-center justify-center">
                <Truck className="h-8 w-8 text-white" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Free Shipping</h3>
              <p className="text-muted-foreground">On orders over $500</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 gold-gradient rounded-full flex items-center justify-center">
                <Shield className="h-8 w-8 text-white" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Secure Payment</h3>
              <p className="text-muted-foreground">100% secure transactions</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 gold-gradient rounded-full flex items-center justify-center">
                <TrendingUp className="h-8 w-8 text-white" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Premium Quality</h3>
              <p className="text-muted-foreground">Curated luxury products</p>
            </div>
          </div>
        </div>
      </section>

      {/* Flash Sales Section */}
      <section className="py-20 bg-gradient-to-b from-destructive/10 to-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 bg-destructive/20 text-destructive px-4 py-2 rounded-full mb-4">
              <Zap className="h-5 w-5" />
              <span className="font-semibold uppercase text-sm">Flash Sale</span>
            </div>
            <h2 className="text-4xl font-display font-bold mb-4">Limited Time Offers</h2>
            <p className="text-muted-foreground text-lg mb-6">Hurry! These deals won't last long</p>
            <CountdownTimer targetDate={flashSaleEndTime} />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {saleProducts.map(product => (
              <ProductCard
                key={product.id}
                id={product.id}
                title={product.title}
                price={product.price}
                originalPrice={product.originalPrice}
                image={product.images[0]}
                images={product.images}
                rating={product.rating}
                reviewCount={product.reviewCount}
                tags={product.tags}
                onQuickView={() => openQuickView(product.id)}
              />
            ))}
          </div>

          <div className="text-center">
            <Button asChild size="lg" variant="destructive">
              <Link to="/products?sale=true">
                View All Flash Sales
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Special Offers Banner */}
      <section className="py-12 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="relative group overflow-hidden rounded-xl p-8 gold-gradient text-white hover-lift cursor-pointer">
              <Tag className="h-12 w-12 mb-4" />
              <h3 className="text-2xl font-bold mb-2">Weekend Sale</h3>
              <p className="text-white/90 mb-4">Extra 20% off on all items</p>
              <span className="text-sm font-semibold">Use code: WEEKEND20</span>
            </div>
            
            <div className="relative group overflow-hidden rounded-xl p-8 bg-gradient-to-br from-primary to-primary/70 text-primary-foreground hover-lift cursor-pointer">
              <Shield className="h-12 w-12 mb-4" />
              <h3 className="text-2xl font-bold mb-2">Member Exclusive</h3>
              <p className="opacity-90 mb-4">Free shipping on orders $200+</p>
              <span className="text-sm font-semibold">Join Now →</span>
            </div>
            
            <div className="relative group overflow-hidden rounded-xl p-8 bg-gradient-to-br from-secondary to-secondary/70 text-secondary-foreground hover-lift cursor-pointer">
              <TrendingUp className="h-12 w-12 mb-4" />
              <h3 className="text-2xl font-bold mb-2">Bundle & Save</h3>
              <p className="opacity-90 mb-4">Buy 3 items, get 15% off</p>
              <span className="text-sm font-semibold">Shop Bundles →</span>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-display font-bold mb-4">Shop by Category</h2>
            <p className="text-muted-foreground text-lg">Explore our curated collections</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map(category => (
              <Link
                key={category.id}
                to={`/products?category=${category.slug}`}
                className="group relative h-80 rounded-xl overflow-hidden hover-lift"
              >
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-6">
                  <div className="text-white">
                    <h3 className="text-2xl font-semibold mb-1">{category.name}</h3>
                    <p className="text-white/80">{category.productCount} products</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-display font-bold mb-4">Featured Collection</h2>
            <p className="text-muted-foreground text-lg">Handpicked premium products just for you</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {featuredProducts.map(product => (
              <ProductCard
                key={product.id}
                id={product.id}
                title={product.title}
                price={product.price}
                originalPrice={product.originalPrice}
                image={product.images[0]}
                images={product.images}
                rating={product.rating}
                reviewCount={product.reviewCount}
                tags={product.tags}
                onQuickView={() => openQuickView(product.id)}
              />
            ))}
          </div>

          <div className="text-center">
            <Button asChild size="lg">
              <Link to="/products">
                View All Products
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Recently Viewed */}
      <section className="container mx-auto px-4">
        <RecentlyViewed />
      </section>

      {/* CTA Section */}
      <section className="py-20 luxury-gradient text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-display font-bold mb-4">Start Selling Today</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Join thousands of sellers and reach a global audience of luxury shoppers
          </p>
          <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
            <Link to="/seller/dashboard">
              Become a Seller
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
