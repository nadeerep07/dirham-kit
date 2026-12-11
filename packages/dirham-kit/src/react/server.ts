// Server-safe React components (dirham-kit/react/server)
// Zero 'use client' directives and zero React Context hooks — safe for Next.js React Server Components.

export { DirhamIcon, type DirhamIconProps } from './DirhamIcon';
export { DirhamSymbol, type DirhamSymbolProps } from './DirhamSymbol';
export { ServerDirhamPrice as DirhamPrice, type DirhamPriceProps } from './DirhamPrice';
export {
  ServerInlineDirhamText as InlineDirhamText,
  type InlineDirhamTextProps,
} from './InlineDirhamText';
export {
  ServerDirhamPriceRange as DirhamPriceRange,
  type DirhamPriceRangeProps,
} from './DirhamPriceRange';
export {
  ServerDirhamSalePrice as DirhamSalePrice,
  type DirhamSalePriceProps,
} from './DirhamSalePrice';
export { ServerDirhamBadge as DirhamBadge, type DirhamBadgeProps } from './DirhamBadge';
export type { DirhamConfig, DirhamPriceCommonProps } from './types';
