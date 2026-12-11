import {
  calculateDiscountPercentage,
  calculateSavings,
  filsToDirham,
  filsToDirhamString,
  formatDirham,
  formatDirhamCompact,
  formatDirhamGlyph,
  getDirhamSvgString,
  parseDirham,
  toFils,
} from 'dirham-kit';

console.log('--- Vanilla JS / Node.js UAE Dirham Example ---');
console.log('Standard:', formatDirham(1500));
console.log('Fractional:', formatDirham(99.99));
console.log('Arabic:', formatDirham(1500.5, { symbolType: 'arabic' }));
console.log('Eastern Arabic:', formatDirham(1250.5, { symbolType: 'arabic', useEasternArabicNumerals: true }));
console.log('Unicode 18.0 Glyph (U+20C3):', formatDirhamGlyph(249.5));
console.log('Compact:', formatDirhamCompact(2500000));
console.log('Parsed:', parseDirham('AED 1,250.50'));
console.log('To Fils:', toFils(19.99));
console.log('From Fils:', filsToDirham(1999), '->', filsToDirhamString(1999));
console.log('Discount:', `${calculateDiscountPercentage(500, 350)}% (Save AED ${calculateSavings(500, 350)})`);
console.log('SVG Length:', getDirhamSvgString({ size: 24, color: '#007A3D' }).length, 'chars');
