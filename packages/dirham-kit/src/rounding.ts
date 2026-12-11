import type { DirhamRoundingMode } from './types';

/**
 * Rounds a finite number to `fractionDigits` decimal places using an explicit rounding mode.
 *
 * Uses scaled decimal shifting where safe to mitigate IEEE-754 binary representation edge cases
 * (such as `1.005` rounding to `1.00` instead of `1.01`).
 */
export function roundAmount(
  value: number,
  fractionDigits: number,
  mode: DirhamRoundingMode = 'half-expand',
): number {
  if (!Number.isFinite(value)) {
    return value;
  }

  const digits = Math.max(0, Math.min(20, Math.trunc(fractionDigits)));
  const factor = Math.pow(10, digits);

  // Shift using exponential notation when possible to avoid binary float drift (e.g. 1.005 * 100)
  let scaled: number;
  if (digits === 0) {
    scaled = value;
  } else {
    const shifted = Number(`${value}e${digits}`);
    scaled = Number.isFinite(shifted) ? shifted : value * factor;
  }

  let roundedScaled: number;

  switch (mode) {
    case 'floor':
      roundedScaled = Math.floor(scaled);
      break;
    case 'ceil':
      roundedScaled = Math.ceil(scaled);
      break;
    case 'trunc':
      roundedScaled = Math.trunc(scaled);
      break;
    case 'half-even': {
      const floorVal = Math.floor(scaled);
      const diff = scaled - floorVal;
      const eps = 1e-12;
      if (Math.abs(diff - 0.5) <= eps) {
        roundedScaled = floorVal % 2 === 0 ? floorVal : floorVal + 1;
      } else {
        roundedScaled = Math.round(scaled);
      }
      break;
    }
    case 'half-expand':
    default: {
      // Standard commercial rounding: ties away from zero
      const sign = scaled < 0 ? -1 : 1;
      const absScaled = Math.abs(scaled);
      roundedScaled = sign * Math.floor(absScaled + 0.5 + 1e-12);
      break;
    }
  }

  const result = digits === 0 ? roundedScaled : Number(`${roundedScaled}e-${digits}`);
  const finalValue = Number.isFinite(result) ? result : roundedScaled / factor;
  return Object.is(finalValue, -0) ? 0 : finalValue;
}
