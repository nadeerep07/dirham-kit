# Dirham Kit (`dirham-kit`)

[![npm version](https://img.shields.io/npm/v/dirham-kit.svg)](https://www.npmjs.com/package/dirham-kit)
[![license](https://img.shields.io/npm/l/dirham-kit.svg)](https://github.com/nadeerep07/dirham-kit/blob/main/LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6.svg)](https://www.typescriptlang.org/)

A comprehensive, customizable UAE Dirham (AED) currency toolkit for JavaScript, TypeScript, React, and Next.js — featuring official symbol rendering, formatting, currency inputs, e-commerce components, animations, and theming.

**[Live Documentation](https://nadeerep07.github.io/dirham-kit)** · **[Interactive Playground](https://nadeerep07.github.io/dirham-kit/playground)** · **[Flutter Counterpart (`dirham_symbol`)](https://pub.dev/packages/dirham_symbol)**

## Why Dirham Kit?

- **Framework-independent core (`dirham-kit`)**: Zero runtime dependencies, zero React/DOM coupling. Works in Node.js, Edge runtimes, Vanilla JS, and TypeScript.
- **Official UAE Dirham symbol**: Distortion-free SVG renderer (`preserveAspectRatio="xMidYMid meet"`, `currentColor`) plus verified Unicode 18.0 (`U+20C3`) support.
- **Complete e-commerce & financial UI suite**: `DirhamIcon`, `DirhamSymbol`, `DirhamPrice`, `InlineDirhamText`, `DirhamPriceRange`, `DirhamSalePrice`, `DirhamBadge`, `DirhamInput`, `AnimatedDirhamPrice`, and `DirhamProvider`.
- **Granular independent customization**: Style symbol and amount independently (`symbolColor`, `amountColor`, `fontFamily`, `fontSize`, `fontWeight`, `symbolSize`, `symbolSpacing`, `verticalAlign`, `symbolPosition`, classes, and inline styles) without forcing any CSS framework.
- **Next.js App Router native**: Dedicated `dirham-kit/react/server` entry point with zero `'use client'` for React Server Components, alongside interactive client components in `dirham-kit/react`.
- **Financial correctness**: Safe integer Fils arithmetic (`toFils`, `filsToDirham`), 5 explicit rounding modes, and strict invalid-input handling (never silently coerces invalid strings to `0`).

## Installation

```bash
pnpm add dirham-kit
# or
npm install dirham-kit
```

## Quick Start

### Core Utilities (JS / TS / Node.js)

```ts
import {
  formatDirham,
  formatDirhamGlyph,
  formatDirhamCompact,
  parseDirham,
  toFils,
  filsToDirham,
  filsToDirhamString,
  calculateDiscountPercentage,
  calculateSavings,
} from 'dirham-kit';

formatDirham(1500);                               // "AED 1,500"
formatDirham(99.99);                              // "AED 99.99"
formatDirham(1500.5, { symbolType: 'arabic' });   // "1,500.50 د.إ"
formatDirhamGlyph(99.99);                         // "⃃ 99.99" (Unicode 18.0 U+20C3)
formatDirhamCompact(2500000);                     // "AED 2.5M"
parseDirham('AED 1,250.50');                      // 1250.5
toFils(19.99);                                    // 1999
filsToDirham(1999);                               // 19.99
filsToDirhamString(2500);                         // "AED 25.00"
calculateDiscountPercentage(200, 150);            // 25
calculateSavings(19.99, 14.99);                   // 5
```

### React & Next.js

```tsx
import {
  DirhamProvider,
  DirhamPrice,
  DirhamSalePrice,
  DirhamPriceRange,
  DirhamBadge,
  DirhamInput,
  AnimatedDirhamPrice,
} from 'dirham-kit/react';
import 'dirham-kit/styles.css'; // Optional

export function StorefrontExample() {
  return (
    <DirhamProvider locale="en-AE" symbolType="icon" showDecimals>
      <DirhamPrice
        amount={1250.5}
        symbolColor="#0F766E"
        amountColor="#111827"
        fontSize={24}
        fontWeight={700}
      />
      <DirhamSalePrice originalAmount={500} saleAmount={350} />
      <DirhamPriceRange minAmount={50} maxAmount={250} />
      <DirhamBadge amount={150} prefix="Free delivery over" />
      <DirhamInput defaultValue={250} showClearButton />
      <AnimatedDirhamPrice amount={1499.99} duration={500} />
    </DirhamProvider>
  );
}
```

For Next.js React Server Components, import static presentation components directly from `dirham-kit/react/server`.

## Package Entry Points

| Entry Point | Environment | Purpose |
| :--- | :--- | :--- |
| `dirham-kit` | Node.js, Edge, Browser | Pure TS formatting, parsing, Fils, SVG string, input & discount utilities |
| `dirham-kit/react` | React 18/19, Next.js Client | Full component suite, `DirhamProvider`, `DirhamInput`, `AnimatedDirhamPrice` |
| `dirham-kit/react/server` | Next.js RSC / SSR | Pure server-safe static components (zero `'use client'`) |
| `dirham-kit/styles.css` | CSS | Optional scoped `.dirham-*` stylesheet (zero global resets) |

## Documentation

- Interactive Documentation & Playground: `apps/docs` (deployable to GitHub Pages or Vercel)
- [Flutter Feature Parity](docs/FEATURE_PARITY.md)
- [Benchmarks & Bundle Sizes](docs/BENCHMARKS.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Public API Reference](docs/PUBLIC_API.md)
- [Asset Licensing & Unicode Status](docs/ASSET_LICENSING.md)
- [Testing Guide](docs/TESTING_GUIDE.md)
- [Release Process](docs/RELEASE_PROCESS.md)

## Related Projects

- Flutter counterpart: [`dirham_symbol`](https://pub.dev/packages/dirham_symbol) on pub.dev

## Author & License

Created and maintained by **Nadeer E P** ([nadeerep.in](https://www.nadeerep.in/)).
Licensed under the [MIT License](LICENSE).
