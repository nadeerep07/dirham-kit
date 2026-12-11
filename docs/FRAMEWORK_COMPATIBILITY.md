# Framework Compatibility Matrix (`dirham-kit` v0.1.0)

Only environments that have been implemented and verified are listed as supported.

| Environment / Framework | Support Level | Entry Point | Verification |
| :--- | :--- | :--- | :--- |
| **Node.js (`>=18`)** | Supported (ESM & CJS) | `dirham-kit` | Unit tests + isolated tarball ESM/CJS tests |
| **Vanilla JavaScript & TypeScript** | Supported | `dirham-kit` | Strict TS (`tsc --noEmit`) + `examples/vanilla-js` |
| **React 18 & 19** | Supported (optional peerDep) | `dirham-kit/react` | Vitest + React Testing Library + SSR `renderToString` |
| **Next.js 14 / 15 App Router (RSC)** | Supported | `dirham-kit/react/server` | `next build` static export verified (zero `'use client'`) |
| **Next.js 14 / 15 Client Components** | Supported | `dirham-kit/react` | `next build` verified (`'use client'` banner) |
| **Tailwind CSS / CSS Modules / Plain CSS** | Supported | `dirham-kit/styles.css` (optional) | Zero global resets; `className` & `style` hooks |
| **Vue / Angular / Svelte / Web Components** | Core utilities only | `dirham-kit` | Dedicated framework UI adapters not yet implemented |
