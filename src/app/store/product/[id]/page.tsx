"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Sparkles, ChevronDown, ChevronUp } from "lucide-react";
import { products, COLOR_HEX, ProductColor } from "@/lib/data/products";
import { Price } from "@/components/shared/currency-provider";
import { useCart } from "@/components/shared/cart-provider";
import { cn } from "@/lib/utils";
import { ExploreDrawer } from "@/components/shared/explore-drawer";

const MULTICOLOUR_GRADIENT =
  "conic-gradient(#e53935, #ffb300, #43a047, #1e88e5, #8e24aa, #e53935)";

function Accordion({ title, children }: { title: string; children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between py-4 text-xs tracking-wide uppercase"
      >
        <span>{title}</span>
        {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
      </button>
      {isOpen && (
        <div className="pb-4 text-xs text-muted-foreground leading-relaxed">
          {children}
        </div>
      )}
    </div>
  );
}

function SimilarProducts({ currentProductId }: { currentProductId: string }) {
  const similarProducts = products
    .filter((p) => p.id !== currentProductId)
    .slice(0, 6);

  return (
    <div className="py-12 lg:py-16">
      <div className="w-full max-w-[1920px] mx-auto px-6 lg:px-10">
        <h2 className="text-sm tracking-widest uppercase mb-8 lg:mb-12">
          Similar Items
        </h2>
        <div className="grid grid-cols-3 lg:grid-cols-6 gap-4 lg:gap-6">
          {similarProducts.map((product) => (
            <Link
              key={product.id}
              href={`/store/product/${product.id}`}
              className="gm-product-card block"
            >
              <div className="relative aspect-[4/5] bg-secondary mb-3 lg:mb-4 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>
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
      </div>
    </div>
  );
}

export default function ProductDetailPage() {
  const params = useParams();
  const productId = params.id as string;
  const product = products.find((p) => p.id === productId);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [isSticky, setIsSticky] = useState(true);

  const { addItem, setOpen: setCartOpen } = useCart();
  const availableColors: ProductColor[] =
    product?.colors ?? (product ? [product.color] : []);
  const [selectedColor, setSelectedColor] = useState<ProductColor | undefined>(
    product?.color
  );
  const [added, setAdded] = useState(false);

  // Reset the chosen colour when navigating to a different product.
  useEffect(() => {
    if (product) setSelectedColor(product.color);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product?.id]);

  const handleAddToBag = () => {
    if (!product || !selectedColor) return;
    addItem(product.id, selectedColor);
    setCartOpen(true);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const lastImageRef = useRef<HTMLDivElement>(null);
  const rightPanelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!scrollContainerRef.current || !lastImageRef.current) return;

      const scrollTop = scrollContainerRef.current.scrollTop;
      const lastImageBottom = lastImageRef.current.offsetTop + lastImageRef.current.offsetHeight;

      // When last image's bottom approaches the viewport bottom
      if (scrollTop + lastImageBottom >= window.innerHeight) {
        setIsSticky(false);
      } else {
        setIsSticky(true);
      }
    };

    const container = scrollContainerRef.current;
    if (container) {
      container.addEventListener("scroll", handleScroll, { passive: true });
      return () => container.removeEventListener("scroll", handleScroll);
    }
  }, []);

  if (!product) {
    return (
      <div className="min-h-screen pt-14 lg:pt-16 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl tracking-widest mb-4">Product Not Found</h1>
          <Link href="/store" className="text-sm text-muted-foreground hover:opacity-50">
            Back to Store
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-14 lg:pt-16">
      {/* Layout: Images | Info Panel, aligned right with cart */}
      <div className="lg:flex lg:h-[calc(100vh-4rem)] lg:justify-end">
        {/* Center: Scrollable Images (~50% width) */}
        <div
          ref={scrollContainerRef}
          className="lg:w-[50%] lg:h-full lg:overflow-y-auto lg:overflow-x-hidden image-scroll-container"
        >
          <div className="mx-auto px-6 lg:px-10 max-w-[800px]">
            {[0, 1, 2, 3, 4, 5].map((index) => (
              <div
                key={index}
                ref={index === 5 ? lastImageRef : null}
                className="relative aspect-[4/5] bg-secondary mb-1 overflow-hidden"
              >
                <img
                  src={product.image}
                  alt={`${product.name} - ${index + 1}`}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover object-center"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Right: Info Panel (~25% width, ending at cart icon) */}
        <div className="hidden lg:block lg:w-[25%] lg:flex-shrink-0">
          <div
            ref={rightPanelRef}
            className={cn(
              "p-6 lg:p-8",
              isSticky ? "sticky top-16" : "relative"
            )}
          >
            {/* Brand & AI Icon */}
            <div className="flex items-start justify-between mb-4">
              <h1 className="text-lg lg:text-xl tracking-wide font-bold">
                {product.name}
              </h1>
              <button
                onClick={() => setDrawerOpen(true)}
                className="p-2 hover:bg-secondary/50 rounded-full gm-transition"
                aria-label="AI Try-on"
              >
                <Sparkles className="w-5 h-5" />
              </button>
            </div>

            {/* Price */}
            <Price value={product.price} className="text-sm mb-6 block" />

            {/* Color */}
            <div className="mb-6">
              <p className="text-xs text-muted-foreground tracking-wide uppercase mb-3">
                Color: {selectedColor}
              </p>
              <div className="flex gap-3">
                {availableColors.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setSelectedColor(c)}
                    aria-label={c}
                    aria-pressed={selectedColor === c}
                    className={cn(
                      "w-8 h-8 rounded-full border-2 gm-transition",
                      c === "White" ? "border-black/15" : "border-transparent",
                      selectedColor === c &&
                        "ring-1 ring-foreground ring-offset-2 ring-offset-background"
                    )}
                    style={
                      c === "Multicolour"
                        ? { backgroundImage: MULTICOLOUR_GRADIENT }
                        : { backgroundColor: COLOR_HEX[c] }
                    }
                  />
                ))}
              </div>
            </div>

            {/* Add to Bag Button */}
            <button
              onClick={handleAddToBag}
              className="w-full py-4 bg-foreground text-background text-xs tracking-wide uppercase rounded-full hover:opacity-80 gm-transition mb-8"
            >
              {added ? "Added to Bag ✓" : "Add to Bag"}
            </button>

            {/* Accordions */}
            <Accordion title="Shipping & Returns">
              <p>Free shipping on orders over ¥500. Standard delivery takes 3-5 business days. Returns accepted within 14 days of delivery.</p>
            </Accordion>

            <Accordion title="Product Details">
              <p>Premium quality materials with meticulous craftsmanship. Each piece is individually inspected before shipping.</p>
            </Accordion>

            <Accordion title="Size Guide">
              <p>One size fits most. Adjustable strap allows customization for head circumference 56-60cm.</p>
            </Accordion>
          </div>
        </div>
      </div>

      {/* Similar Products - Full width aligned with header */}
      <SimilarProducts currentProductId={product.id} />

      {/* Mobile: Bottom sticky bar for Add to Bag */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t p-4 z-40">
        {availableColors.length > 1 && (
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xs text-muted-foreground tracking-wide uppercase mr-1">
              {selectedColor}
            </span>
            {availableColors.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setSelectedColor(c)}
                aria-label={c}
                aria-pressed={selectedColor === c}
                className={cn(
                  "w-6 h-6 rounded-full border-2 gm-transition",
                  c === "White" ? "border-black/15" : "border-transparent",
                  selectedColor === c &&
                    "ring-1 ring-foreground ring-offset-2 ring-offset-background"
                )}
                style={
                  c === "Multicolour"
                    ? { backgroundImage: MULTICOLOUR_GRADIENT }
                    : { backgroundColor: COLOR_HEX[c] }
                }
              />
            ))}
          </div>
        )}
        <button
          onClick={handleAddToBag}
          className="w-full py-4 bg-foreground text-background text-xs tracking-wide uppercase rounded-full"
        >
          {added ? "Added to Bag ✓" : "Add to Bag"}
        </button>
      </div>

      {/* AI Try-on Drawer */}
      <ExploreDrawer
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        selectedProduct={product}
      />
    </div>
  );
}