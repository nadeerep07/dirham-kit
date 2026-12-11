// Server-safe React components (dirham-kit/react/server)
// Zero 'use client' directives and zero React Context hooks — safe for Next.js React Server Components.

import * as React from 'react';
import { renderDirhamBadge, type DirhamBadgeProps } from './DirhamBadge';
import { renderDirhamPrice, type DirhamPriceProps } from './DirhamPrice';
import { renderDirhamPriceRange, type DirhamPriceRangeProps } from './DirhamPriceRange';
import { renderDirhamSalePrice, type DirhamSalePriceProps } from './DirhamSalePrice';
import { renderInlineDirhamText, type InlineDirhamTextProps } from './InlineDirhamText';

export { DirhamIcon, type DirhamIconProps } from './DirhamIcon';
export { DirhamSymbol, type DirhamSymbolProps } from './DirhamSymbol';

/**
 * Server-safe `DirhamPrice` for React Server Components and SSR (no React Context).
 */
export function DirhamPrice(props: DirhamPriceProps): React.ReactElement {
  return renderDirhamPrice(props, {});
}

/**
 * Server-safe `InlineDirhamText` for React Server Components and SSR (no React Context).
 */
export function InlineDirhamText(props: InlineDirhamTextProps): React.ReactElement {
  return renderInlineDirhamText(props, {});
}

/**
 * Server-safe `DirhamPriceRange` for React Server Components and SSR (no React Context).
 */
export function DirhamPriceRange(props: DirhamPriceRangeProps): React.ReactElement {
  return renderDirhamPriceRange(props, {});
}

/**
 * Server-safe `DirhamSalePrice` for React Server Components and SSR (no React Context).
 */
export function DirhamSalePrice(props: DirhamSalePriceProps): React.ReactElement {
  return renderDirhamSalePrice(props, {});
}

/**
 * Server-safe `DirhamBadge` for React Server Components and SSR (no React Context).
 */
export function DirhamBadge(props: DirhamBadgeProps): React.ReactElement {
  return renderDirhamBadge(props, {});
}

// Explicit aliases for consumers who prefer disambiguating RSC imports alongside client imports
export {
  DirhamPrice as ServerDirhamPrice,
  InlineDirhamText as ServerInlineDirhamText,
  DirhamPriceRange as ServerDirhamPriceRange,
  DirhamSalePrice as ServerDirhamSalePrice,
  DirhamBadge as ServerDirhamBadge,
};

export type {
  DirhamPriceProps,
  InlineDirhamTextProps,
  DirhamPriceRangeProps,
  DirhamSalePriceProps,
  DirhamBadgeProps,
};

export type {
  DirhamConfig,
  DirhamDiscountBadgeType,
  DirhamHtmlAttributes,
  DirhamInputValue,
  DirhamPriceCommonProps,
  DirhamRoundingMode,
  DirhamSymbolPosition,
  DirhamSymbolType,
  FormatDirhamOptions,
} from './types';
