"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { products, ProductColor } from "@/lib/data/products";
import { Price } from "@/components/shared/currency-provider";
import { cn } from "@/lib/utils";

export interface CartItem {
  id: string;
  color: ProductColor;
  qty: number;
}

interface CartContextValue {
  items: CartItem[];
  count: number;
  /** Subtotal in CNY */
  subtotal: number;
  open: boolean;
  setOpen: (o: boolean) => void;
  addItem: (id: string, color: ProductColor, qty?: number) => void;
  removeItem: (id: string, color: ProductColor) => void;
  updateQty: (id: string, color: ProductColor, qty: number) => void;
  clear: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "som_cart";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [open, setOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setItems(parsed);
      }
    } catch {
      /* ignore */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* ignore */
    }
  }, [items, hydrated]);

  const addItem = useCallback(
    (id: string, color: ProductColor, qty = 1) => {
      setItems((prev) => {
        const i = prev.findIndex((it) => it.id === id && it.color === color);
        if (i >= 0) {
          const next = [...prev];
          next[i] = { ...next[i], qty: next[i].qty + qty };
          return next;
        }
        return [...prev, { id, color, qty }];
      });
    },
    []
  );

  const removeItem = useCallback((id: string, color: ProductColor) => {
    setItems((prev) =>
      prev.filter((it) => !(it.id === id && it.color === color))
    );
  }, []);

  const updateQty = useCallback(
    (id: string, color: ProductColor, qty: number) => {
      setItems((prev) =>
        qty <= 0
          ? prev.filter((it) => !(it.id === id && it.color === color))
          : prev.map((it) =>
              it.id === id && it.color === color ? { ...it, qty } : it
            )
      );
    },
    []
  );

  const clear = useCallback(() => setItems([]), []);

  const count = useMemo(
    () => items.reduce((s, it) => s + it.qty, 0),
    [items]
  );
  const subtotal = useMemo(
    () =>
      items.reduce((s, it) => {
        const p = products.find((pp) => pp.id === it.id);
        return s + (p ? p.price : 0) * it.qty;
      }, 0),
    [items]
  );

  return (
    <CartContext.Provider
      value={{
        items,
        count,
        subtotal,
        open,
        setOpen,
        addItem,
        removeItem,
        updateQty,
        clear,
      }}
    >
      {children}
      <CartDrawer />
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    // No-op fallback so components never crash outside the provider.
    return {
      items: [],
      count: 0,
      subtotal: 0,
      open: false,
      setOpen: () => {},
      addItem: () => {},
      removeItem: () => {},
      updateQty: () => {},
      clear: () => {},
    };
  }
  return ctx;
}

/** Header cart icon with a live item-count badge. */
export function CartButton() {
  const { count, setOpen } = useCart();
  return (
    <button
      onClick={() => setOpen(true)}
      className="relative p-2 gm-transition hover:opacity-50"
      aria-label={`Cart${count ? ` (${count})` : ""}`}
    >
      <ShoppingBag className="w-5 h-5" strokeWidth={1.5} />
      {count > 0 && (
        <span className="absolute top-0 right-0 min-w-[16px] h-4 px-1 rounded-full bg-foreground text-background text-[10px] font-medium leading-4 text-center">
          {count}
        </span>
      )}
    </button>
  );
}

function CartDrawer() {
  const { items, open, setOpen, subtotal, updateQty, removeItem } = useCart();

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent className="w-full sm:max-w-md p-0 bg-background border-l flex flex-col">
        <SheetHeader className="px-6 py-4 border-b">
          <SheetTitle className="text-sm tracking-widest uppercase">
            Shopping Bag
          </SheetTitle>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-4 text-center px-6">
            <ShoppingBag className="w-8 h-8 text-muted-foreground" strokeWidth={1} />
            <p className="text-sm text-muted-foreground">Your bag is empty</p>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto px-6 py-4 flex flex-col gap-6">
            {items.map((it) => {
              const p = products.find((pp) => pp.id === it.id);
              if (!p) return null;
              return (
                <div key={`${it.id}-${it.color}`} className="flex gap-4">
                  <Link
                    href={`/store/product/${p.id}`}
                    onClick={() => setOpen(false)}
                    className="w-20 h-24 bg-secondary overflow-hidden shrink-0"
                  >
                    <img
                      src={p.image}
                      alt={p.name}
                      className="w-full h-full object-cover object-top"
                    />
                  </Link>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs tracking-wide uppercase">{p.name}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Color: {it.color}
                    </p>
                    <Price value={p.price} className="text-xs mt-1 block" />
                    <div className="flex items-center gap-3 mt-2">
                      <div className="flex items-center border border-border rounded-full">
                        <button
                          onClick={() => updateQty(it.id, it.color, it.qty - 1)}
                          className="p-1.5 hover:opacity-50 gm-transition"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs w-5 text-center">{it.qty}</span>
                        <button
                          onClick={() => updateQty(it.id, it.color, it.qty + 1)}
                          className="p-1.5 hover:opacity-50 gm-transition"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <button
                        onClick={() => removeItem(it.id, it.color)}
                        className="text-muted-foreground hover:text-foreground gm-transition"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {items.length > 0 && (
          <SheetFooter className="border-t px-6 py-4 gap-3">
            <div className="flex items-center justify-between">
              <span className="text-xs tracking-wide uppercase">Subtotal</span>
              <Price value={subtotal} className="text-sm" />
            </div>
            <button
              className={cn(
                "w-full py-3.5 bg-foreground text-background text-xs tracking-wide uppercase rounded-full hover:opacity-80 gm-transition"
              )}
            >
              Checkout
            </button>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  );
}
