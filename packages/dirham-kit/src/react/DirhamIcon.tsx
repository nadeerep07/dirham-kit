import * as React from 'react';
import { DIRHAM_SVG_PATH_DATA, DIRHAM_SVG_VIEWBOX } from '../constants';

export interface DirhamIconProps
  extends Omit<React.SVGProps<SVGSVGElement>, 'color' | 'width' | 'height'> {
  /** Uniform symbol size (number in px or CSS length like `'1em'`, `'1.5rem'`). Defaults to `'1em'`. */
  size?: number | string;
  /** Explicit width (overrides `size` width while `preserveAspectRatio` prevents distortion). */
  width?: number | string;
  /** Explicit height (overrides `size` height while `preserveAspectRatio` prevents distortion). */
  height?: number | string;
  /** Symbol color. Defaults to `'currentColor'` so it inherits surrounding text color and light/dark themes. */
  color?: string;
  /** Vertical alignment relative to adjacent text. Defaults to `'-0.125em'`. */
  verticalAlign?: React.CSSProperties['verticalAlign'];
  /** Accessible label when `decorative` is `false`. Defaults to `'UAE Dirham'`. */
  ariaLabel?: string;
  /** Mark as decorative (`aria-hidden="true"`). Defaults to `false`. */
  decorative?: boolean;
  /** Optional `<title>` element for native browser tooltips and accessibility. */
  title?: string;
}

function toSize(value: number | string | undefined): string | number | undefined {
  return value;
}

/**
 * Standalone official UAE Dirham currency symbol rendered as a crisp, OS-independent SVG.
 * Preserves aspect ratio (`xMidYMid meet`) and inherits `currentColor` by default.
 */
export const DirhamIcon = React.forwardRef<SVGSVGElement, DirhamIconProps>(function DirhamIcon(
  {
    size = '1em',
    width,
    height,
    color = 'currentColor',
    verticalAlign = '-0.125em',
    ariaLabel = 'UAE Dirham',
    decorative = false,
    title,
    className,
    style,
    ...rest
  },
  ref,
) {
  const resolvedHeight = height !== undefined ? toSize(height) : toSize(size);
  const resolvedWidth =
    width !== undefined ? toSize(width) : height === undefined ? toSize(size) : undefined;

  const mergedStyle: React.CSSProperties = {
    display: 'inline-block',
    flexShrink: 0,
    verticalAlign,
    ...style,
  };

  const a11yProps = decorative
    ? { 'aria-hidden': true as const, focusable: 'false' as const }
    : {
        role: 'img' as const,
        'aria-label': rest['aria-label'] ?? ariaLabel,
      };

  return (
    <svg
      ref={ref}
      xmlns="http://www.w3.org/2000/svg"
      viewBox={DIRHAM_SVG_VIEWBOX}
      preserveAspectRatio="xMidYMid meet"
      fill={color}
      width={resolvedWidth}
      height={resolvedHeight}
      className={className ? `dirham-icon ${className}` : 'dirham-icon'}
      style={mergedStyle}
      {...a11yProps}
      {...rest}
    >
      {title ? <title>{title}</title> : null}
      <path fillRule="evenodd" clipRule="evenodd" d={DIRHAM_SVG_PATH_DATA} />
    </svg>
  );
});
