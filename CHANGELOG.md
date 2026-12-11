# Changelog

All notable changes to `dirham-kit` will be documented in this file.
This project adheres to [Semantic Versioning](https://semver.org/).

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
