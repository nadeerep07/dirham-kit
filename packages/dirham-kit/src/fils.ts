import { FILS_PER_DIRHAM } from './constants';
import { formatDirham } from './format';
import { DirhamInvalidAmountError, requireValidAmount } from './parse';
import { roundAmount } from './rounding';
import type { DirhamInputValue, FormatDirhamOptions, ToFilsOptions } from './types';

/**
 * Converts a UAE Dirham amount to integer Fils (1 AED = 100 Fils).
 *
 * Uses decimal-shifted rounding to avoid binary floating-point drift (e.g. `19.99 -> 1999`,
 * `1.005 -> 101`) and validates that the resulting minor-unit integer is a safe JavaScript integer.
 *
 * Note: JavaScript `number` is IEEE-754 double-precision floating-point. For high-precision
 * accounting ledgers or values exceeding `Number.MAX_SAFE_INTEGER` Fils (~90 trillion AED),
 * use an arbitrary-precision decimal or `BigInt` minor-unit library.
 */
export function toFils(amount: DirhamInputValue, options: ToFilsOptions = {}): number {
  const numeric = requireValidAmount(amount);
  const roundingMode = options.roundingMode ?? 'half-expand';

  // Shift by 2 decimal places using exponential notation to avoid e.g. 19.99 * 100 = 1998.9999999999998
  const shifted = Number(`${numeric}e2`);
  const scaled = Number.isFinite(shifted) ? shifted : numeric * FILS_PER_DIRHAM;
  const fils = roundAmount(scaled, 0, roundingMode);

  if (!Number.isSafeInteger(fils)) {
    throw new DirhamInvalidAmountError(
      amount,
      `Converted Fils value (${fils}) exceeds Number.MAX_SAFE_INTEGER.`,
    );
  }

  return Object.is(fils, -0) ? 0 : fils;
}

/**
 * Converts an integer Fils amount to UAE Dirhams (100 Fils = 1 AED).
 *
 * Throws `DirhamInvalidAmountError` if `fils` is not a safe integer.
 */
export function filsToDirham(fils: number): number {
  if (typeof fils !== 'number' || !Number.isSafeInteger(fils)) {
    throw new DirhamInvalidAmountError(
      fils,
      `Fils must be a safe integer, received: ${String(fils)}.`,
    );
  }
  const result = fils / FILS_PER_DIRHAM;
  return Object.is(result, -0) ? 0 : result;
}

/**
 * Formats an integer Fils amount directly as a UAE Dirham string.
 * Defaults to showing 2 decimal places (`showDecimals: true`), matching Flutter `formatFils`.
 *
 * Example: `filsToDirhamString(2500)` -> `"AED 25.00"`
 */
export function filsToDirhamString(fils: number, options: FormatDirhamOptions = {}): string {
  const dirham = filsToDirham(fils);
  return formatDirham(dirham, {
    showDecimals: true,
    ...options,
  });
}
