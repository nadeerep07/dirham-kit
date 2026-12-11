import {
  DIRHAM_ARABIC_SYMBOL,
  DIRHAM_CURRENCY_CODE,
  DIRHAM_SHORT_SYMBOL,
  DIRHAM_SVG_PATH_DATA,
  DIRHAM_SVG_VIEWBOX,
} from './constants';
import type { DirhamSvgOptions, DirhamSymbolPosition, DirhamSymbolType } from './types';

/**
 * Returns the plain-text representation for a given `DirhamSymbolType`.
 * For `'icon'`, falls back to `'AED'` in plain-text contexts.
 */
export function getDirhamSymbolText(type: DirhamSymbolType): string {
  switch (type) {
    case 'icon':
    case 'aed':
      return DIRHAM_CURRENCY_CODE;
    case 'arabic':
      return DIRHAM_ARABIC_SYMBOL;
    case 'dh':
      return DIRHAM_SHORT_SYMBOL;
  }
}

/**
 * Resolves `'auto'` symbol positioning to `'prefix'` or `'suffix'`.
 * Arabic (`د.إ`) defaults to `'suffix'`; all other symbol types default to `'prefix'`.
 */
export function resolveSymbolPosition(
  type: DirhamSymbolType,
  position: DirhamSymbolPosition = 'auto',
): 'prefix' | 'suffix' {
  if (position === 'prefix' || position === 'suffix') {
    return position;
  }
  return type === 'arabic' ? 'suffix' : 'prefix';
}

function escapeXmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function toCssDimension(value: number | string): string {
  return typeof value === 'number' ? `${value}px` : value;
}

/**
 * Generates a framework-independent, accessible SVG markup string for the official UAE Dirham symbol.
 * Preserves aspect ratio (`xMidYMid meet`) and inherits text color (`currentColor`) by default.
 */
export function getDirhamSvgString(options: DirhamSvgOptions = {}): string {
  const {
    size = '1em',
    width,
    height,
    color = 'currentColor',
    className,
    ariaLabel = 'UAE Dirham',
    decorative = false,
    title,
  } = options;

  const resolvedHeight = height !== undefined ? toCssDimension(height) : toCssDimension(size);
  const resolvedWidth =
    width !== undefined
      ? toCssDimension(width)
      : height === undefined
        ? toCssDimension(size)
        : undefined;

  const attrs: string[] = [
    'xmlns="http://www.w3.org/2000/svg"',
    `viewBox="${DIRHAM_SVG_VIEWBOX}"`,
    'preserveAspectRatio="xMidYMid meet"',
    `fill="${escapeXmlAttr(color)}"`,
    `height="${escapeXmlAttr(resolvedHeight)}"`,
  ];

  if (resolvedWidth !== undefined) {
    attrs.push(`width="${escapeXmlAttr(resolvedWidth)}"`);
  }

  if (className) {
    attrs.push(`class="${escapeXmlAttr(className)}"`);
  }

  if (decorative) {
    attrs.push('aria-hidden="true"');
    attrs.push('focusable="false"');
  } else {
    attrs.push('role="img"');
    attrs.push(`aria-label="${escapeXmlAttr(ariaLabel)}"`);
  }

  const titleEl = title ? `<title>${escapeXmlAttr(title)}</title>` : '';

  return `<svg ${attrs.join(' ')}>${titleEl}<path fill-rule="evenodd" clip-rule="evenodd" d="${DIRHAM_SVG_PATH_DATA}"/></svg>`;
}
