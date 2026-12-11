# Public API Reference

## Core Entry (`dirham-kit`)
- **Formatting**: `formatDirham(amount, options?)`, `formatDirhamNumber(amount, options?)`, `formatDirhamGlyph(amount, options?)`, `formatDirhamCompact(amount, options?)`, `roundAmount(value, digits, mode?)`
- **Parsing & Numerals**: `parseDirham(input, options?)`, `toEasternArabicNumerals(str)`, `fromEasternArabicNumerals(str)`, `DirhamInvalidAmountError`
- **Fils Minor Units**: `toFils(amount, options?)`, `filsToDirham(fils)`, `filsToDirhamString(fils, options?)`
- **Input Formatting**: `formatDirhamInput(rawValue, options?)`
- **E-Commerce Math**: `calculateDiscountPercentage(original, sale, options?)`, `calculateSavings(original, sale)`
- **Symbol & SVG**: `getDirhamSymbolText(type)`, `resolveSymbolPosition(type, pos?)`, `getDirhamSvgString(options?)`
- **Constants**: `DIRHAM_CURRENCY_CODE`, `DIRHAM_ARABIC_SYMBOL`, `DIRHAM_SHORT_SYMBOL`, `DIRHAM_UNICODE_CODEPOINT` (`'U+20C3'`), `DIRHAM_UNICODE_CHAR` (`'\u20c3'`), `FILS_PER_DIRHAM`, `DEFAULT_LOCALE`, `DIRHAM_SVG_VIEWBOX`, `DIRHAM_SVG_ASPECT_RATIO`, `DIRHAM_SVG_PATH_DATA`, `DIRHAM_SYMBOL_METADATA`

## React Client Entry (`dirham-kit/react`)
- Components & Hooks: `DirhamProvider`, `useDirham`, `DirhamIcon`, `DirhamSymbol`, `DirhamPrice`, `InlineDirhamText`, `DirhamPriceRange`, `DirhamSalePrice`, `DirhamBadge`, `DirhamInput` (`padDecimals`, `formatOnBlur`, SSR-safe caret effect), `AnimatedDirhamPrice`
- Re-exported Types: `DirhamConfig`, `DirhamHtmlAttributes`, `DirhamPriceCommonProps`, `DirhamSymbolType`, `DirhamSymbolPosition`, `DirhamRoundingMode`, `DirhamDiscountBadgeType`, `DirhamInputValue`, `FormatDirhamOptions`, `FormatDirhamInputOptions`, `FormattedInputResult`

## React Server Entry (`dirham-kit/react/server`)
- Components: `DirhamIcon`, `DirhamSymbol`, `DirhamPrice`, `InlineDirhamText`, `DirhamPriceRange`, `DirhamSalePrice`, `DirhamBadge` (plus explicit `ServerDirhamPrice`, `ServerInlineDirhamText`, `ServerDirhamPriceRange`, `ServerDirhamSalePrice`, `ServerDirhamBadge` aliases)
- Re-exported Types: `DirhamConfig`, `DirhamHtmlAttributes`, `DirhamPriceCommonProps`, `DirhamSymbolType`, `DirhamSymbolPosition`, `DirhamRoundingMode`, `DirhamDiscountBadgeType`, `DirhamInputValue`, `FormatDirhamOptions`
- All display components forward native HTML attributes (`id`, `title`, `data-*`, `aria-*`).

## Stylesheet (`dirham-kit/styles.css`)
- Optional scoped CSS rules for `.dirham-*` elements and `--dirham-*` custom properties.
