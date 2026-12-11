# Changelog

All notable changes to `dirham-kit` will be documented in this file.
This project adheres to [Semantic Versioning](https://semver.org/).

## [0.1.2] - 2026-12-11 (Pending Release)

### Added
- **HTML Attribute Passthrough**: `DirhamPrice`, `DirhamSymbol`, `InlineDirhamText`, `DirhamPriceRange`, `DirhamSalePrice`, and `DirhamBadge` now forward native HTML attributes (`id`, `title`, `data-testid`, `data-*`, `aria-*`, `role`, `tabIndex`, etc.) to their root element without leaking internal configuration props.
- **Currency Input Decimal Padding**: Added `padDecimals` and `formatOnBlur` props to `DirhamInput` so controlled and uncontrolled inputs can display fixed trailing zeros (e.g. `1250.5` -> `"1,250.50"`) without disrupting caret position while actively typing.
- **Shared Type Re-exports**: Re-exported `DirhamSymbolType`, `DirhamSymbolPosition`, `DirhamRoundingMode`, `DirhamDiscountBadgeType`, `DirhamInputValue`, `DirhamHtmlAttributes`, and `FormatDirhamOptions` from both `dirham-kit/react` and `dirham-kit/react/server`.
- **Consistent Server Component Exports**: `dirham-kit/react/server` now declares canonical `DirhamPrice`, `InlineDirhamText`, `DirhamPriceRange`, `DirhamSalePrice`, and `DirhamBadge` functions alongside explicit `Server*` aliases.

### Fixed
- **SSR-Safe Layout Effect**: Replaced direct `React.useLayoutEffect` in `DirhamInput` with an isomorphic layout effect (`useLayoutEffect` on client, `useEffect` on server) to eliminate React 18 SSR warnings while preserving client caret restoration.
- **Controlled Negative Typing**: Fixed `DirhamInput` preserving a lone `"-"` while typing negative numbers in controlled mode when `allowNegative` is enabled.

## [0.1.1] - 2026-12-11

### Changed
- Updated package homepage to live documentation & interactive playground (`https://nadeerep07.github.io/dirham-kit`).
- Refined npm README header with badges and direct links to live docs and playground.

## [0.1.0] - 2026-12-11

### Added
- Framework-independent TypeScript core (`dirham-kit`):
  - `formatDirham`, `formatDirhamNumber`, `formatDirhamGlyph`, `formatDirhamCompact`, `roundAmount`
  - `parseDirham`, `toEasternArabicNumerals`, `fromEasternArabicNumerals`, `DirhamInvalidAmountError`
  - Safe integer Fils conversion: `toFils`, `filsToDirham`, `filsToDirhamString`
  - Caret-preserving live input formatter: `formatDirhamInput`
  - E-commerce math: `calculateDiscountPercentage`, `calculateSavings`
  - Official SVG symbol generator (`getDirhamSvgString`) and Unicode 18.0 (`U+20C3`) constants
- Full React component suite (`dirham-kit/react`) and RSC-safe entry (`dirham-kit/react/server`):
  - `DirhamIcon`, `DirhamSymbol`, `DirhamPrice`, `InlineDirhamText`, `DirhamPriceRange`, `DirhamSalePrice`, `DirhamBadge`, `DirhamInput`, `AnimatedDirhamPrice`, `DirhamProvider`, `useDirham`
  - Independent `symbolColor`, `amountColor`, `fontFamily`, `verticalAlign`, `symbolStyle`, `amountStyle`, `symbolClassName`, and `amountClassName` customization props
- Optional scoped CSS stylesheet (`dirham-kit/styles.css`)
- Independently deployable Next.js App Router documentation website & 10-demo interactive playground (`apps/docs`)
- Five example applications (`vanilla-js`, `react-vite`, `nextjs-app`, `ecommerce`, `business-dashboard`)
