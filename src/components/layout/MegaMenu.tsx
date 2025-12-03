import { Link } from "react-router-dom";
import { ChevronDown, ArrowRight } from "lucide-react";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import categories from "@/data/categories.json";
import products from "@/data/products.json";

const categoryImages: Record<string, string> = {
  electronics: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400",
  fashion: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=400",
  home: "https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=400",
  sports: "https://images.unsplash.com/photo-1461896836934-uff?w=400",
  beauty: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400",
  books: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=400",
};

export function MegaMenu() {
  const getProductCount = (slug: string) => products.filter(p => p.category === slug).length;

  return (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger className="bg-transparent hover:bg-muted/50">
            Categories
            <ChevronDown className="h-4 w-4 ml-1" />
          </NavigationMenuTrigger>
          <NavigationMenuContent>
            <div className="w-[700px] p-6">
              <div className="grid grid-cols-3 gap-4">
                {/* Main Categories */}
                <div className="col-span-2 grid grid-cols-2 gap-4">
                  {categories.slice(0, 6).map((category) => (
                    <NavigationMenuLink key={category.id} asChild>
                      <Link
                        to={`/products?category=${category.slug}`}
                        className="group flex items-center gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors"
                      >
                        <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
                          <img
                            src={categoryImages[category.slug] || "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=200"}
                            alt={category.name}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                          />
                        </div>
                        <div>
                          <p className="font-medium group-hover:text-primary transition-colors">
                            {category.name}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {getProductCount(category.slug)} products
                          </p>
                        </div>
                      </Link>
                    </NavigationMenuLink>
                  ))}
                </div>

                {/* Featured */}
                <div className="relative rounded-xl overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=400"
                    alt="Featured"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                  <div className="relative p-4 h-full flex flex-col justify-end text-white">
                    <p className="text-sm opacity-80">New Collection</p>
                    <p className="font-semibold text-lg mb-2">Summer Essentials</p>
                    <Link
                      to="/products?sort=newest"
                      className="inline-flex items-center text-sm text-accent hover:gap-2 transition-all"
                    >
                      Shop Now <ArrowRight className="h-4 w-4 ml-1" />
                    </Link>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between mt-6 pt-4 border-t">
                <Link
                  to="/categories"
                  className="text-sm text-primary hover:underline flex items-center gap-1"
                >
                  View All Categories
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <div className="flex gap-4">
                  <Link to="/products?sort=popular" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    Best Sellers
                  </Link>
                  <Link to="/products?sort=newest" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    New Arrivals
                  </Link>
                  <Link to="/products?sale=true" className="text-sm text-accent hover:text-accent/80 transition-colors">
                    Sale
                  </Link>
                </div>
              </div>
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>

        <NavigationMenuItem>
          <NavigationMenuLink asChild>
            <Link
              to="/products"
              className="inline-flex items-center justify-center rounded-md text-sm font-medium px-4 py-2 hover:bg-muted/50 transition-colors"
            >
              Products
            </Link>
          </NavigationMenuLink>
        </NavigationMenuItem>

        <NavigationMenuItem>
          <NavigationMenuTrigger className="bg-transparent hover:bg-muted/50">
            Pages
          </NavigationMenuTrigger>
          <NavigationMenuContent>
            <div className="w-[400px] p-4">
              <div className="grid gap-2">
                {[
                  { to: "/about", label: "About Us", desc: "Our story and mission" },
                  { to: "/contact", label: "Contact", desc: "Get in touch with us" },
                  { to: "/faq", label: "FAQ", desc: "Frequently asked questions" },
                  { to: "/seller/dashboard", label: "Sell with Us", desc: "Become a seller" },
                ].map((item) => (
                  <NavigationMenuLink key={item.to} asChild>
                    <Link
                      to={item.to}
                      className="block p-3 rounded-lg hover:bg-muted/50 transition-colors"
                    >
                      <p className="font-medium">{item.label}</p>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </Link>
                  </NavigationMenuLink>
                ))}
              </div>
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}
