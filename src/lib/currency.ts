// Currency conversion for SHAPE OF MILK.
// All product prices are stored in CNY (the base currency the catalogue is
// filled in with). At display time they are converted to the visitor's
// currency, detected from their browser region with a manual override.
//
// NOTE: exchange rates are a STATIC snapshot (see RATES_UPDATED) so the site
// needs no backend or third-party request. Refresh the `rate` values here
// periodically, or wire them to a live FX feed later.

export type CurrencyCode =
  | "CNY"
  | "USD"
  | "EUR"
  | "GBP"
  | "JPY"
  | "HKD"
  | "KRW"
  | "SGD"
  | "AUD"
  | "CAD";

export interface CurrencyInfo {
  code: CurrencyCode;
  /** Locale used for Intl number formatting */
  locale: string;
  /** 1 CNY = `rate` units of this currency */
  rate: number;
  /** Fraction digits to show */
  digits: number;
}

/** Approximate snapshot month for the rates below. */
export const RATES_UPDATED = "2026-11";

export const CURRENCIES: Record<CurrencyCode, CurrencyInfo> = {
  CNY: { code: "CNY", locale: "zh-CN", rate: 1, digits: 0 },
  USD: { code: "USD", locale: "en-US", rate: 0.14, digits: 2 },
  EUR: { code: "EUR", locale: "de-DE", rate: 0.13, digits: 2 },
  GBP: { code: "GBP", locale: "en-GB", rate: 0.11, digits: 2 },
  JPY: { code: "JPY", locale: "ja-JP", rate: 21, digits: 0 },
  HKD: { code: "HKD", locale: "zh-HK", rate: 1.09, digits: 1 },
  KRW: { code: "KRW", locale: "ko-KR", rate: 195, digits: 0 },
  SGD: { code: "SGD", locale: "en-SG", rate: 0.19, digits: 2 },
  AUD: { code: "AUD", locale: "en-AU", rate: 0.21, digits: 2 },
  CAD: { code: "CAD", locale: "en-CA", rate: 0.19, digits: 2 },
};

export const CURRENCY_LIST: CurrencyInfo[] = Object.values(CURRENCIES);

// Map an ISO region (country) code to the currency we display there.
const REGION_TO_CURRENCY: Record<string, CurrencyCode> = {
  CN: "CNY",
  US: "USD",
  GB: "GBP",
  JP: "JPY",
  HK: "HKD",
  MO: "HKD",
  KR: "KRW",
  SG: "SGD",
  AU: "AUD",
  NZ: "AUD",
  CA: "CAD",
  // Euro area (common)
  DE: "EUR",
  FR: "EUR",
  ES: "EUR",
  IT: "EUR",
  NL: "EUR",
  IE: "EUR",
  PT: "EUR",
  AT: "EUR",
  BE: "EUR",
  FI: "EUR",
  GR: "EUR",
};

export const DEFAULT_CURRENCY: CurrencyCode = "CNY";

/** Detect the visitor's currency from their browser locale region. */
export function detectCurrency(): CurrencyCode {
  if (typeof navigator === "undefined") return DEFAULT_CURRENCY;
  const langs: string[] = [
    ...(navigator.languages || []),
    navigator.language,
  ].filter(Boolean) as string[];
  for (const lang of langs) {
    let region: string | undefined;
    try {
      region = new Intl.Locale(lang).maximize().region;
    } catch {
      const parts = lang.split("-");
      region = parts[1];
    }
    if (region && REGION_TO_CURRENCY[region.toUpperCase()]) {
      return REGION_TO_CURRENCY[region.toUpperCase()];
    }
  }
  return DEFAULT_CURRENCY;
}

/** Convert a CNY amount into the given currency (numeric value). */
export function convertFromCny(cny: number, code: CurrencyCode): number {
  const info = CURRENCIES[code] ?? CURRENCIES[DEFAULT_CURRENCY];
  return cny * info.rate;
}

/** Format a CNY amount as a localized currency string in the given currency. */
export function formatPrice(cny: number, code: CurrencyCode): string {
  const info = CURRENCIES[code] ?? CURRENCIES[DEFAULT_CURRENCY];
  const value = convertFromCny(cny, info.code);
  try {
    return new Intl.NumberFormat(info.locale, {
      style: "currency",
      currency: info.code,
      minimumFractionDigits: info.digits,
      maximumFractionDigits: info.digits,
    }).format(value);
  } catch {
    return `${info.code} ${value.toFixed(info.digits)}`;
  }
}
