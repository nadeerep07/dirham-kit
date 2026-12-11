# Architecture

## Monorepo Layout
- `packages/dirham-kit` — Published npm package (`dirham-kit`).
- `apps/docs` — Next.js App Router documentation website & interactive playground (deployable to GitHub Pages or Vercel).
- `examples/*` — Five real-world consumer examples (`vanilla-js`, `react-vite`, `nextjs-app`, `ecommerce`, `business-dashboard`).

## Layered Design
1. **Framework-Independent Core (`src/*.ts`)**
   - Pure TypeScript with zero runtime dependencies.
   - Built with `Intl.NumberFormat` (bounded LRU-style cache), explicit rounding (`src/rounding.ts`), safe integer Fils arithmetic (`src/fils.ts`), strict parsing (`src/parse.ts`), caret-preserving input formatting (`src/input.ts`), and SVG string generation (`src/symbol.ts`).
   - Designed so future Vue, Angular, or Svelte adapters can wrap the core directly.

2. **Server-Safe React Entry (`src/react/server.ts` -> `dirham-kit/react/server`)**
   - Exports static presentation components (`DirhamIcon`, `DirhamSymbol`, `DirhamPrice`, `InlineDirhamText`, `DirhamPriceRange`, `DirhamSalePrice`, `DirhamBadge`).
   - Zero `'use client'` directives and zero React Context hooks — executes natively inside Next.js React Server Components.

3. **Full React Entry (`src/react/index.ts` -> `dirham-kit/react`)**
   - Marked with `'use client'` banner for Next.js App Router client boundaries.
   - Exports `DirhamProvider`, `useDirham`, `DirhamInput`, `AnimatedDirhamPrice`, plus provider-aware versions of all static components.

4. **Scoped Stylesheet (`src/styles.css` -> `dirham-kit/styles.css`)**
   - Optional CSS using `.dirham-*` class selectors and CSS custom properties. Zero global resets.
