import { describe, expect, it } from 'vitest';
import {
  DirhamInvalidAmountError,
  calculateDiscountPercentage,
  calculateSavings,
  filsToDirham,
  filsToDirhamString,
  formatDirhamInput,
  fromEasternArabicNumerals,
  parseDirham,
  toEasternArabicNumerals,
  toFils,
} from '../src/index';

describe('parseDirham', () => {
  it('parses numbers, numeric strings, and formatted currency strings', () => {
    expect(parseDirham(1250.5)).toBe(1250.5);
    expect(parseDirham(0)).toBe(0);
    expect(parseDirham(-0)).toBe(0);
    expect(parseDirham('1250.50')).toBe(1250.5);
    expect(parseDirham('AED 1,250.50')).toBe(1250.5);
    expect(parseDirham('1,500 د.إ')).toBe(1500);
    expect(parseDirham('Dh 49.95')).toBe(49.95);
    expect(parseDirham('\u20c3 99.99')).toBe(99.99);
    expect(parseDirham('-AED 500.25')).toBe(-500.25);
    expect(parseDirham('−250')).toBe(-250);
  });

  it('parses Eastern Arabic and Persian numerals', () => {
    expect(parseDirham('١٬٢٣٤٫٥٠ د.إ')).toBe(1234.5);
    expect(parseDirham('۱۲۳۴.۵۰')).toBe(1234.5);
    expect(toEasternArabicNumerals('12,345.67')).toBe('١٢٬٣٤٥٫٦٧');
    expect(fromEasternArabicNumerals('١٢٬٣٤٥٫٦٧')).toBe('12,345.67');
  });

  it('handles European decimal comma strings', () => {
    expect(parseDirham('1.234,56')).toBe(1234.56);
    expect(parseDirham('12,50')).toBe(12.5);
    expect(parseDirham('1,234', { locale: 'de-DE' })).toBe(1.234);
  });

  it('returns null (or throws in strict mode) for invalid inputs', () => {
    expect(parseDirham('')).toBeNull();
    expect(parseDirham('   ')).toBeNull();
    expect(parseDirham('AED')).toBeNull();
    expect(parseDirham('abc')).toBeNull();
    expect(parseDirham('12.34.56')).toBeNull();
    expect(parseDirham('1,23')).toBe(1.23);
    expect(parseDirham('1,23,45')).toBeNull();
    expect(parseDirham(Number.NaN)).toBeNull();
    expect(parseDirham(Number.POSITIVE_INFINITY)).toBeNull();
    expect(parseDirham(null)).toBeNull();
    expect(parseDirham(undefined)).toBeNull();

    expect(() => parseDirham('not-a-price', { strict: true })).toThrow(
      DirhamInvalidAmountError,
    );
  });
});

describe('Fils conversions', () => {
  it('converts Dirhams to integer Fils accurately without float drift', () => {
    expect(toFils(10.5)).toBe(1050);
    expect(toFils(19.99)).toBe(1999);
    expect(toFils(1.005)).toBe(101);
    expect(toFils('AED 1,250.75')).toBe(125075);
    expect(toFils(-25.5)).toBe(-2550);
    expect(toFils(0)).toBe(0);
  });

  it('converts Fils back to Dirhams and formatted strings', () => {
    expect(filsToDirham(1050)).toBe(10.5);
    expect(filsToDirham(0)).toBe(0);
    expect(filsToDirham(-2550)).toBe(-25.5);
    expect(filsToDirhamString(2500)).toBe('AED 25.00');
    expect(filsToDirhamString(2550, { symbolType: 'arabic' })).toBe('25.50 د.إ');
  });

  it('rejects non-integer or unsafe Fils values', () => {
    expect(() => filsToDirham(12.5)).toThrow(DirhamInvalidAmountError);
    expect(() => filsToDirham(Number.NaN)).toThrow(DirhamInvalidAmountError);
    expect(() => filsToDirham(Number.MAX_SAFE_INTEGER + 1)).toThrow(
      DirhamInvalidAmountError,
    );
    expect(() => toFils('invalid')).toThrow(DirhamInvalidAmountError);
  });
});

describe('formatDirhamInput', () => {
  it('formats live input with thousands separators and decimal limit', () => {
    const res = formatDirhamInput('1234567.899', { decimalDigits: 2 });
    expect(res.formatted).toBe('1,234,567.89');
    expect(res.numericValue).toBe(1234567.89);
    expect(res.fils).toBe(123456789);
    expect(res.rejected).toBe(false);
  });

  it('preserves caret position when commas are inserted mid-string', () => {
    // User had "123" and typed "4" at end -> "1234" (caret at 4) -> "1,234" (caret at 5)
    const r1 = formatDirhamInput('1234', { caretPosition: 4 });
    expect(r1.formatted).toBe('1,234');
    expect(r1.caretPosition).toBe(5);

    // User had "1,234" and inserted "9" after "1" -> "19,234" (raw "19,234", caret at 2) -> "19,234" (caret at 2)
    const r2 = formatDirhamInput('19,234', { caretPosition: 2 });
    expect(r2.formatted).toBe('19,234');
    expect(r2.caretPosition).toBe(2);
  });

  it('rejects multiple decimal separators and amounts exceeding maxAmount', () => {
    const dup = formatDirhamInput('12.3.4', { previousValue: '12.3' });
    expect(dup.rejected).toBe(true);
    expect(dup.formatted).toBe('12.3');

    const overMax = formatDirhamInput('1500', { maxAmount: 1000, previousValue: '150' });
    expect(overMax.rejected).toBe(true);
    expect(overMax.formatted).toBe('150');
  });

  it('normalizes Eastern Arabic digits in input', () => {
    const res = formatDirhamInput('١٢٣٤٫٥');
    expect(res.formatted).toBe('1,234.5');
    expect(res.numericValue).toBe(1234.5);
  });
});

describe('discount calculations', () => {
  it('calculates discount percentage and exact Fils-based savings', () => {
    expect(calculateDiscountPercentage(200, 150)).toBe(25);
    expect(calculateDiscountPercentage(100, 120)).toBe(0);
    expect(calculateDiscountPercentage(0, 50)).toBe(0);
    expect(calculateSavings(19.99, 14.99)).toBe(5);
    expect(calculateSavings(100, 120)).toBe(0);
  });
});
