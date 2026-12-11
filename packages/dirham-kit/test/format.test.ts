import { describe, expect, it } from 'vitest';
import {
  DIRHAM_UNICODE_CHAR,
  DirhamInvalidAmountError,
  formatDirham,
  formatDirhamCompact,
  formatDirhamGlyph,
  formatDirhamNumber,
  getDirhamSvgString,
  getDirhamSymbolText,
  resolveSymbolPosition,
} from '../src/index';

describe('formatDirham', () => {
  it('formats whole numbers cleanly without decimals by default (smart decimals)', () => {
    expect(formatDirham(1500)).toBe('AED 1,500');
    expect(formatDirham(0)).toBe('AED 0');
    expect(formatDirham(-0)).toBe('AED 0');
  });

  it('preserves decimals automatically for fractional numbers', () => {
    expect(formatDirham(99.99)).toBe('AED 99.99');
    expect(formatDirham(1500.5)).toBe('AED 1,500.50');
  });

  it('respects showDecimals, decimalDigits, and min/max fraction digits', () => {
    expect(formatDirham(1500, { showDecimals: true })).toBe('AED 1,500.00');
    expect(formatDirham(99.99, { showDecimals: false })).toBe('AED 100');
    expect(formatDirham(99.995, { decimalDigits: 3 })).toBe('AED 99.995');
    expect(
      formatDirham(99.5, { minimumFractionDigits: 1, maximumFractionDigits: 3 }),
    ).toBe('AED 99.5');
    expect(
      formatDirham(99.5678, { minimumFractionDigits: 1, maximumFractionDigits: 3 }),
    ).toBe('AED 99.568');
  });

  it('supports all symbol types and default positioning', () => {
    expect(formatDirham(250, { symbolType: 'aed' })).toBe('AED 250');
    expect(formatDirham(250, { symbolType: 'dh' })).toBe('Dh 250');
    expect(formatDirham(250, { symbolType: 'arabic' })).toBe('250 د.إ');
    expect(formatDirham(250, { symbolType: 'icon' })).toBe('AED 250');
  });

  it('supports explicit prefix/suffix positioning and custom spacing', () => {
    expect(formatDirham(250, { symbolType: 'arabic', symbolPosition: 'prefix' })).toBe(
      'د.إ 250',
    );
    expect(formatDirham(250, { symbolType: 'aed', symbolPosition: 'suffix' })).toBe(
      '250 AED',
    );
    expect(formatDirham(250, { symbolType: 'aed', symbolSpacing: '' })).toBe('AED250');
  });

  it('supports negative amounts, large numbers, and formatNumber=false', () => {
    expect(formatDirham(-1250.5)).toBe('-AED 1,250.50');
    expect(formatDirham(-250, { symbolType: 'arabic' })).toBe('-250 د.إ');
    expect(formatDirham(1234567890.25)).toBe('AED 1,234,567,890.25');
    expect(formatDirham(1500, { formatNumber: false })).toBe('AED 1500');
  });

  it('supports Arabic numerals and RTL isolate wrapping', () => {
    const out = formatDirham(1250.5, {
      symbolType: 'arabic',
      useEasternArabicNumerals: true,
    });
    expect(out).toBe('١٬٢٥٠٫٥٠ د.إ');

    const isolated = formatDirham(100, { symbolType: 'arabic', rtlIsolate: true });
    expect(isolated.startsWith('\u2068')).toBe(true);
    expect(isolated.endsWith('\u2069')).toBe(true);
  });

  it('supports explicit rounding modes', () => {
    expect(formatDirham(1.005, { decimalDigits: 2, roundingMode: 'half-expand' })).toBe(
      'AED 1.01',
    );
    expect(formatDirham(1.005, { decimalDigits: 2, roundingMode: 'floor' })).toBe('AED 1.00');
    expect(formatDirham(1.001, { decimalDigits: 2, roundingMode: 'ceil' })).toBe('AED 1.01');
    expect(formatDirham(1.999, { decimalDigits: 2, roundingMode: 'trunc' })).toBe('AED 1.99');
    expect(formatDirham(2.5, { decimalDigits: 0, roundingMode: 'half-even' })).toBe('AED 2');
    expect(formatDirham(3.5, { decimalDigits: 0, roundingMode: 'half-even' })).toBe('AED 4');
  });

  it('accepts formatted string inputs', () => {
    expect(formatDirham('AED 1,500.50')).toBe('AED 1,500.50');
    expect(formatDirham('١٬٢٥٠ د.إ', { symbolType: 'aed' })).toBe('AED 1,250');
  });

  it('throws DirhamInvalidAmountError on invalid inputs instead of coercing to zero', () => {
    expect(() => formatDirham('abc')).toThrow(DirhamInvalidAmountError);
    expect(() => formatDirham('')).toThrow(DirhamInvalidAmountError);
    expect(() => formatDirham(Number.NaN)).toThrow(DirhamInvalidAmountError);
    expect(() => formatDirham(Number.POSITIVE_INFINITY)).toThrow(DirhamInvalidAmountError);
  });
});

describe('formatDirhamGlyph & formatDirhamCompact', () => {
  it('formats with official Unicode 18.0 UAE Dirham Sign (U+20C3) by default', () => {
    expect(formatDirhamGlyph(99.99)).toBe(`${DIRHAM_UNICODE_CHAR} 99.99`);
    expect(formatDirhamGlyph(1500)).toBe(`${DIRHAM_UNICODE_CHAR} 1,500`);
    expect(formatDirhamGlyph(50, { glyph: '\u00ea' })).toBe('\u00ea 50');
  });

  it('formats compact amounts', () => {
    expect(formatDirhamCompact(1500)).toBe('AED 1.5K');
    expect(formatDirhamCompact(2500000)).toBe('AED 2.5M');
    expect(formatDirhamCompact(1200000000)).toBe('AED 1.2B');
    expect(formatDirhamCompact(1500, { symbolType: 'arabic' })).toBe('1.5K د.إ');
  });

  it('formatDirhamNumber returns number-only string', () => {
    expect(formatDirhamNumber(1250.5)).toBe('1,250.50');
  });
});

describe('symbol helpers & SVG string generation', () => {
  it('resolves symbol text and positions', () => {
    expect(getDirhamSymbolText('aed')).toBe('AED');
    expect(getDirhamSymbolText('arabic')).toBe('د.إ');
    expect(getDirhamSymbolText('dh')).toBe('Dh');
    expect(getDirhamSymbolText('icon')).toBe('AED');

    expect(resolveSymbolPosition('arabic')).toBe('suffix');
    expect(resolveSymbolPosition('aed')).toBe('prefix');
    expect(resolveSymbolPosition('arabic', 'prefix')).toBe('prefix');
  });

  it('generates valid accessible SVG markup', () => {
    const svg = getDirhamSvgString({ size: 24, color: '#007A3D', title: 'Dirham' });
    expect(svg).toContain('viewBox="144 250 1196 1023"');
    expect(svg).toContain('preserveAspectRatio="xMidYMid meet"');
    expect(svg).toContain('fill="#007A3D"');
    expect(svg).toContain('role="img"');
    expect(svg).toContain('<title>Dirham</title>');

    const decorative = getDirhamSvgString({ decorative: true });
    expect(decorative).toContain('aria-hidden="true"');
    expect(decorative).not.toContain('role="img"');
  });
});
