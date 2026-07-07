# Wyze Security Bundle Builder

A responsive, interactive product bundle configurator built with React, TypeScript, Vite, Tailwind CSS v4, Supabase, and React Query. Users can assemble a custom home-security system by selecting cameras, monitoring plans, sensors, and accessories, with a live order-review panel that calculates pricing and savings in real time.

---

## Features

- **4-step accordion builder** — collapsible steps guide the user through cameras → plans → sensors → accessories
- **Variant selection** — color variants (White / Grey / Black) per product, tracked independently in state
- **Quantity steppers** — increment / decrement controls capped at a configurable min/max per item
- **Live review panel** — shows selected items grouped by category with running totals, savings callout, and a monthly payment estimate
- **Auto-included Hub** — the Wyze Sense Hub is automatically added (free) whenever a sensor is selected, and removed when all sensors are cleared
- **Free shipping** — appended automatically once any item is in the bundle
- **Learn More modals** — per-product detail overlays with rich descriptions
- **Save & restore** — bundle state (selections, active variants, open step) is persisted to `localStorage` and restored on page load
- **Supabase-backed catalog** — product and variant data load from Supabase tables (no static frontend product catalog)
- **React Query data layer** — asynchronous loading, retry, caching, and controlled refetch behavior
- **Fully responsive** — separate desktop card layout and mobile landscape card layout with shared CSS classes
- **No inline styles** — all styling lives in `src/index.css` (Tailwind + custom utility classes)

---

## Tech Stack

| Layer | Library / Tool |
|---|---|
| Framework | React 19 |
| Language | TypeScript 5.8 |
| Build tool | Vite 6 |
| Styling | Tailwind CSS v4 + custom CSS |
| Data source | Supabase |
| Server-state caching | React Query |
| State management | Zustand 5 |
| Animation | Motion (Framer Motion v12) |
| Icons | Lucide React |
| Font | Gilroy (via CDN) |

---

## Project Structure

```
src/
├── App.tsx                   # Root layout — accordion steps + review panel
├── main.tsx                  # React DOM entry point
├── index.css                 # Global styles, Tailwind theme, all custom utility classes
│
├── lib/
│   └── supabase.ts           # Supabase client factory
│
├── services/
│   └── product.service.ts    # ProductService (Supabase reads + mapping layer)
│
├── hooks/
│   └── useProducts.ts        # React Query hooks for products
│
├── components/
│   ├── AccordionStep.tsx     # Collapsible step wrapper with open/closed states
│   ├── BuilderSkeleton.tsx   # Loading skeleton while products load
│   ├── DataErrorState.tsx    # Error UI with retry action
│   ├── LearnMoreModal.tsx    # Product detail modal overlay
│   ├── ProductCard.tsx       # Desktop + mobile dual-layout product card
│   ├── ProductVisual.tsx     # Inline SVG illustrations for every product
│   ├── QuantityStepper.tsx   # +/− quantity control (default & review variants)
│   ├── ReviewPanel.tsx       # Live order summary with totals and checkout
│   └── VariantSelector.tsx   # Color/variant pill selector
│
├── data/
│   └── steps.ts              # Static step metadata (labels/icons only)
│
├── store/
│   └── bundleStore.ts        # Zustand store — state, actions, localStorage sync
│
├── types/
│   ├── bundle.ts             # Step + Zustand bundle state interfaces
│   └── product.ts            # Product + Variant domain interfaces

supabase/
└── products_schema.sql       # SQL schema + seed script for products and variants
```

---

## Supabase Setup

Create a `.env` file in the project root with:

```env
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key

# Optional table overrides
VITE_SUPABASE_PRODUCTS_TABLE=products
VITE_SUPABASE_VARIANTS_TABLE=product_variants
```

Run the SQL script in Supabase SQL Editor:

- `supabase/products_schema.sql`

This script creates and seeds:

- `public.products`
- `public.product_variants`

