"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { ChevronDown } from "lucide-react";
import {
  CurrencyCode,
  CURRENCIES,
  CURRENCY_LIST,
  DEFAULT_CURRENCY,
  detectCurrency,
  formatPrice,
} from "@/lib/currency";

const STORAGE_KEY = "som_currency";

interface CurrencyContextValue {
  currency: CurrencyCode;
  setCurrency: (code: CurrencyCode) => void;
  format: (cny: number) => string;
}

const CurrencyContext = createContext<CurrencyContextValue | null>(null);

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  // Start from the stable base currency so server and first client render match,
  // then resolve the real currency after mount (avoids hydration mismatch).
  const [currency, setCurrencyState] = useState<CurrencyCode>(DEFAULT_CURRENCY);

  useEffect(() => {
    let resolved: CurrencyCode | null = null;
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && saved in CURRENCIES) resolved = saved as CurrencyCode;
    } catch {
      /* ignore */
    }
    if (!resolved) resolved = detectCurrency();
    if (resolved !== DEFAULT_CURRENCY) setCurrencyState(resolved);
  }, []);

  const setCurrency = useCallback((code: CurrencyCode) => {
    setCurrencyState(code);
    try {
      localStorage.setItem(STORAGE_KEY, code);
    } catch {
      /* ignore */
    }
  }, []);

  const format = useCallback(
    (cny: number) => formatPrice(cny, currency),
    [currency]
  );

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency, format }}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency(): CurrencyContextValue {
  const ctx = useContext(CurrencyContext);
  if (!ctx) {
    return {
      currency: DEFAULT_CURRENCY,
      setCurrency: () => {},
      format: (cny: number) => formatPrice(cny, DEFAULT_CURRENCY),
    };
  }
  return ctx;
}

/** Inline price, formatted in the visitor's active currency. */
export function Price({
  value,
  className,
}: {
  value: number;
  className?: string;
}) {
  const { format } = useCurrency();
  return <span className={className}>{format(value)}</span>;
}

/** Compact currency switcher for the header. */
export function CurrencySelect() {
  const { currency, setCurrency } = useCurrency();
  return (
    <div className="relative flex items-center">
      <select
        aria-label="Currency"
        value={currency}
        onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
        className="appearance-none bg-transparent pl-2 pr-5 py-2 text-xs tracking-wide uppercase cursor-pointer gm-transition hover:opacity-50 focus:outline-none"
      >
        {CURRENCY_LIST.map((c) => (
          <option key={c.code} value={c.code}>
            {c.code}
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-0 w-3 h-3" />
    </div>
  );
}
