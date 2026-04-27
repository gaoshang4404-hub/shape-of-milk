"use client";

import { useState } from "react";
import { archiveProducts } from "@/lib/data/products";
import Link from "next/link";
import { cn } from "@/lib/utils";

const filters = [
  { id: "all", label: "All" },
  { id: "collaboration", label: "Collaboration" },
  { id: "accessories", label: "Accessories" },
  { id: "signature", label: "Signature" },
];

export default function ArchivePage() {
  const [activeFilter, setActiveFilter] = useState("all");

  return (
    <div className="min-h-screen pt-14 lg:pt-16">
      {/* Filter Bar */}
      <div className="sticky top-14 lg:top-16 z-40 bg-white/95 backdrop-blur-md border-b border-border">
        <div className="px-6 lg:px-10 py-3 lg:py-4">
          <div className="flex items-center gap-3 lg:gap-4">
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={cn(
                  "px-3 lg:px-4 py-1.5 text-xs tracking-wide uppercase border border-transparent rounded-full gm-transition",
                  activeFilter === filter.id
                    ? "border-foreground bg-foreground text-white"
                    : "border-border/50 hover:border-foreground/30"
                )}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Page Title */}
      <div className="px-6 lg:px-10 py-8 lg:py-10 text-center border-b border-border">
        <h1 className="text-2xl lg:text-3xl tracking-widest font-bold mb-3">Archive</h1>
        <p className="text-xs lg:text-sm text-muted-foreground max-w-lg mx-auto leading-relaxed">
          A collection of past works. These pieces are not available for purchase but may inspire your next look.
        </p>
      </div>

      {/* Archive Grid - 4*4 with border grid */}
      <div className="w-full max-w-[1920px] px-6 lg:px-10 py-8 lg:py-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-l">
          {archiveProducts.map((product) => (
            <Link
              key={product.id}
              href="/archive"
              className="gm-product-card relative aspect-[3/4] bg-secondary border-r border-b border-border/30 overflow-hidden"
            >
              <img
                src={product.image}
                alt={product.name}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover object-top"
              />
              {/* Product Info Overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/50 to-transparent">
                <p className="text-xs tracking-wide uppercase text-white">{product.name}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
