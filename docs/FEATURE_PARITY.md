# Feature Parity Audit: Flutter `dirham_symbol` (v0.5.3) vs `dirham-kit` (v0.1.0)

This audit maps every public feature of the original Flutter package `dirham_symbol` (`v0.5.3`) to its JavaScript/TypeScript and React counterparts in `dirham-kit`.

## Parity Matrix

| Flutter Feature | Flutter Public API | Expected Behaviour | JS Core Equivalent | React Equivalent | Required Tests | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Symbol types | `DirhamSymbolType` (`icon`, `arabic`, `aed`, `dh`) | 4 symbol modes with auto-positioning (`arabic` suffix, others prefix) | `DirhamSymbolType`, `getDirhamSymbolText()`, `resolveSymbolPosition()` | `DirhamSymbol` | Symbol text, auto/manual positioning, 4 render modes | Implemented & Tested |
| Official Dirham symbol | `DirhamIcon`, `DirhamVectorIcon`, `DirhamCustomPainter` | Render official UAE Dirham symbol with custom size & color | `DIRHAM_SVG_PATH_DATA`, `DIRHAM_SVG_VIEWBOX`, `getDirhamSvgString()` | `DirhamIcon` (SVG, `currentColor`, `preserveAspectRatio`) | ViewBox, aspect ratio, accessible & decorative modes | Implemented & Tested |
| Single-string glyph | `DirhamFormatter.formatWithGlyph()`, `kDirhamGlyph`, `DirhamTextStyle` | Single string combining glyph + formatted amount | `formatDirhamGlyph()`, `DIRHAM_UNICODE_CHAR` (`U+20C3`) | N/A (or text + `formatDirhamGlyph`) | Unicode 18.0 `U+20C3` default + custom glyph override | Implemented & Tested |
| Currency string formatting | `DirhamFormatter.format()`, `.toDirhamString()` | Thousands grouping, smart decimals (whole vs fractional), locale, Eastern Arabic numerals | `formatDirham()`, `formatDirhamNumber()` | `DirhamPrice` | Whole/fractional, decimals, min/max digits, negative, zero, large, rounding, Arabic | Implemented & Tested |
| Compact formatting | `DirhamFormatter.formatCompact()`, `.toDirhamCompact()` | Short notation (`1.5K`, `2.5M`, `1.2B`) | `formatDirhamCompact()`, `formatDirham(..., { compact: true })` | `<DirhamPrice compact />` | K/M/B compact notation, Arabic suffix | Implemented & Tested |
| String parsing | `DirhamFormatter.parseAmount()`, `.cleanDirhamAmount()` | Extract numeric value from dirty/formatted/Arabic strings | `parseDirham()`, `fromEasternArabicNumerals()` | Accepted directly in component `amount` props | AED/د.إ/Dh/⃃, commas, European commas, Arabic/Persian digits, invalid -> `null` | Implemented & Tested |
| Fils minor-unit math | `DirhamFormatter.toFils()`, `fromFils()`, `formatFils()`, `.toFils()`, `.filsToDirham()` | Convert between AED and integer Fils (1 AED = 100 Fils) | `toFils()`, `filsToDirham()`, `filsToDirhamString()` | `DirhamInput` `onFilsChange` | Float-safe `19.99 -> 1999`, `1.005 -> 101`, unsafe integer rejection | Implemented & Tested |
| Price widget | `DirhamPrice`, `.toDirham()` | Formatted price + symbol with style & spacing | `formatDirham()` | `DirhamPrice` (`/react` & `/react/server`) | Smart decimals, compact, RTL, fallback, SSR | Implemented & Tested |
| Inline sentence text | `InlineDirhamText`, `.toDirhamText()` | Price embedded inside sentence with prefix & suffix | `formatDirham()` | `InlineDirhamText` | Prefix, suffix, inline alignment, SSR | Implemented & Tested |
| Price range | `DirhamPriceRange`, `.toDirhamRange()` | Min–max price range | `formatDirham()` | `DirhamPriceRange` (adds `separator` & `repeatSymbol`) | Repeated & single-symbol modes, custom separator | Implemented & Tested |
| E-commerce sale price | `DirhamSalePrice`, `.toDirhamSale()`, `DirhamDiscountBadgeType` | Strikethrough original price, sale price, `%` or `Save` badge, horizontal/vertical | `calculateDiscountPercentage()`, `calculateSavings()` | `DirhamSalePrice` | Percentage, saveAmount, custom badge, vertical/horizontal layouts | Implemented & Tested |
| Promotional badge | `DirhamBadge`, `.toDirhamBadge()` | Pill chip with prefix, amount, suffix, custom colors & click | N/A | `DirhamBadge` | Prefix/suffix, button semantics on `onClick`, custom styles | Implemented & Tested |
| Live currency input | `DirhamInputFormatter`, `DirhamTextField` | Real-time thousands formatting, decimal limit, min/max, clear button, callbacks | `formatDirhamInput()` | `DirhamInput` | Typing, caret preservation, paste, IME composition, clear, validation | Implemented & Tested |
| Animated price ticker | `AnimatedDirhamPrice`, `.toDirhamAnimated()` | Smoothly interpolate numeric changes | N/A | `AnimatedDirhamPrice` (RAF-based) | Reduced motion, easing, cleanup, rapid updates | Implemented & Tested |
| App-wide theme | `DirhamTheme`, `DirhamThemeData` | Inherited defaults for descendants with prop overrides | N/A | `DirhamProvider`, `useDirham()` | Provider defaults, nested providers, prop override precedence | Implemented & Tested |

## Intentional JS/Web Differences
1. **No built-in prototype modification**: Dart extension methods (`99.99.toDirham()`) are intentionally NOT replicated by mutating `Number.prototype` or `String.prototype`. Use pure functions (`formatDirham(99.99)`) and React components (`<DirhamPrice amount={99.99} />`).
2. **Strict invalid-input handling**: Unlike Flutter's `parseAmount(input, defaultValue: 0.0)`, `parseDirham()` returns `null` (or throws `DirhamInvalidAmountError` in strict mode), and `formatDirham()` throws on invalid input rather than silently turning `"abc"` or `NaN` into `"AED 0"`.
3. **SVG renderer instead of bundled `.ttf` font**: `DirhamIcon` uses the MIT-licensed vector geometry as an inline SVG instead of redistributing `dirham_font.ttf` (see `docs/ASSET_LICENSING.md`).
4. **Official Unicode 18.0 code point**: `formatDirhamGlyph()` defaults to the official Unicode 18.0 UAE Dirham Sign (`U+20C3`) instead of the custom font PUA/Latin-1 slot `\u00ea`, while allowing custom `glyph` overrides.
5. **Default locale `'en-AE'`**: Uses standard BCP 47 tag `'en-AE'` (vs Dart `intl`'s `'en_US'`).
