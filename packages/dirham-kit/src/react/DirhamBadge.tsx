import * as React from 'react';
import type { DirhamInputValue } from '../types';
import { useDirhamConfig } from './context';
import { renderDirhamPrice } from './DirhamPrice';
import {
  splitConfigAndHtmlProps,
  type DirhamConfig,
  type DirhamPriceCommonProps,
} from './types';

export interface DirhamBadgeProps extends DirhamPriceCommonProps {
  /** Numeric amount or parseable currency string. */
  amount: DirhamInputValue;
  /** Background color of the badge. Defaults to `'rgba(0, 122, 61, 0.12)'`. */
  backgroundColor?: string;
  /** Text and symbol color of the badge. Defaults to `'#006633'`. */
  textColor?: string;
  /** Border color (convenience shorthand creating a `1px solid` border). */
  borderColor?: string;
  /** Full CSS border value (overrides `borderColor`). */
  border?: string;
  /** Inner padding (CSS length string or number in px). Defaults to `'0.3rem 0.65rem'`. */
  padding?: number | string;
  /** Border radius (CSS length string or number in px). Defaults to `'9999px'`. */
  borderRadius?: number | string;
  /** Optional click handler. When provided, renders an accessible `<button type="button">`. */
  onClick?: React.MouseEventHandler<HTMLElement>;
}

export function renderDirhamBadge(
  props: DirhamBadgeProps,
  providerConfig: DirhamConfig,
): React.ReactElement {
  const {
    amount,
    prefix,
    suffix,
    backgroundColor = 'rgba(0, 122, 61, 0.12)',
    textColor,
    borderColor,
    border,
    padding = '0.3rem 0.65rem',
    borderRadius = '9999px',
    fontSize = '0.85em',
    fontWeight = 600,
    color,
    className,
    style,
    onClick,
    dir,
    'aria-label': ariaLabel,
    ...rest
  } = props;

  const { configProps, htmlProps } = splitConfigAndHtmlProps(rest);
  const resolvedTextColor = textColor ?? color ?? '#006633';
  const resolvedBorder =
    border ?? (borderColor ? `1px solid ${borderColor}` : '1px solid rgba(0, 122, 61, 0.24)');

  const rootStyle: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.3em',
    padding: typeof padding === 'number' ? `${padding}px` : padding,
    borderRadius: typeof borderRadius === 'number' ? `${borderRadius}px` : borderRadius,
    backgroundColor,
    color: resolvedTextColor,
    border: resolvedBorder,
    fontSize,
    fontWeight,
    lineHeight: 1.25,
    ...(onClick ? { cursor: 'pointer', fontFamily: 'inherit' } : null),
    ...style,
  };

  const rootClassName = className ? `dirham-badge ${className}` : 'dirham-badge';

  const content = (
    <>
      {prefix !== undefined && prefix !== null ? (
        <span className="dirham-badge__prefix">{prefix}</span>
      ) : null}
      {renderDirhamPrice(
        {
          ...configProps,
          amount,
          color: resolvedTextColor,
          className: undefined,
          style: undefined,
        },
        providerConfig,
      )}
      {suffix !== undefined && suffix !== null ? (
        <span className="dirham-badge__suffix">{suffix}</span>
      ) : null}
    </>
  );

  if (onClick) {
    return (
      <button
        {...htmlProps}
        type="button"
        className={rootClassName}
        style={rootStyle}
        onClick={onClick}
        dir={dir}
        aria-label={ariaLabel}
      >
        {content}
      </button>
    );
  }

  return (
    <span
      {...htmlProps}
      className={rootClassName}
      style={rootStyle}
      dir={dir}
      aria-label={ariaLabel}
    >
      {content}
    </span>
  );
}

/**
 * Promotional currency badge/chip for delivery thresholds, cashback offers, and minimum order tags.
 */
export function DirhamBadge(props: DirhamBadgeProps): React.ReactElement {
  const providerConfig = useDirhamConfig();
  return renderDirhamBadge(props, providerConfig);
}

export function ServerDirhamBadge(props: DirhamBadgeProps): React.ReactElement {
  return renderDirhamBadge(props, {});
}
