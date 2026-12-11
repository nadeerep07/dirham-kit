import { filsToDirham, toFils } from './fils';
import { requireValidAmount } from './parse';
import { roundAmount } from './rounding';
import type { CalculateDiscountOptions, DirhamInputValue } from './types';

/**
 * Calculates the percentage discount between an original price and a sale price.
 *
 * Returns `0` when `originalAmount <= 0` or `saleAmount >= originalAmount`.
 * Defaults to whole integer percentages (`decimalDigits: 0`, `roundingMode: 'half-expand'`),
 * matching Flutter `DirhamSalePrice.discountPercentage`.
 *
 * Example: `calculateDiscountPercentage(200, 150)` -> `25`
 */
export function calculateDiscountPercentage(
  originalAmount: DirhamInputValue,
  saleAmount: DirhamInputValue,
  options: CalculateDiscountOptions = {},
): number {
  const original = requireValidAmount(originalAmount);
  const sale = requireValidAmount(saleAmount);

  if (original <= 0 || sale >= original) {
    return 0;
  }

  const decimalDigits = options.decimalDigits ?? 0;
  const roundingMode = options.roundingMode ?? 'half-expand';
  const rawPercent = ((original - sale) / original) * 100;

  return roundAmount(rawPercent, decimalDigits, roundingMode);
}

/**
 * Calculates the exact Dirham amount saved (`originalAmount - saleAmount`), clamped at `0`.
 *
 * Performs subtraction in integer Fils when both values fit safely in minor units
 * to avoid floating-point artifacts (e.g. `19.99 - 14.99` -> `5`, not `5.000000000000002`).
 */
export function calculateSavings(
  originalAmount: DirhamInputValue,
  saleAmount: DirhamInputValue,
): number {
  const original = requireValidAmount(originalAmount);
  const sale = requireValidAmount(saleAmount);

  if (sale >= original) {
    return 0;
  }

  try {
    const diffFils = toFils(original) - toFils(sale);
    return diffFils > 0 ? filsToDirham(diffFils) : 0;
  } catch {
    // Fallback for amounts exceeding safe integer Fils range
    return Math.max(0, roundAmount(original - sale, 2, 'half-expand'));
  }
}
