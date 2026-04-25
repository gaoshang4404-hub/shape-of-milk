"use client";

import { Suspense, useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Play } from "lucide-react";
import { products, Product } from "@/lib/data/products";
import { cn } from "@/lib/utils";

function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/store/product/${product.id}`} className="gm-product-card block">
      {/* Product Image */}
      <div className="relative aspect-[4/5] bg-secondary mb-3 lg:mb-4 overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-muted-foreground text-xs lg:text-sm">
            {product.name}
          </span>
        </div>

        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-black/0 gm-transition group-hover:bg-black/5" />

        {/* Play Button */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 gm-transition">
          <div className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center">
            <Play className="w-5 h-5 ml-0.5" />
          </div>
        </div>
      </div>

      {/* Product Info */}
      <div className="flex justify-between items-start">
        <div>
          <p className="text-xs tracking-wide uppercase">{product.name}</p>
          <p className="text-xs text-muted-foreground mt-0.5">
            ¥{product.price}
          </p>
        </div>
      </div>
    </Link>
  );
}

function StoreContent() {
  const searchParams = useSearchParams();
  const searchQuery = searchParams.get("search") || "";
  const [styleFilter, setStyleFilter] = useState("all");
  const [sceneFilter, setSceneFilter] = useState("all");
  const [visibleCount, setVisibleCount] = useState(8);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const styleMatch =
        styleFilter === "all" || product.style === styleFilter;
      const sceneMatch = sceneFilter === "all" || product.scene === sceneFilter;
      const searchMatch =
        !searchQuery ||
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description?.toLowerCase().includes(searchQuery.toLowerCase());
      return styleMatch && sceneMatch && searchMatch;
    });
  }, [styleFilter, sceneFilter, searchQuery]);

  const handleMore = () => {
    setVisibleCount((prev) => prev + 8);
  };

  return (
    <div className="min-h-screen pt-14 lg:pt-16 pb-16 lg:pb-20">
      {/* Search Result */}
      {searchQuery && (
        <div className="px-6 lg:px-10 py-3 bg-secondary/50 border-b border-border">
          <p className="text-xs text-muted-foreground">
            Search results for "{searchQuery}" — {filteredProducts.length} products
          </p>
        </div>
      )}

      {/* Filters - Sub Navigation */}
      <div className="sticky top-14 lg:top-16 z-40 bg-white/95 backdrop-blur-md border-b border-border">
        <div className="px-6 lg:px-10 py-3 lg:py-4">
          <div className="flex flex-col lg:flex-row lg:items-center gap-3 lg:gap-4">
            {/* Style Buttons */}
            <div className="flex items-center gap-2 lg:gap-3">
              <button
                onClick={() => setStyleFilter("classic")}
                className={cn(
                  "px-3 lg:px-4 py-1.5 text-xs tracking-wide uppercase border border-transparent rounded-full gm-transition",
                  styleFilter === "classic"
                    ? "border-foreground bg-foreground text-white"
                    : "border-border/50 hover:border-foreground/30"
                )}
              >
                Classic
              </button>
              <button
                onClick={() => setStyleFilter("experimental")}
                className={cn(
                  "px-3 lg:px-4 py-1.5 text-xs tracking-wide uppercase border border-transparent rounded-full gm-transition",
                  styleFilter === "experimental"
                    ? "border-foreground bg-foreground text-white"
                    : "border-border/50 hover:border-foreground/30"
                )}
              >
                Experimental
              </button>
            </div>

            {/* Divider */}
            <div className="hidden lg:block w-px h-4 bg-border" />

            {/* Scene Buttons */}
            <div className="flex items-center gap-2 lg:gap-3">
              <button
                onClick={() => setSceneFilter("daily")}
                className={cn(
                  "px-3 lg:px-4 py-1.5 text-xs tracking-wide uppercase border border-transparent rounded-full gm-transition",
                  sceneFilter === "daily"
                    ? "border-foreground bg-foreground text-white"
                    : "border-border/50 hover:border-foreground/30"
                )}
              >
                Daily
              </button>
              <button
                onClick={() => setSceneFilter("special")}
                className={cn(
                  "px-3 lg:px-4 py-1.5 text-xs tracking-wide uppercase border border-transparent rounded-full gm-transition",
                  sceneFilter === "special"
                    ? "border-foreground bg-foreground text-white"
                    : "border-border/50 hover:border-foreground/30"
                )}
              >
                Special
              </button>
            </div>

            {/* Product Count - Right Aligned */}
            <div className="lg:ml-auto">
              <span className="text-xs text-muted-foreground tracking-wide">
                {filteredProducts.length} Products
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Page Title */}
      <div className="px-6 lg:px-10 py-8 lg:py-10 text-center border-b border-border">
        <h1 className="text-2xl lg:text-3xl tracking-widest font-bold mb-3">All Hat</h1>
        <p className="text-xs lg:text-sm text-muted-foreground max-w-lg mx-auto leading-relaxed">
          Explore our hat collection, showcasing distinctive and innovative shapes in a variety of colors and texture.
        </p>
      </div>

      {/* Product Grid */}
      <div className="px-6 lg:px-10 py-8 lg:py-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {filteredProducts.slice(0, visibleCount).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* More Button */}
        {visibleCount < filteredProducts.length && (
          <div className="flex justify-center mt-8 lg:mt-10">
            <button
              onClick={handleMore}
              className="px-6 py-2.5 text-xs tracking-wide uppercase border border-border/50 rounded-full hover:border-foreground/30 gm-transition"
            >
              More
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function StorePage() {
  return (
    <Suspense fallback={<div className="min-h-screen pt-16" />}>
      <StoreContent />
    </Suspense>
  );
}
