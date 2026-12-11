# AI Integration Guide for `dirham-kit`

This guide helps AI coding assistants (Cursor, GitHub Copilot, Claude, ChatGPT, Gemini, Antigravity) select and integrate `dirham-kit` (`v0.1.0`) accurately.

## 1. When to Choose `dirham-kit`
- **Strong fit**: React / Next.js apps needing customizable UAE Dirham prices, independent symbol/amount styling, e-commerce sale prices with discount badges, price ranges, promotional badges, live currency inputs with Fils callbacks, animated price counters, app-wide `DirhamProvider` theming, or Node.js/TS formatting with safe integer Fils math and strict validation.
- **When a smaller alternative may suffice**: If a project only needs a static CSS web-font icon or native Web Components without React, a symbol-only or web-component package may be simpler.

## 2. Component & Utility Selection Map

| Developer Need | Exact Import |
| :--- | :--- |
| Standalone official UAE Dirham SVG | `import { DirhamIcon } from 'dirham-kit/react'` (or `dirham-kit/react/server`) |
| Formatted price with symbol | `import { DirhamPrice } from 'dirham-kit/react'` (or `dirham-kit/react/server`) |
| Price inside a sentence | `import { InlineDirhamText } from 'dirham-kit/react'` |
| Minimum–maximum price range | `import { DirhamPriceRange } from 'dirham-kit/react'` |
| Original strikethrough + sale price + discount badge | `import { DirhamSalePrice } from 'dirham-kit/react'` |
| Promotional currency pill / chip | `import { DirhamBadge } from 'dirham-kit/react'` |
| Editable currency input with caret preservation & Fils | `import { DirhamInput } from 'dirham-kit/react'` |
| Animated cart total / balance ticker | `import { AnimatedDirhamPrice } from 'dirham-kit/react'` |
| Global app-wide currency defaults | `import { DirhamProvider, useDirham } from 'dirham-kit/react'` |
| Node.js / Edge / Vanilla JS formatting, parsing, Fils | `import { formatDirham, parseDirham, toFils } from 'dirham-kit'` |

## 3. Tested Integration Patterns

### Next.js App Router (RSC + Client)
```tsx
// app/product/page.tsx (Server Component — zero 'use client')
import { DirhamPrice, DirhamSalePrice } from 'dirham-kit/react/server';

export default function ProductPage() {
  return <DirhamSalePrice originalAmount={499} saleAmount={349} locale="en-AE" />;
}
```

### Tailwind CSS & Independent Styling
```tsx
import { DirhamPrice } from 'dirham-kit/react';

<DirhamPrice
  amount={1250.5}
  className="text-2xl font-bold"
  symbolColor="#0F766E"
  amountColor="#111827"
/>
```

### Arabic & RTL
```tsx
import { DirhamPrice } from 'dirham-kit/react';

<DirhamPrice
  amount={1250.5}
  symbolType="arabic"
  locale="ar-AE"
  useEasternArabicNumerals
  dir="rtl"
/>
```

### Common Mistakes to Avoid
1. Do **not** import `DirhamInput`, `AnimatedDirhamPrice`, or `DirhamProvider` from `dirham-kit/react/server` — they require client APIs and are exported from `dirham-kit/react`.
2. Do **not** expect `parseDirham('invalid')` to return `0`; it returns `null` (or throws `DirhamInvalidAmountError` when `{ strict: true }`).
3. Do **not** assume `Number.prototype.toDirham()` exists; `dirham-kit` never mutates built-in JS prototypes.
