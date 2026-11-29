"use client";

import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { products, homeNewProducts } from "@/lib/data/products";
import { cn } from "@/lib/utils";
import { Price } from "@/components/shared/currency-provider";

export default function Home() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const totalPages = 3; // 12 products / 4 per page

  useEffect(() => {
    const handleScroll = () => {
      if (scrollRef.current) {
        const scrollLeft = scrollRef.current.scrollLeft;
        const cardWidth = scrollRef.current.offsetWidth / 4;
        const newIndex = Math.round(scrollLeft / (cardWidth * 4));
        setActiveIndex(newIndex);
      }
    };

    const scrollEl = scrollRef.current;
    if (scrollEl) {
      scrollEl.addEventListener("scroll", handleScroll, { passive: true });
      return () => scrollEl.removeEventListener("scroll", handleScroll);
    }
  }, []);

  const scrollToPage = (index: number) => {
    if (scrollRef.current) {
      const cardWidth = scrollRef.current.offsetWidth / 4;
      scrollRef.current.scrollTo({
        left: index * cardWidth * 4,
        behavior: "smooth",
      });
      setActiveIndex(index);
    }
  };
  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section - Gentle Monster Style */}
      <section className="w-full h-screen max-h-[1080px] flex flex-col items-center justify-center relative">
        <div className="text-center px-6">
          <h1 className="text-4xl md:text-6xl lg:text-7xl tracking-widest mb-6 gm-heading-wide">
            SHAPE OF MILK
          </h1>
          <p className="text-sm md:text-base text-muted-foreground tracking-widest uppercase mb-12">
            Designer Hat Accessories
          </p>
          <Link
            href="/store"
            className="inline-flex items-center gap-3 text-sm tracking-widest uppercase gm-heading gm-transition hover:opacity-50"
          >
            Enter Store
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* New Arrival Section */}
      <section className="w-full px-6 lg:px-10 py-20 lg:py-32 border-t">
        <div className="w-full max-w-[1920px]">
          {/* Section Header - Minimal */}
          <div className="flex items-baseline justify-between mb-12 lg:mb-16">
            <h2 className="text-sm tracking-widest uppercase">
              New Arrival
            </h2>
            <Link
              href="/store"
              className="text-xs tracking-wide text-muted-foreground gm-transition hover:opacity-50"
            >
              View All
            </Link>
          </div>

          {/* Product Grid - 4 columns */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {homeNewProducts.map((product) => (
              <Link
                key={product.id}
                href={`/store/product/${product.id}`}
                className="gm-product-card block"
              >
                {/* Product Image */}
                <div className="relative aspect-[4/5] bg-secondary mb-3 lg:mb-4 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover object-top"
                  />
                </div>

                {/* Product Info - Minimal */}
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-xs tracking-wide uppercase">
                      {product.name}
                    </p>
                    <Price
                      value={product.price}
                      className="text-xs text-muted-foreground mt-0.5 block"
                    />
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* View All Button */}
          <div className="text-center mt-12 lg:mt-16">
            <Link
              href="/store"
              className="inline-flex items-center gap-2 text-sm tracking-wide gm-transition hover:opacity-50"
            >
              View All Products
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Brand Statement */}
      <section className="w-full px-6 lg:px-10 py-20 lg:py-32 border-t bg-secondary/30">
        <div className="max-w-[800px] mx-auto text-center">
          <h2 className="text-2xl lg:text-3xl tracking-widest mb-6 gm-heading-wide">
            Crafted for the Bold
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed max-w-xl mx-auto">
            Each piece is meticulously crafted to become an extension of your identity.
            Experience the intersection of traditional craftsmanship and contemporary design.
          </p>
          <Link
            href="/about"
            className="inline-flex items-center gap-2 text-sm tracking-wide mt-8 gm-transition hover:opacity-50"
          >
            Our Story
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Best Sellers Section */}
      <section className="w-full px-6 lg:px-10 py-20 lg:py-32 border-t">
        <div className="w-full max-w-[1920px]">
          {/* Section Header */}
          <div className="flex items-baseline justify-between mb-8 lg:mb-12">
            <h2 className="text-sm tracking-widest uppercase">
              Best Sellers
            </h2>
            <Link
              href="/store"
              className="text-xs tracking-wide text-muted-foreground gm-transition hover:opacity-50"
            >
              View All
            </Link>
          </div>

          {/* Carousel Container */}
          <div className="relative">
            {/* Scrollable Product Row */}
            <div
              ref={scrollRef}
              className="flex gap-4 lg:gap-6 overflow-x-auto scrollbar-hide pb-8"
            >
              {products.slice(0, 12).map((product) => (
                <Link
                  key={product.id}
                  href={`/store/product/${product.id}`}
                  className="gm-product-card block flex-shrink-0 w-[220px] lg:w-[280px]"
                >
                  {/* Product Image */}
                  <div className="relative aspect-[4/5] bg-secondary mb-3 lg:mb-4 overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      className="absolute inset-0 w-full h-full object-cover object-top"
                    />
                  </div>

                  {/* Product Info */}
                  <div>
                    <p className="text-xs tracking-wide uppercase">
                      {product.name}
                    </p>
                    <Price
                      value={product.price}
                      className="text-xs text-muted-foreground mt-0.5 block"
                    />
                  </div>
                </Link>
              ))}
            </div>

            {/* Dots Pagination */}
            <div className="flex items-center justify-center gap-3 mt-6">
              {[0, 1, 2].map((index) => (
                <button
                  key={index}
                  onClick={() => scrollToPage(index)}
                  className={cn(
                    "w-2 h-2 rounded-full gm-transition",
                    activeIndex === index
                      ? "bg-foreground w-6"
                      : "bg-border/50 hover:bg-foreground/30"
                  )}
                  aria-label={`Go to page ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