It also enables RLS and read policies for `anon` and `authenticated`.

---

## Data Flow

1. `App.tsx` calls `useProducts()`.
2. `useProducts()` uses React Query and `ProductService.getProducts()`.
3. `ProductService` fetches from Supabase and maps DB rows to typed `Product` / `Variant` objects.
4. `App.tsx` passes products to `AccordionStep` and `ReviewPanel`.
5. Zustand continues to own selection quantities, active variant, active step, and localStorage persistence.

Components do not call Supabase directly.

---

## Seeded Products

### Cameras
| Product | Price | Notes |
|---|---|---|
| Wyze Cam v4 | ~~$35.98~~ $27.98 | 2.5K, Color Night Vision, IP65; White / Grey / Black |
| Wyze Cam Pan v3 | ~~$39.98~~ $34.98 | 360° pan, 1080p, motion tracking; White / Black |
| Wyze Cam Floodlight v2 | ~~$89.98~~ $69.98 | 2K, 2000-lumen floodlights, 160° FOV; White / Black |
| Wyze Duo Cam Doorbell | $69.98 | Dual-lens, 2K + package camera |
| Wyze Battery Cam Pro | $89.98 | Wire-free, 2.5K HDR, radar motion; White / Black |

### Plans
| Product | Price |
|---|---|
| Cam Unlimited | ~~$12.99~~ $9.99/mo — all cameras, 14-day cloud |
| Cam Plus (Single Cam) | ~~$3.99~~ $2.99/mo — smart alerts for one camera |

### Sensors
| Product | Price | Notes |
|---|---|---|
| Wyze Sense Motion Sensor | $29.99 | 30 ft range, pet-friendly |
| Wyze Sense Entry Sensor (3-pack) | $24.99 | Doors, windows, cabinets |
| Wyze Sense Hub | ~~$29.92~~ **FREE** | Auto-added with any sensor |

### Accessories
| Product | Price |
|---|---|
| Wyze MicroSD Card (256GB) | $20.98 |
| Wyze Outdoor Power Adapter | $19.99 |

---

## Getting Started

**Prerequisites:** Node.js ≥ 18

```bash
# 1. Install dependencies
npm install

# 2. Configure .env (see Supabase Setup section)

# 3. Run supabase/products_schema.sql in your Supabase project

# 4. Start the development server (http://localhost:3000)
npm run dev
```

### Other scripts

```bash
npm run build     # Production build → dist/
npm run preview   # Preview the production build locally
npm run lint      # TypeScript type-check (tsc --noEmit)
```

---

## State Management

State is managed by a single Zustand store (`src/store/bundleStore.ts`) with the following shape:

```ts
{
  selectedItems:  Record<string, number>;   // "productId" or "productId_variantId" → qty
  activeVariants: Record<string, string>;   // productId → active variantId
  activeStep:     number;                   // 1–4, currently expanded accordion step
}
```

The store auto-syncs to `localStorage` on every mutation and rehydrates on page load via `loadFromLocalStorage()`.

**Key business rule:** adding any motion or entry sensor automatically inserts the Wyze Sense Hub at qty 1 (free). Removing the last sensor automatically removes the Hub.

Server-state (catalog) and client-state (bundle selections) are intentionally separated:

- Supabase + React Query: remote product catalog
- Zustand: local bundle interactions and persistence

---

## Styling Conventions

- Tailwind CSS v4 with a custom `@theme` block in `index.css` for design tokens (`--color-primary`, `--font-sans`, etc.)
- All component-specific styles (typography, card dimensions, stepper sizes) are defined as named CSS classes in `src/index.css` — no `style={{...}}` inline props anywhere in the codebase
- Responsive breakpoints use Tailwind's `sm:` prefix; the product card has a completely separate mobile-first layout rendered via `flex sm:hidden` / `hidden sm:flex`

---

## License

Apache-2.0
