/**
 * Supported UAE Dirham symbol display types.
 *
 * - `'icon'`: Official UAE Dirham symbol (SVG in UI components, `'AED'` fallback in plain-text formatting).
 * - `'arabic'`: Arabic currency abbreviation (`د.إ`).
 * - `'aed'`: ISO 4217 currency code (`AED`).
 * - `'dh'`: Short Latin abbreviation (`Dh`).
 */
export type DirhamSymbolType = 'icon' | 'arabic' | 'aed' | 'dh';

/**
 * Positioning of the currency symbol relative to the numeric amount.
 *
 * - `'prefix'`: Symbol placed before the amount (e.g. `AED 100`).
 * - `'suffix'`: Symbol placed after the amount (e.g. `100 د.إ`).
 * - `'auto'`: Conventional placement — `'suffix'` for `'arabic'`, `'prefix'` for all others.
 */
export type DirhamSymbolPosition = 'prefix' | 'suffix' | 'auto';

/**
 * Explicit rounding modes supported by formatting and Fils conversion utilities.
 *
 * - `'half-expand'`: Standard commercial rounding (ties away from zero, e.g. `1.005 -> 1.01`, `-1.005 -> -1.01`).
 * - `'half-even'`: Banker's rounding (ties to nearest even digit).
 * - `'floor'`: Round toward negative infinity.
 * - `'ceil'`: Round toward positive infinity.
 * - `'trunc'`: Round toward zero (truncate fractional excess).
 */
export type DirhamRoundingMode = 'half-expand' | 'half-even' | 'floor' | 'ceil' | 'trunc';

/**
 * Discount badge display mode for sale price components.
 */
export type DirhamDiscountBadgeType = 'percentage' | 'saveAmount' | 'custom';

/**
 * Accepted input types for Dirham numeric values.
 */
export type DirhamInputValue = number | string;

/**
 * Configuration options for formatting UAE Dirham amounts.
 */
export interface FormatDirhamOptions {
  /** Symbol display type. Defaults to `'aed'` in string formatters. */
  symbolType?: DirhamSymbolType;
  /** BCP 47 locale tag (e.g. `'en-AE'`, `'ar-AE'`, `'en-US'`). Defaults to `'en-AE'`. */
  locale?: string;
  /**
   * Whether to show decimal places.
   * When omitted (`undefined`), decimals are shown automatically for fractional values
   * and omitted for whole integers (matching Flutter `dirham_symbol` v0.5.2+ smart decimals).
   */
  showDecimals?: boolean;
  /** Fixed number of decimal places. Overrides `showDecimals` when specified. */
  decimalDigits?: number;
  /** Minimum number of fraction digits (0-20). */
  minimumFractionDigits?: number;
  /** Maximum number of fraction digits (0-20). */
  maximumFractionDigits?: number;
  /** Whether to include thousands grouping separators. Defaults to `true`. */
  formatNumber?: boolean;
  /** Symbol placement relative to the formatted number. Defaults to `'auto'`. */
  symbolPosition?: DirhamSymbolPosition;
  /** Separator string between symbol and number. Defaults to `' '`. */
  symbolSpacing?: string;
  /** Convert digits and separators to Eastern Arabic numerals (`٠١٢٣٤٥٦٧٨٩`). Defaults to `false`. */
  useEasternArabicNumerals?: boolean;
  /** Format in compact notation (e.g. `1.5K`, `2.5M`). Defaults to `false`. */
  compact?: boolean;
  /** Rounding mode applied before formatting. Defaults to `'half-expand'`. */
  roundingMode?: DirhamRoundingMode;
  /** Optional custom symbol string overriding `symbolType`. */
  customSymbol?: string;
  /** Wrap output in Unicode First-Strong Isolate (`\u2068...\u2069`) for safe mixed RTL/LTR embedding. */
  rtlIsolate?: boolean;
}

/**
 * Options for `formatDirhamGlyph`.
 */
export interface FormatDirhamGlyphOptions extends Omit<FormatDirhamOptions, 'symbolType'> {
  /**
   * Unicode glyph character to use.
   * Defaults to the official Unicode 18.0 UAE Dirham Sign (`U+20C3`, `\u20c3`).
   */
  glyph?: string;
}

/**
 * Options for `parseDirham`.
 */
export interface ParseDirhamOptions {
  /** Optional BCP 47 locale hint to help disambiguate decimal vs grouping separators. */
  locale?: string;
  /** If `true`, throws `DirhamInvalidAmountError` instead of returning `null`. Defaults to `false`. */
  strict?: boolean;
}

/**
 * Options for `toFils`.
 */
export interface ToFilsOptions {
  /** Rounding mode if the input has sub-fils precision (more than 2 decimal places). Defaults to `'half-expand'`. */
  roundingMode?: DirhamRoundingMode;
}

/**
 * Options for `formatDirhamInput`.
 */
export interface FormatDirhamInputOptions {
  /** Maximum allowed decimal places. Defaults to `2`. */
  decimalDigits?: number;
  /** Whether negative numbers are allowed. Defaults to `false`. */
  allowNegative?: boolean;
  /** Optional maximum numeric amount allowed. */
  maxAmount?: number;
  /** Thousands grouping separator. Defaults to `','`. */
  thousandSeparator?: string;
  /** Decimal point separator. Defaults to `'.'`. */
  decimalSeparator?: string;
  /** Previous formatted input value (returned when a new edit is rejected). */
  previousValue?: string;
  /** Current caret offset in `rawValue` before formatting. */
  caretPosition?: number;
}

/**
 * Result returned by `formatDirhamInput`.
 */
export interface FormattedInputResult {
  /** Formatted string ready to display in an input field. */
  formatted: string;
  /** Parsed numeric value, or `null` if empty or incomplete (e.g. `"-"`). */
  numericValue: number | null;
  /** Integer Fils value, or `null` when `numericValue` is `null` or exceeds safe integer range. */
  fils: number | null;
  /** Recommended caret index in `formatted` to avoid cursor jumping. */
  caretPosition: number;
  /** `true` if the edit violated constraints (e.g. multiple decimals, `maxAmount`) and fell back to `previousValue`. */
  rejected: boolean;
}

/**
 * Options for `getDirhamSvgString`.
 */
export interface DirhamSvgOptions {
  /** Uniform size (sets height; width scales proportionally unless overridden). */
  size?: number | string;
  /** Explicit SVG width attribute. */
  width?: number | string;
  /** Explicit SVG height attribute. */
  height?: number | string;
  /** Fill color. Defaults to `'currentColor'`. */
  color?: string;
  /** Optional CSS class attribute. */
  className?: string;
  /** Accessible label (`aria-label`). Defaults to `'UAE Dirham'` when not decorative. */
  ariaLabel?: string;
  /** When `true`, marks SVG as decorative (`aria-hidden="true"`). Defaults to `false`. */
  decorative?: boolean;
  /** Optional `<title>` element text inside SVG. */
  title?: string;
}

/**
 * Options for `calculateDiscountPercentage`.
 */
export interface CalculateDiscountOptions {
  /** Number of decimal places to round percentage to. Defaults to `0` (whole integer percent). */
  decimalDigits?: number;
  /** Rounding mode. Defaults to `'half-expand'`. */
  roundingMode?: DirhamRoundingMode;
}
