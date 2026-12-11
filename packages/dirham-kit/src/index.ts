// Core framework-independent entry point (dirham-kit)
// Zero React or browser-only dependencies — safe for Node.js, Edge, Vanilla JS, and TypeScript.

export * from './types';
export * from './constants';
export { getDirhamSymbolText, resolveSymbolPosition, getDirhamSvgString } from './symbol';
export {
  DirhamInvalidAmountError,
  parseDirham,
  toEasternArabicNumerals,
  fromEasternArabicNumerals,
} from './parse';
export { roundAmount } from './rounding';
export { toFils, filsToDirham, filsToDirhamString } from './fils';
export {
  formatDirham,
  formatDirhamNumber,
  formatDirhamGlyph,
  formatDirhamCompact,
} from './format';
export { formatDirhamInput } from './input';
export { calculateDiscountPercentage, calculateSavings } from './discount';
