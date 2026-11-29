"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, User, Loader2, Check } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { products, Product } from "@/lib/data/products";
import { Price } from "@/components/shared/currency-provider";
import { cn } from "@/lib/utils";

const faceTypes = [
  { id: "round", label: "Round" },
  { id: "square", label: "Square" },
  { id: "oval", label: "Oval" },
];

interface ExploreDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  selectedProduct?: Product | null;
}

export function ExploreDrawer({
  open,
  onOpenChange,
  selectedProduct,
}: ExploreDrawerProps) {
  const [selectedFace, setSelectedFace] = useState("round");
  const [isLoading, setIsLoading] = useState(false);
  const [isFitted, setIsFitted] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);

  const handleTryOn = async () => {
    setIsLoading(true);
    // Simulate AI fitting process
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsLoading(false);
    setIsFitted(true);
  };

  const handleAddToCart = () => {
    setAddedToCart(true);
    setTimeout(() => {
      setAddedToCart(false);
      onOpenChange(false);
    }, 1500);
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full sm:max-w-lg p-0 bg-background border-l overflow-y-auto">
        <SheetHeader className="px-6 py-4 border-b">
          <SheetTitle className="text-sm tracking-widest">EXPLORE</SheetTitle>
        </SheetHeader>

        <div className="p-6">
          {/* Loading Overlay */}
          <AnimatePresence>
            {isLoading && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-background/80 backdrop-blur-md z-10 flex items-center justify-center"
              >
                <div className="text-center">
                  <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4" />
                  <p className="text-sm text-muted-foreground">
                    Fitting your hat...
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Product Preview */}
          <div className="mb-8">
            <div className="relative aspect-square bg-muted mb-4 overflow-hidden">
              <div className="absolute inset-0 bg-zinc-200 flex items-center justify-center">
                <span className="text-muted-foreground text-sm">
                  {selectedProduct?.name || "Select a hat"}
                </span>
              </div>
            </div>
            {selectedProduct && (
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-sm tracking-wide">
                    {selectedProduct.name}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1">
                    {selectedProduct.description}
                  </p>
                </div>
                <Price value={selectedProduct.price} className="text-sm" />
              </div>
            )}
          </div>

          {/* Face Type Selection */}
          <div className="mb-8">
            <h3 className="text-sm tracking-widest mb-4">
              SELECT YOUR FACE SHAPE
            </h3>
            <div className="grid grid-cols-3 gap-3">
              {faceTypes.map((face) => (
                <button
                  key={face.id}
                  onClick={() => {
                    setSelectedFace(face.id);
                    setIsFitted(false);
                  }}
                  className={cn(
                    "py-3 border text-sm tracking-wide transition-all",
                    selectedFace === face.id
                      ? "border-foreground bg-foreground text-background"
                      : "border-foreground/20 hover:border-foreground/40"
                  )}
                >
                  <User className="w-5 h-5 mx-auto mb-1" />
                  {face.label}
                </button>
              ))}
            </div>
          </div>

          {/* Try On Button */}
          {selectedProduct && (
            <div className="space-y-3">
              {!isFitted ? (
                <button
                  onClick={handleTryOn}
                  disabled={isLoading}
                  className="w-full py-3 bg-foreground text-background text-sm tracking-wide hover:opacity-80 transition-opacity disabled:opacity-50"
                >
                  {isLoading ? "Fitting..." : "Try On"}
                </button>
              ) : (
                <button
                  onClick={handleAddToCart}
                  disabled={addedToCart}
                  className={cn(
                    "w-full py-3 text-sm tracking-wide transition-all",
                    addedToCart
                      ? "bg-green-600 text-white"
                      : "bg-foreground text-background hover:opacity-80"
                  )}
                >
                  {addedToCart ? (
                    <span className="flex items-center justify-center gap-2">
                      <Check className="w-4 h-4" />
                      Added to Cart
                    </span>
                  ) : (
                    "Add to Cart"
                  )}
                </button>
              )}
            </div>
          )}

          {/* AI Hint */}
          <p className="text-xs text-muted-foreground text-center mt-8">
            AI-powered virtual try-on. Select a face shape to see how our hats
            fit and complement different features.
          </p>
        </div>
      </SheetContent>
    </Sheet>
  );
}
