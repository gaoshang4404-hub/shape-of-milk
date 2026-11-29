"use client";

import { Suspense, useState, useMemo, useRef, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Play, ChevronDown } from "lucide-react";
import { products, Product } from "@/lib/data/products";
import { cn } from "@/lib/utils";
import { Price } from "@/components/shared/currency-provider";

// Filter dropdown options
const FILTER_OPTIONS = {
  color: [
    "Beige",
    "Camel",
    "Grey",
    "Black",
    "White",
    "Red",
    "Pink",
    "Brown",
    "Multicolour",
    "Navy",
  ],
  material: ["Natural Fibres", "Woven & Straw", "Synthetic"],
  shape: [
    "Baseball Cap",
    "Bucket Hat",
    "Newsboy Cap",
    "Sculptural Hat",
    "Beanie",
    "Floppy Hat",
    "Boater",
  ],
  lifestyle: [
    "Active & Sporty",
    "Everyday & City",
    "Holiday & Getaway",
    "Play & Experiment",
  ],
} as const;

type FilterKey = keyof typeof FILTER_OPTIONS;

// Swatch colors for the Color filter dropdown
const COLOR_SWATCHES: Record<string, string> = {
  Beige: "#D9C6A5",
  Camel: "#C19A6B",
  Grey: "#9E9E9E",
  Black: "#000000",
  White: "#FFFFFF",
  Red: "#D32F2F",
  Pink: "#EEA9C6",
  Brown: "#795548",
  Navy: "#1F3A5F",
};

function renderColorSwatch(opt: string) {
  if (opt === "Multicolour") {
    return (
      <span
        className="w-3 h-3 rounded-full border border-border/60 shrink-0"
        style={{
          backgroundImage:
            "conic-gradient(#e53935, #ffb300, #43a047, #1e88e5, #8e24aa, #e53935)",
        }}
      />
    );
  }
  const c = COLOR_SWATCHES[opt];
  if (!c) return null;
  return (
    <span
      className="w-3 h-3 rounded-full border border-border/60 shrink-0"
      style={{ backgroundColor: c }}
    />
  );
}

