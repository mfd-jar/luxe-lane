import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { X, GitCompare, Trash2 } from "lucide-react";
import { useCompare } from "@/contexts/CompareContext";
import { cn } from "@/lib/utils";

export function CompareBar() {
  const { compareList, removeFromCompare, clearCompare, maxCompareItems } = useCompare();

  if (compareList.length === 0) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 animate-fade-in">
      <div className="container mx-auto px-4">
        <div className="glass border border-border/50 rounded-t-2xl shadow-2xl p-4">
          <div className="flex items-center justify-between gap-4">
            {/* Title */}
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-accent/10 flex items-center justify-center">
                <GitCompare className="h-5 w-5 text-accent" />
              </div>
              <div>
                <h3 className="font-semibold">Compare Products</h3>
                <p className="text-sm text-muted-foreground">
                  {compareList.length} of {maxCompareItems} items selected
                </p>
              </div>
            </div>

            {/* Product Thumbnails */}
            <div className="hidden sm:flex items-center gap-3 flex-1 justify-center">
              {compareList.map((product) => (
                <div
                  key={product.id}
                  className="relative group"
                >
                  <div className="w-14 h-14 rounded-lg overflow-hidden border-2 border-border bg-background">
                    <img
                      src={product.images[0]}
                      alt={product.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <button
                    onClick={() => removeFromCompare(product.id)}
                    className="absolute -top-2 -right-2 h-5 w-5 rounded-full bg-destructive text-destructive-foreground flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              ))}
              {/* Empty slots */}
              {Array.from({ length: maxCompareItems - compareList.length }).map((_, idx) => (
                <div
                  key={`empty-${idx}`}
                  className="w-14 h-14 rounded-lg border-2 border-dashed border-border/50 flex items-center justify-center"
                >
                  <span className="text-xs text-muted-foreground">+</span>
                </div>
              ))}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={clearCompare}
                className="text-muted-foreground hover:text-destructive"
              >
                <Trash2 className="h-4 w-4 mr-1" />
                <span className="hidden sm:inline">Clear</span>
              </Button>
              <Link to="/compare">
                <Button
                  className={cn(
                    "gold-gradient text-white",
                    compareList.length < 2 && "opacity-50 pointer-events-none"
                  )}
                  disabled={compareList.length < 2}
                >
                  <GitCompare className="h-4 w-4 mr-2" />
                  Compare ({compareList.length})
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
