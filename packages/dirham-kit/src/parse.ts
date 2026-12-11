import type { DirhamInputValue, ParseDirhamOptions } from './types';

/**
 * Error thrown when a UAE Dirham amount or Fils value is invalid or out of safe bounds.
 */
export class DirhamInvalidAmountError extends Error {
  public readonly input: unknown;

  constructor(input: unknown, message?: string) {
    super(message ?? `Invalid UAE Dirham amount: ${String(input)}`);
    this.name = 'DirhamInvalidAmountError';
    this.input = input;
  }
}

const WESTERN_TO_EASTERN: Record<string, string> = {
  '0': '٠',
  '1': '١',
  '2': '٢',
  '3': '٣',
  '4': '٤',
  '5': '٥',
  '6': '٦',
  '7': '٧',
  '8': '٨',
  '9': '٩',
  '.': '٫',
  ',': '٬',
};

const EASTERN_TO_WESTERN: Record<string, string> = {
  // Eastern Arabic-Indic digits (U+0660-U+0669)
  '٠': '0',
  '١': '1',
  '٢': '2',
  '٣': '3',
  '٤': '4',
  '٥': '5',
  '٦': '6',
  '٧': '7',
  '٨': '8',
  '٩': '9',
  // Extended Arabic-Indic / Persian digits (U+06F0-U+06F9)
  '۰': '0',
  '۱': '1',
  '۲': '2',
  '۳': '3',
  '۴': '4',
  '۵': '5',
  '۶': '6',
  '۷': '7',
  '۸': '8',
  '۹': '9',
  // Arabic decimal & thousands separators
  '٫': '.',
  '٬': ',',
  // Unicode minus signs
  '−': '-',
  '﹣': '-',
  '－': '-',
};

/**
 * Converts Western digits and separators (`0-9`, `.`, `,`) to Eastern Arabic numerals (`٠-٩`, `٫`, `٬`).
 */
export function toEasternArabicNumerals(input: string): string {
  let out = '';
  for (let i = 0; i < input.length; i++) {
    const ch = input[i]!;
    out += WESTERN_TO_EASTERN[ch] ?? ch;
  }
  return out;
}

/**
 * Converts Eastern Arabic / Persian numerals and Arabic separators back to standard ASCII characters.
 */
export function fromEasternArabicNumerals(input: string): string {
  let out = '';
  for (let i = 0; i < input.length; i++) {
    const ch = input[i]!;
    out += EASTERN_TO_WESTERN[ch] ?? ch;
  }
  return out;
}

// Known currency tokens & bidi/whitespace characters that may appear in formatted Dirham strings.
const BIDI_AND_INVISIBLE_REGEX = /[\u200e\u200f\u061c\u202a-\u202e\u2066-\u2069\ufeff]/g;
const CURRENCY_TOKEN_REGEX = /(?:د\.إ\.?|د\.إ|AED|Dhs?\.?|DHS\.?|\u20c3|\u00ea)/gi;

/**
 * Parses a number, numeric string, or formatted UAE Dirham currency string into a finite `number`.
 *
 * Returns `null` when input is invalid (never silently coerces invalid strings to `0`).
 * Set `{ strict: true }` to throw `DirhamInvalidAmountError` instead.
 *
 * Examples:
 * - `parseDirham(1250.5)` -> `1250.5`
 * - `parseDirham("AED 1,250.50")` -> `1250.5`
 * - `parseDirham("1,500 د.إ")` -> `1500`
 * - `parseDirham("١٬٢٣٤٫٥٠ د.إ")` -> `1234.5`
 * - `parseDirham("⃃ 99.99")` -> `99.99`
 * - `parseDirham("invalid")` -> `null`
 */