function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/store/product/${product.id}`} className="gm-product-card block">
      {/* Product Image */}
      <div className="relative aspect-[4/5] bg-secondary mb-3 lg:mb-4 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover object-top"
        />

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
          <Price
            value={product.price}
            className="text-xs text-muted-foreground mt-0.5 block"
          />
        </div>
      </div>
    </Link>
  );
}

function StoreContent() {
  const searchParams = useSearchParams();
  const searchQuery = searchParams.get("search") || "";
  const [newFilter, setNewFilter] = useState(false);
  const [accessoriesFilter, setAccessoriesFilter] = useState(false);
  const [filters, setFilters] = useState<Record<FilterKey, string | null>>({
    color: null,
    material: null,
    shape: null,
    lifestyle: null,
  });
  const [openDropdown, setOpenDropdown] = useState<FilterKey | null>(null);
  const [visibleCount, setVisibleCount] = useState(8);
  const filterBarRef = useRef<HTMLDivElement>(null);

  // Close any open dropdown when clicking outside the filter bar
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        filterBarRef.current &&
        !filterBarRef.current.contains(e.target as Node)
      ) {
        setOpenDropdown(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      if (newFilter && !product.isNew) return false;
      if (accessoriesFilter && product.category !== "accessory") return false;
      if (filters.color) {
        const productColors = product.colors ?? [product.color];
        if (!productColors.some((c) => c === filters.color)) return false;
      }
      if (filters.material && product.material !== filters.material)
        return false;
      if (filters.shape && product.shape !== filters.shape) return false;
      if (
        filters.lifestyle &&
        !product.lifestyle.includes(
          filters.lifestyle as (typeof product.lifestyle)[number]
        )
      )
        return false;
      const q = searchQuery.toLowerCase();
      const searchMatch =
        !searchQuery ||
        product.name.toLowerCase().includes(q) ||
        product.nameCn.toLowerCase().includes(q) ||
        product.description?.toLowerCase().includes(q);
      return searchMatch;
    });
  }, [newFilter, accessoriesFilter, filters, searchQuery]);

  const handleMore = () => {
    setVisibleCount((prev) => prev + 8);
  };

  const renderDropdown = (key: FilterKey, label: string) => {
    const value = filters[key];
    const isOpen = openDropdown === key;
    return (
      <div className="relative">
        <button
          onClick={() => setOpenDropdown(isOpen ? null : key)}
          className={cn(
            "flex items-center gap-1 px-3 lg:px-4 py-1.5 text-xs tracking-wide uppercase border border-transparent rounded-full gm-transition",
            value
              ? "border-foreground bg-foreground text-white"
              : "border-border/50 hover:border-foreground/30"
          )}
        >
          {value || label}
          <ChevronDown
            className={cn("w-3 h-3 gm-transition", isOpen && "rotate-180")}
          />
        </button>
        {isOpen && (
          <div className="absolute left-0 top-full mt-2 z-50 min-w-[160px] bg-white border border-border rounded-2xl shadow-sm py-1 overflow-hidden">
            <button
              onClick={() => {
                setFilters((f) => ({ ...f, [key]: null }));
                setOpenDropdown(null);
              }}
              className={cn(
                "flex items-center gap-2 w-full text-left px-4 py-2 text-xs tracking-wide uppercase gm-transition",
                !value ? "bg-foreground text-white" : "hover:bg-secondary"
              )}
            >
              {key === "color" && <span className="w-3 h-3 shrink-0" />}
              All
            </button>
            {FILTER_OPTIONS[key].map((opt) => (
              <button
                key={opt}
                onClick={() => {
                  setFilters((f) => ({ ...f, [key]: opt }));
                  setOpenDropdown(null);
                }}
                className={cn(
                  "flex items-center gap-2 w-full text-left px-4 py-2 text-xs tracking-wide uppercase gm-transition",
                  value === opt
                    ? "bg-foreground text-white"
                    : "hover:bg-secondary"
                )}
              >
                {key === "color" && renderColorSwatch(opt)}
                {opt}
              </button>
            ))}
          </div>
        )}
      </div>
    );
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
      <div
        ref={filterBarRef}
        className="sticky top-14 lg:top-16 z-40 bg-white/95 backdrop-blur-md border-b border-border"
      >
        <div className="px-6 lg:px-10 py-3 lg:py-4">
          <div className="flex flex-col lg:flex-row lg:items-center gap-3 lg:gap-4">
            {/* New / Accessories */}
            <div className="flex items-center gap-2 lg:gap-3">
              <button
                onClick={() => setNewFilter((v) => !v)}
                className={cn(
                  "px-3 lg:px-4 py-1.5 text-xs tracking-wide uppercase border border-transparent rounded-full gm-transition",
                  newFilter
                    ? "border-foreground bg-foreground text-white"
                    : "border-border/50 hover:border-foreground/30"
                )}
              >
                New
              </button>
              <button
                onClick={() => setAccessoriesFilter((v) => !v)}
                className={cn(
                  "px-3 lg:px-4 py-1.5 text-xs tracking-wide uppercase border border-transparent rounded-full gm-transition",
                  accessoriesFilter
                    ? "border-foreground bg-foreground text-white"
                    : "border-border/50 hover:border-foreground/30"
                )}
              >
                Accessories
              </button>
            </div>

            {/* Divider */}
            <div className="hidden lg:block w-px h-4 bg-border" />

            {/* Dropdown Filters */}
            <div className="flex flex-wrap items-center gap-2 lg:gap-3">
              {renderDropdown("color", "Color")}
              {renderDropdown("material", "Material")}
              {renderDropdown("shape", "Shape")}
              {renderDropdown("lifestyle", "Lifestyle")}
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
