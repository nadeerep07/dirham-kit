import { toFils } from './fils';
import { fromEasternArabicNumerals } from './parse';
import type { FormatDirhamInputOptions, FormattedInputResult } from './types';

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function addThousandsSeparators(integerDigits: string, separator: string): string {
  if (integerDigits.length <= 3) {
    return integerDigits;
  }
  return integerDigits.replace(/\B(?=(\d{3})+(?!\d))/g, separator);
}

/**
 * Formats live user input for UAE Dirham currency fields while preserving caret position.
 *
 * Features:
 * - Real-time thousands separator formatting (`1,250.00`)
 * - Configurable decimal precision (default `2`)
 * - Optional negative numbers and `maxAmount` enforcement
 * - Eastern Arabic numeral normalization on paste/typing
 * - Caret index mapping that prevents cursor jumping when grouping separators are inserted/removed
 */
export function formatDirhamInput(
  rawValue: string,
  options: FormatDirhamInputOptions = {},
): FormattedInputResult {
  const {
    decimalDigits = 2,
    allowNegative = false,
    maxAmount,
    thousandSeparator = ',',
    decimalSeparator = '.',
    previousValue = '',
    caretPosition = rawValue.length,
  } = options;

  const safeDecimalDigits = Math.max(0, Math.trunc(decimalDigits));

  if (rawValue === '') {
    return {
      formatted: '',
      numericValue: null,
      fils: null,
      caretPosition: 0,
      rejected: false,
    };
  }

  // Normalize Eastern Arabic digits & separators first
  const normalizedRaw = fromEasternArabicNumerals(rawValue);
  const clampedCaret = Math.max(0, Math.min(caretPosition, normalizedRaw.length));

  // Count how many significant characters (digits, decimal sep, leading minus) appear before the caret
  const prefixBeforeCaret = normalizedRaw.slice(0, clampedCaret);
  const decRegex = new RegExp(escapeRegex(decimalSeparator), 'g');

  // Determine leading negative sign
  const trimmedStart = normalizedRaw.trimStart();
  const isNegative = allowNegative && trimmedStart.startsWith('-');

  // Keep only digits and the configured decimal separator
  const allowedPattern =
    safeDecimalDigits > 0
      ? new RegExp(`[^0-9${escapeRegex(decimalSeparator)}]`, 'g')
      : /[^0-9]/g;

  const cleaned = normalizedRaw.replace(allowedPattern, '');

  // Handle lone "-" while user is starting to type a negative amount
  if (isNegative && cleaned === '') {
    return {
      formatted: '-',
      numericValue: null,
      fils: null,
      caretPosition: 1,
      rejected: false,
    };
  }

  // Reject multiple decimal separators
  const decimalMatches = cleaned.match(decRegex);
  if (decimalMatches && decimalMatches.length > 1) {
    const prevNumeric = parseCleanInput(previousValue, thousandSeparator, decimalSeparator);
    return {
      formatted: previousValue,
      numericValue: prevNumeric,
      fils: safeToFils(prevNumeric),
      caretPosition: Math.min(clampedCaret, previousValue.length),
      rejected: true,
    };
  }

  const parts = safeDecimalDigits > 0 ? cleaned.split(decimalSeparator) : [cleaned];
  let integerPart = parts[0] ?? '';
  const hasDecimal = parts.length > 1;
  let decimalPart = hasDecimal ? (parts[1] ?? '') : '';

  // Strip redundant leading zeros (e.g. "007" -> "7", keep "0" in "0.5")
  if (integerPart.length > 1) {
    integerPart = integerPart.replace(/^0+(?=\d)/, '');
  }
  // If user typed ".5", normalize integer part to "0"
  if (integerPart === '' && hasDecimal) {
    integerPart = '0';
  }

  // Enforce max decimal digits
  if (decimalPart.length > safeDecimalDigits) {
    decimalPart = decimalPart.slice(0, safeDecimalDigits);
  }

  // Parse candidate numeric value
  const candidateStr = `${isNegative ? '-' : ''}${integerPart}${hasDecimal && decimalPart ? `.${decimalPart}` : ''}`;
  const numericValue =
    integerPart === '' && decimalPart === '' ? null : Number(candidateStr);

  // Enforce maxAmount if specified
  if (
    numericValue !== null &&
    Number.isFinite(numericValue) &&
    maxAmount !== undefined &&
    Math.abs(numericValue) > maxAmount
  ) {
    const prevNumeric = parseCleanInput(previousValue, thousandSeparator, decimalSeparator);
    return {
      formatted: previousValue,
      numericValue: prevNumeric,
      fils: safeToFils(prevNumeric),
      caretPosition: Math.min(clampedCaret, previousValue.length),
      rejected: true,
    };
  }

  // Build formatted string
  const formattedInt = addThousandsSeparators(integerPart, thousandSeparator);
  let formatted = '';
  if (isNegative) {
    formatted += '-';
  }
  formatted += formattedInt;
  if (hasDecimal) {
    formatted += decimalSeparator + decimalPart;
  }

  // Map caret position by counting significant tokens before the original caret
  const sigCharsBeforeCaret = countSignificantChars(
    prefixBeforeCaret,
    decimalSeparator,
    allowNegative,
  );
  const nextCaret = findCaretOffsetForSignificantCount(
    formatted,
    sigCharsBeforeCaret,
    thousandSeparator,
  );

  const finalNumeric =
    numericValue !== null && Number.isFinite(numericValue)
      ? Object.is(numericValue, -0)
        ? 0
        : numericValue
      : null;

  return {
    formatted,
    numericValue: finalNumeric,
    fils: safeToFils(finalNumeric),
    caretPosition: nextCaret,
    rejected: false,
  };
}

function countSignificantChars(
  text: string,
  decimalSeparator: string,
  allowNegative: boolean,
): number {
  let count = 0;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i]!;
    if ((ch >= '0' && ch <= '9') || ch === decimalSeparator || (allowNegative && ch === '-')) {
      count++;
    }
  }
  return count;
}

function findCaretOffsetForSignificantCount(
  formatted: string,
  targetCount: number,
  thousandSeparator: string,
): number {
  if (targetCount <= 0) {
    return 0;
  }
  let seen = 0;
  for (let i = 0; i < formatted.length; i++) {
    if (formatted[i] !== thousandSeparator) {
      seen++;
      if (seen === targetCount) {
        return i + 1;
      }
    }
  }
  return formatted.length;
}

function parseCleanInput(
  value: string,
  thousandSeparator: string,
  decimalSeparator: string,
): number | null {
  if (!value || value === '-') {
    return null;
  }
  const stripped = value
    .split(thousandSeparator)
    .join('')
    .replace(decimalSeparator, '.');
  const num = Number(stripped);
  return Number.isFinite(num) ? num : null;
}

function safeToFils(value: number | null): number | null {
  if (value === null) {
    return null;
  }
  try {
    return toFils(value);
  } catch {
    return null;
  }
}
