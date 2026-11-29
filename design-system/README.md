# SHAPE OF MILK — Design System (Figma-ready tokens)

`shape-of-milk.tokens.json` is the current website's design system in **Tokens Studio
for Figma** format (also W3C Design-Tokens compatible). Import it into Figma to get
editable **Variables** (colors, spacing, radius) and **Text Styles** (typography),
with Light/Dark as two variable modes.

Source of truth: `src/app/globals.css` + `src/app/layout.tsx` (extracted 2026-10-27).

---

## How to open it in Figma (editable)

1. In Figma, open the **Tokens Studio for Figma** plugin
   (Menu → Plugins → Find more plugins → "Tokens Studio for Figma". It's free).
2. In the plugin: **Settings → no sync** (local), then the tokens list → **⋯ / Tools → Import**.
3. Choose **Single file** and paste / upload `shape-of-milk.tokens.json`.
4. You'll see the token sets: `primitives`, `theme/light`, `theme/dark`, `typography`,
   `spacing`, `radius`, `effects`, and two themes **Light / Dark** (group "Mode").
5. Click **Export to Figma → Create variables & styles**. Everything lands as native,
   editable Figma Variables and Text Styles. Edit in the plugin → re-export to update.

> Tip: keep `primitives` as the raw palette and let `theme/light` / `theme/dark`
> reference it — editing a primitive updates every semantic token that points to it.

---

## What's inside

### 1. Color — primitives
Pure black-and-white neutral scale (Gentle Monster–inspired), plus two reds.

| Token | HEX | | Token | HEX |
|---|---|---|---|---|
| base.white | `#FFFFFF` | | neutral.600 | `#666666` |
| base.black | `#000000` | | neutral.700 | `#333333` |
| neutral.50 | `#F5F5F5` | | neutral.800 | `#1A1A1A` |
| neutral.200 | `#E5E5E5` | | neutral.900 | `#111111` |
| neutral.400 | `#CCCCCC` | | red.500 | `#D32F2F` |
| neutral.500 | `#999999` | | red.400 | `#EF4444` |

### 2. Color — semantic (Light / Dark modes)
Same token names, remapped per mode.

| Semantic | Light | Dark |
|---|---|---|
| background | white | black |
| foreground | black | white |
| card | white | `#111111` |
| primary | black | white |
| primaryForeground | white | black |
| secondary / muted / accent | `#F5F5F5` | `#1A1A1A` |
| mutedForeground | `#666666` | `#999999` |
| border / input | `#E5E5E5` | `#333333` |
| ring | black | white |
| destructive | `#D32F2F` | `#EF4444` |
| chart1–5 | `#000 → #CCC` | `#FFF → #333` |

### 3. Typography
- **Font:** `DM Sans` (Google Font, loaded weights 300 / 400 / 500). `Geist Mono` is
  referenced for mono but not actively loaded on the site.
- **Weights:** Light 300 · Book 350 (body default) · Regular 400 · Medium 500 · Bold 700.
- **Size scale (px):** xs 12 · sm 14 · base 16 · lg 18 · xl 20 · 2xl 24 · 3xl 30 ·
  4xl 36 · 5xl 48 · 6xl 60 · 7xl 72.
- **Letter-spacing:** normal 0 · body 2% · wide 2.5% · wider 5% · widest 10% · ultra 20%.
- **Text styles (composite → Figma Text Styles):**

| Style | Size | Weight | Tracking | Use |
|---|---|---|---|---|
| hero | 72 | 400 | 2.5% | Landing wordmark |
| display | 48 | 400 | 2.5% | Large display |
| h1 | 30 | 700 | 10% | Page title |
| h2 | 24 | 400 | 10% | Section heading |
| lead | 18 | 350 | 2.5% | Tagline / lead |
| body | 16 | 350 | 2% | Body |
| bodySmall | 14 | 350 | 2% | Most-used text |
| navLink | 14 | 350 | 5% | Nav links |
| button | 14 | 400 | 2.5% | Buttons |
| caption | 12 | 350 | 2.5% | Product name, price, captions |

### 4. Spacing  (8px base)
xs 4 · sm 8 · md 16 · lg 24 · xl 32 · 2xl 48 · 3xl 64 · 4xl 96 ·
container padding desktop 40 / mobile 16.

### 5. Radius
Live site uses **0 everywhere** (`radius.base = 0`). A reference scale
(sm 2 / md 4 / lg 8) is included but unused — the aesthetic is fully sharp-cornered.

### 6. Effects
- **Shadow:** subtle `0 1px 2px rgba(0,0,0,.05)` · medium `0 4px 6px rgba(0,0,0,.07)`
  (the design leans on borders, not shadows).
- **Motion:** duration fast 150ms · normal 300ms · slow 500ms;
  easing standard `cubic-bezier(.4,0,.2,1)` · enter `(0,0,.2,1)` · exit `(.4,0,1,1)`.

---

## Notes on fidelity
- Sizes reflect the **as-built** Tailwind classes actually used in the code (the earlier
  `design-extractor/` doc listed the Gentle Monster *intent* scale, which differs slightly).
- `duration` / `easing` import as "other"-type tokens (Figma has no native motion
  variable) — reference values, not auto-applied.
- Want the full native build (a documented design-system page + variable modes created
  directly in a Figma file)? That route needs the Figma connector authorized via `/mcp`;
  this same JSON is the import source for it.
