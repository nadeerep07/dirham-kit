import * as React from 'react';
import { getDirhamSymbolText } from '../symbol';
import type { DirhamSymbolType } from '../types';
import { DirhamIcon } from './DirhamIcon';
import type { DirhamHtmlAttributes } from './types';

export interface DirhamSymbolProps extends DirhamHtmlAttributes {
  /** Symbol type (`'icon' | 'arabic' | 'aed' | 'dh'`). Defaults to `'icon'`. */
  type?: DirhamSymbolType;
  /** Size for icon or font-size for text symbols. */
  size?: number | string;
  /** Color (inherits `currentColor` by default). */
  color?: string;
  /** Vertical alignment for the symbol. */
  verticalAlign?: React.CSSProperties['verticalAlign'];
  /** Optional CSS class. */
  className?: string;
  /** Optional inline style. */
  style?: React.CSSProperties;
  /** Accessible label (used when `decorative` is `false`). */
  ariaLabel?: string;
  /** Mark symbol as decorative (`aria-hidden="true"`). Defaults to `false`. */
  decorative?: boolean;
}

/**
 * Renders any of the four supported UAE Dirham symbol representations:
 * `'icon'` (official SVG), `'arabic'` (`د.إ`), `'aed'` (`AED`), or `'dh'` (`Dh`).
 */
export function DirhamSymbol({
  type = 'icon',
  size,
  color,
  verticalAlign,
  className,
  style,
  ariaLabel = 'UAE Dirham',
  decorative = false,
  'aria-label': ariaLabelAttr,
  ...htmlProps
}: DirhamSymbolProps) {
  const effectiveAriaLabel = ariaLabelAttr ?? ariaLabel;

  if (type === 'icon') {
    return (
      <DirhamIcon
        size={size ?? '0.95em'}
        color={color ?? 'currentColor'}
        verticalAlign={verticalAlign}
        className={className}
        style={style}
        ariaLabel={effectiveAriaLabel}
        decorative={decorative}
        {...(htmlProps as React.SVGProps<SVGSVGElement>)}
      />
    );
  }

  const text = getDirhamSymbolText(type);
  const mergedStyle: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    ...(size !== undefined ? { fontSize: size } : null),
    ...(color !== undefined ? { color } : null),
    ...(verticalAlign !== undefined ? { verticalAlign } : null),
    ...style,
  };

  return (
    <span
      {...htmlProps}
      className={className ? `dirham-symbol ${className}` : 'dirham-symbol'}
      style={mergedStyle}
      aria-hidden={decorative || undefined}
      aria-label={!decorative ? effectiveAriaLabel : undefined}
    >
      {text}
    </span>
  );
}