export function parseDirham(
  input: DirhamInputValue | null | undefined,
  options: ParseDirhamOptions = {},
): number | null {
  const fail = (reason?: string): null => {
    if (options.strict) {
      throw new DirhamInvalidAmountError(input, reason);
    }
    return null;
  };

  if (input === null || input === undefined) {
    return fail('Amount cannot be null or undefined.');
  }

  if (typeof input === 'number') {
    if (!Number.isFinite(input)) {
      return fail(`Amount must be a finite number, received ${input}.`);
    }
    return Object.is(input, -0) ? 0 : input;
  }

  if (typeof input !== 'string') {
    return fail(`Unsupported amount type: ${typeof input}.`);
  }

  // Strip bidi control chars and trim
  let normalized = input.replace(BIDI_AND_INVISIBLE_REGEX, '').trim();
  if (normalized.length === 0) {
    return fail('Amount string is empty.');
  }

  // Normalize Eastern Arabic / Persian digits & separators
  normalized = fromEasternArabicNumerals(normalized);

  // Remove known Dirham currency symbols/codes
  normalized = normalized.replace(CURRENCY_TOKEN_REGEX, '').trim();

  // Remove normal spaces, NBSP, narrow NBSP, thin space (used as thousands separators in some locales)
  normalized = normalized.replace(/[\s\u00a0\u202f\u2009]/g, '');

  if (normalized.length === 0) {
    return fail(`No numeric value found in "${input}".`);
  }

  // Extract optional leading sign
  let sign = 1;
  if (normalized.startsWith('-')) {
    sign = -1;
    normalized = normalized.slice(1);
  } else if (normalized.startsWith('+')) {
    normalized = normalized.slice(1);
  }

  if (normalized.length === 0) {
    return fail(`No digits found in "${input}".`);
  }

  // Only digits, dots, and commas are allowed after stripping currency tokens & sign
  if (/[^0-9.,]/.test(normalized)) {
    return fail(`Unexpected characters in amount "${input}".`);
  }

  // Disambiguate '.' and ',' separators
  const hasDot = normalized.includes('.');
  const hasComma = normalized.includes(',');

  if (hasDot && hasComma) {
    const lastDot = normalized.lastIndexOf('.');
    const lastComma = normalized.lastIndexOf(',');
    if (lastComma > lastDot) {
      // European format: 1.234,56 -> 1234.56
      normalized = normalized.replace(/\./g, '').replace(',', '.');
    } else {
      // Standard format: 1,234.56 -> 1234.56
      normalized = normalized.replace(/,/g, '');
    }
  } else if (hasComma && !hasDot) {
    const parts = normalized.split(',');
    const useCommaAsDecimal =
      options.locale !== undefined &&
      /^(de|fr|es|it|nl|pt|ru|tr|pl|sv|da|nb|fi)\b/i.test(options.locale);

    if (parts.length === 2 && parts[1]!.length !== 3) {
      // Single comma not followed by 3 digits -> treat as decimal separator (e.g. "12,50")
      normalized = `${parts[0]}.${parts[1]}`;
    } else if (parts.length === 2 && useCommaAsDecimal) {
      normalized = `${parts[0]}.${parts[1]}`;
    } else {
      // Thousands grouping commas (e.g. "1,500" or "1,234,567")
      // Validate grouping lengths after first group
      for (let i = 1; i < parts.length; i++) {
        if (parts[i]!.length !== 3) {
          return fail(`Malformed grouping separators in "${input}".`);
        }
      }
      normalized = parts.join('');
    }
  }

  // Must now be a valid decimal number with at most one '.' and at least one digit
  if (!/^(?:\d+\.?\d*|\.\d+)$/.test(normalized)) {
    return fail(`Malformed numeric string "${input}".`);
  }

  const parsed = Number(normalized) * sign;
  if (!Number.isFinite(parsed)) {
    return fail(`Amount out of finite number range: "${input}".`);
  }

  return Object.is(parsed, -0) ? 0 : parsed;
}

/**
 * Internal helper that parses an amount strictly, throwing `DirhamInvalidAmountError` if invalid.
 */
export function requireValidAmount(input: DirhamInputValue, locale?: string): number {
  const parsed = parseDirham(input, { locale, strict: true });
  if (parsed === null) {
    throw new DirhamInvalidAmountError(input);
  }
  return parsed;
}
