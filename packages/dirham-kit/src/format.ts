import { DEFAULT_LOCALE, DIRHAM_UNICODE_CHAR } from './constants';
import { requireValidAmount, toEasternArabicNumerals } from './parse';
import { roundAmount } from './rounding';
import { getDirhamSymbolText, resolveSymbolPosition } from './symbol';
import type {
  DirhamInputValue,
  FormatDirhamGlyphOptions,
  FormatDirhamOptions,
} from './types';

// Small bounded cache for Intl.NumberFormat instances to keep repeated formatting fast
const formatterCache = new Map<string, Intl.NumberFormat>();
const MAX_CACHE_SIZE = 128;

function getNumberFormatter(
  locale: string,
  options: Intl.NumberFormatOptions,
): Intl.NumberFormat {
  const key = `${locale}|${JSON.stringify(options)}`;
  const cached = formatterCache.get(key);
  if (cached) {
    return cached;
  }

  const formatter = new Intl.NumberFormat(locale, options);
  if (formatterCache.size >= MAX_CACHE_SIZE) {
    const firstKey = formatterCache.keys().next().value;
    if (firstKey !== undefined) {
      formatterCache.delete(firstKey);
    }
  }
  formatterCache.set(key, formatter);
  return formatter;
}

function resolveFractionDigits(
  amount: number,
  options: FormatDirhamOptions,
): { min: number; max: number } {
  const { decimalDigits, minimumFractionDigits, maximumFractionDigits, showDecimals, compact } =
    options;

  if (decimalDigits !== undefined) {
    const clamped = Math.max(0, Math.min(20, Math.trunc(decimalDigits)));
    return { min: clamped, max: clamped };
  }

  if (minimumFractionDigits !== undefined || maximumFractionDigits !== undefined) {
    const min =
      minimumFractionDigits !== undefined
        ? Math.max(0, Math.min(20, Math.trunc(minimumFractionDigits)))
        : 0;
    const max =
      maximumFractionDigits !== undefined
        ? Math.max(min, Math.min(20, Math.trunc(maximumFractionDigits)))
        : Math.max(min, 2);
    return { min, max };
  }

  if (compact) {
    return { min: 0, max: 1 };
  }

  if (showDecimals === true) {
    return { min: 2, max: 2 };
  }
  if (showDecimals === false) {
    return { min: 0, max: 0 };
  }

  // Smart default (matching Flutter dirham_symbol v0.5.2+):
  // Whole numbers omit .00; fractional numbers show 2 decimals
  const isWhole = Math.abs(amount % 1) < 1e-12;
  return isWhole ? { min: 0, max: 0 } : { min: 2, max: 2 };
}

/**
 * Formats only the numeric portion of a UAE Dirham amount (without currency symbol).
 * Useful for building custom UI layouts such as `DirhamPrice`.
 */
export function formatDirhamNumber(
  amount: DirhamInputValue,
  options: FormatDirhamOptions = {},
): string {
  const locale = options.locale ?? DEFAULT_LOCALE;
  const formatNumber = options.formatNumber ?? true;
  const compact = options.compact ?? false;
  const roundingMode = options.roundingMode ?? 'half-expand';
  const useEasternArabic = options.useEasternArabicNumerals ?? false;

  const numeric = requireValidAmount(amount, locale);
  const { min, max } = resolveFractionDigits(numeric, options);

  // Apply explicit rounding for non-compact formatting
  const valueToFormat = compact ? numeric : roundAmount(numeric, max, roundingMode);

  let formatted: string;
  if (compact) {
    const formatter = getNumberFormatter(locale, {
      notation: 'compact',
      compactDisplay: 'short',
      useGrouping: formatNumber,
      minimumFractionDigits: min,
      maximumFractionDigits: max,
    });
    formatted = formatter.format(valueToFormat);
  } else {
    const formatter = getNumberFormatter(locale, {
      style: 'decimal',
      useGrouping: formatNumber,
      minimumFractionDigits: min,
      maximumFractionDigits: max,
    });
    formatted = formatter.format(valueToFormat);
  }

  if (useEasternArabic) {
    formatted = toEasternArabicNumerals(formatted);
  }

  return formatted;
}

/**
 * Formats a UAE Dirham amount into a currency string (e.g. `"AED 1,500"`, `"AED 99.99"`, `"1,500.50 د.إ"`).
 *
 * Throws `DirhamInvalidAmountError` for invalid inputs rather than silently coercing to zero.
 */
export function formatDirham(
  amount: DirhamInputValue,
  options: FormatDirhamOptions = {},
): string {
  const symbolType = options.symbolType ?? 'aed';
  const locale = options.locale ?? DEFAULT_LOCALE;
  const symbolSpacing = options.symbolSpacing ?? ' ';
  const symbolPosition = resolveSymbolPosition(symbolType, options.symbolPosition);
  const symbol = options.customSymbol ?? getDirhamSymbolText(symbolType);

  const numeric = requireValidAmount(amount, locale);
  const isNegative = numeric < 0;
  const absFormatted = formatDirhamNumber(Math.abs(numeric), options);

  const signPrefix = isNegative ? '-' : '';
  const combined =
    symbolPosition === 'prefix'
      ? `${signPrefix}${symbol}${symbolSpacing}${absFormatted}`
      : `${signPrefix}${absFormatted}${symbolSpacing}${symbol}`;

  return options.rtlIsolate ? `\u2068${combined}\u2069` : combined;
}

/**
 * Formats a UAE Dirham amount with the official Unicode 18.0 UAE Dirham Sign (`U+20C3`, `\u20c3`)
 * or a custom glyph character (e.g. for webfont usage).
 */
export function formatDirhamGlyph(
  amount: DirhamInputValue,
  options: FormatDirhamGlyphOptions = {},
): string {
  const { glyph = DIRHAM_UNICODE_CHAR, symbolPosition = 'prefix', ...rest } = options;
  return formatDirham(amount, {
    ...rest,
    symbolType: 'icon',
    symbolPosition,
    customSymbol: glyph,
  });
}

/**
 * Formats large UAE Dirham amounts in compact notation (e.g. `"AED 1.5K"`, `"AED 2.5M"`, `"1.2B د.إ"`).
 */
export function formatDirhamCompact(
  amount: DirhamInputValue,
  options: FormatDirhamOptions = {},
): string {
  return formatDirham(amount, {
    ...options,
    compact: true,
  });
}
