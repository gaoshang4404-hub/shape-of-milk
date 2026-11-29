"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { ExploreDrawer } from "@/components/shared/explore-drawer";
import { products, Product } from "@/lib/data/products";
import { Price } from "@/components/shared/currency-provider";

export default function ExplorePage() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const handleExplore = (product: Product) => {
    setSelectedProduct(product);
    setDrawerOpen(true);
  };

  return (
    <div className="min-h-screen pt-14 lg:pt-16 pb-16">
      {/* Header */}
      <div className="text-center py-12 lg:py-16 border-b border-border px-6">
        <h1 className="text-2xl lg:text-3xl tracking-widest">
          Explore
        </h1>
        <p className="text-sm text-muted-foreground tracking-wide mt-4 max-w-xl mx-auto">
          Experience our hats through AI-powered virtual try-on. Select a piece to see how it fits you.
        </p>
      </div>

      {/* Product Grid */}
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-12 lg:py-16">
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
          {products.slice(0, 6).map((product) => (
            <div
              key={product.id}
              className="cursor-pointer group"
              onClick={() => handleExplore(product)}
            >
              {/* Product Image */}
              <div className="relative aspect-[4/5] bg-secondary mb-3 lg:mb-4 overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-muted-foreground text-xs lg:text-sm">
                    {product.name}
                  </span>
                </div>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 gm-transition" />
              </div>

              {/* Product Info */}
              <div className="flex justify-between items-start mb-3">
                <div>
                  <p className="text-xs tracking-wide uppercase">{product.name}</p>
                  <Price
                    value={product.price}
                    className="text-xs text-muted-foreground mt-0.5 block"
                  />
                </div>
              </div>

              {/* Try On Button */}
              <button className="w-full py-2 border border-foreground/20 text-xs tracking-wide uppercase gm-transition hover:border-foreground/60 flex items-center justify-center gap-2">
                Try On
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* AI Try-on Drawer */}
      <ExploreDrawer
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        selectedProduct={selectedProduct}
      />
    </div>
  );
}
