import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';
import type {
  DirhamDiscountBadgeType,
  DirhamInputValue,
  DirhamRoundingMode,
  DirhamSymbolPosition,
  DirhamSymbolType,
  FormatDirhamInputOptions,
  FormatDirhamOptions,
  FormattedInputResult,
} from '../types';

/**
 * Shared configuration accepted by `DirhamProvider` and individual Dirham React components.
 * Component props always override provider defaults.
 */
export interface DirhamConfig {
  /** Symbol display type (`'icon' | 'arabic' | 'aed' | 'dh'`). Defaults to `'icon'`. */
  symbolType?: DirhamSymbolType;
  /** BCP 47 locale tag (e.g. `'en-AE'`, `'ar-AE'`). Defaults to `'en-AE'`. */
  locale?: string;
  /** Whether to show decimal places. When omitted, fractional values show 2 decimals and whole numbers omit `.00`. */
  showDecimals?: boolean;
  /** Fixed number of decimal places (overrides `showDecimals`). */
  decimalDigits?: number;
  /** Minimum fraction digits. */
  minimumFractionDigits?: number;
  /** Maximum fraction digits. */
  maximumFractionDigits?: number;
  /** Whether to format numbers with thousands grouping separators. Defaults to `true`. */
  formatNumber?: boolean;
  /** Format in compact notation (`1.5K`, `2.5M`). Defaults to `false`. */
  compact?: boolean;
  /** Position of the symbol relative to the amount (`'prefix' | 'suffix' | 'auto'`). */
  symbolPosition?: DirhamSymbolPosition;
  /** Gap between symbol and amount (CSS length or number in px). Defaults to `'0.25em'`. */
  symbolSpacing?: number | string;
  /** Custom symbol size (CSS length or number in px). Defaults to `'0.95em'` for icon. */
  symbolSize?: number | string;
  /** Convert digits to Eastern Arabic numerals (`٠١٢٣٤٥٦٧٨٩`). */
  useEasternArabicNumerals?: boolean;
  /** Explicit rounding mode. Defaults to `'half-expand'`. */
  roundingMode?: DirhamRoundingMode;
  /** Font family applied to the container (inherits surrounding font by default). */
  fontFamily?: CSSProperties['fontFamily'];
  /** Font size applied to the container. */
  fontSize?: number | string;
  /** Font weight applied to the container. */
  fontWeight?: CSSProperties['fontWeight'];
  /** Shared text and icon color (inherits `currentColor` by default). */
  color?: string;
  /** Independent color for the currency symbol (overrides `color` on the symbol). */
  symbolColor?: string;
  /** Independent color for the formatted amount (overrides `color` on the amount). */
  amountColor?: string;
  /** Vertical alignment of the symbol relative to surrounding text (e.g. `'-0.125em'`, `'middle'`). */
  verticalAlign?: CSSProperties['verticalAlign'];
  /** Custom CSS class for the root element. */
  className?: string;
  /** Inline styles for the root element. */
  style?: CSSProperties;
  /** Custom CSS class for the currency symbol element. */
  symbolClassName?: string;
  /** Custom CSS class for the formatted amount element. */
  amountClassName?: string;
  /** Inline styles for the currency symbol element. */
  symbolStyle?: CSSProperties;
  /** Inline styles for the formatted amount element. */
  amountStyle?: CSSProperties;
}

/**
 * Native HTML attributes forwarded to the rendered root element (`id`, `title`, `data-*`, `aria-*`, etc.).
 */
export type DirhamHtmlAttributes = Omit<
  HTMLAttributes<HTMLElement>,
  'color' | 'prefix' | 'style' | 'className' | 'dir' | 'children'
> & {
  [key: `data-${string}`]: string | number | boolean | undefined;
};

/**
 * Common props shared by price-rendering React components.
 */
export interface DirhamPriceCommonProps extends DirhamConfig, DirhamHtmlAttributes {
  /** Optional prefix content rendered before the formatted price. */
  prefix?: ReactNode;
  /** Optional suffix content rendered after the formatted price. */
  suffix?: ReactNode;
  /** Optional fallback content rendered if `amount` is invalid (instead of throwing). */
  fallback?: ReactNode;
  /** Optional text direction (`'ltr' | 'rtl' | 'auto'`). */
  dir?: 'ltr' | 'rtl' | 'auto';
}

const DIRHAM_CONFIG_KEYS: ReadonlySet<string> = new Set<keyof DirhamConfig>([
  'symbolType',
  'locale',
  'showDecimals',
  'decimalDigits',
  'minimumFractionDigits',
  'maximumFractionDigits',
  'formatNumber',
  'compact',
  'symbolPosition',
  'symbolSpacing',
  'symbolSize',
  'useEasternArabicNumerals',
  'roundingMode',
  'fontFamily',
  'fontSize',
  'fontWeight',
  'color',
  'symbolColor',
  'amountColor',
  'verticalAlign',
  'className',
  'style',
  'symbolClassName',
  'amountClassName',
  'symbolStyle',
  'amountStyle',
]);

/**
 * Splits a component's props into `DirhamConfig` props and native HTML attributes
 * so non-DOM configuration props are never leaked onto rendered HTML elements.
 */
export function splitConfigAndHtmlProps<T extends Record<string, unknown>>(
  props: T,
): { configProps: DirhamConfig; htmlProps: DirhamHtmlAttributes } {
  const configProps: Record<string, unknown> = {};
  const htmlProps: Record<string, unknown> = {};

  for (const [key, value] of Object.entries(props)) {
    if (DIRHAM_CONFIG_KEYS.has(key)) {
      configProps[key] = value;
    } else {
      htmlProps[key] = value;
    }
  }

  return {
    configProps: configProps as DirhamConfig,
    htmlProps: htmlProps as DirhamHtmlAttributes,
  };
}

export type {
  DirhamDiscountBadgeType,
  DirhamInputValue,
  DirhamRoundingMode,
  DirhamSymbolPosition,
  DirhamSymbolType,
  FormatDirhamInputOptions,
  FormatDirhamOptions,
  FormattedInputResult,
};
