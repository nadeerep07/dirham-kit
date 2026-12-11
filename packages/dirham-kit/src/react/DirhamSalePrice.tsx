import * as React from 'react';
import { DEFAULT_LOCALE } from '../constants';
import { calculateDiscountPercentage, calculateSavings } from '../discount';
import { formatDirham } from '../format';
import type { DirhamDiscountBadgeType, DirhamInputValue } from '../types';
import { useDirhamConfig } from './context';
import { mergeConfig, renderDirhamPrice } from './DirhamPrice';
import {
  splitConfigAndHtmlProps,
  type DirhamConfig,
  type DirhamPriceCommonProps,
} from './types';

export interface DirhamSalePriceProps extends DirhamPriceCommonProps {
  /** Original (regular) price before discount. */
  originalAmount: DirhamInputValue;
  /** Discounted sale price. */
  saleAmount: DirhamInputValue;
  /** Layout direction (`'horizontal'` or `'vertical'`). Defaults to `'horizontal'`. */
  layout?: 'horizontal' | 'vertical';
  /** Gap between elements (CSS length or number in px). Defaults to `'0.5rem'`. */
  spacing?: number | string;
  /** Whether to display the discount badge when `originalAmount > saleAmount`. Defaults to `true`. */
  showBadge?: boolean;
  /** Badge mode (`'percentage' | 'saveAmount' | 'custom'`). Defaults to `'percentage'`. */
  badgeType?: DirhamDiscountBadgeType;
  /** Custom text shown when `badgeType="custom"`. */
  customBadgeText?: React.ReactNode;
  /** Prefix label for `badgeType="saveAmount"`. Defaults to `'Save'`. */
  saveLabel?: string;
  /** Custom class for the sale price. */
  saleClassName?: string;
  /** Inline style for the sale price. */
  saleStyle?: React.CSSProperties;
  /** Custom class for the strikethrough original price. */
  originalClassName?: string;
  /** Inline style for the strikethrough original price. */
  originalStyle?: React.CSSProperties;
  /** Custom class for the discount badge. */
  badgeClassName?: string;
  /** Inline style for the discount badge. */
  badgeStyle?: React.CSSProperties;
  /** Discount badge background color. Defaults to `'#dc2626'`. */
  badgeColor?: string;
  /** Discount badge text color. Defaults to `'#ffffff'`. */
  badgeTextColor?: string;
}

export function renderDirhamSalePrice(
  props: DirhamSalePriceProps,
  providerConfig: DirhamConfig,
): React.ReactElement {
  const {
    originalAmount,
    saleAmount,
    layout = 'horizontal',
    spacing = '0.5rem',
    showBadge = true,
    badgeType = 'percentage',
    customBadgeText,
    saveLabel = 'Save',
    saleClassName,
    saleStyle,
    originalClassName,
    originalStyle,
    badgeClassName,
    badgeStyle,
    badgeColor = '#dc2626',
    badgeTextColor = '#ffffff',
    className,
    style,
    dir,
    'aria-label': ariaLabel,
    ...rest
  } = props;

  const { configProps, htmlProps } = splitConfigAndHtmlProps(rest);
  const cfg = mergeConfig(providerConfig, configProps);
  const locale = cfg.locale ?? DEFAULT_LOCALE;
  const discountPct = calculateDiscountPercentage(originalAmount, saleAmount);
  const savings = calculateSavings(originalAmount, saleAmount);
  const hasDiscount = discountPct > 0 || savings > 0;

  const gapVal = typeof spacing === 'number' ? `${spacing}px` : spacing;

  const rootStyle: React.CSSProperties = {
    display: 'inline-flex',
    flexDirection: layout === 'vertical' ? 'column' : 'row',
    alignItems: layout === 'vertical' ? 'flex-start' : 'center',
    gap: gapVal,
    ...style,
  };

  const rootClassName = [
    'dirham-sale-price',
    layout === 'vertical' ? 'dirham-sale-price--vertical' : 'dirham-sale-price--horizontal',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const defaultSaleStyle: React.CSSProperties = {
    fontWeight: 700,
    ...saleStyle,
  };

  const defaultOriginalStyle: React.CSSProperties = {
    textDecoration: 'line-through',
    opacity: 0.6,
    fontSize: '0.85em',
    ...originalStyle,
  };

  const saleNode = renderDirhamPrice(
    {
      ...configProps,
      amount: saleAmount,
      className: saleClassName,
      style: defaultSaleStyle,
    },
    providerConfig,
  );

  const originalNode = (
    <s
      className={
        originalClassName
          ? `dirham-sale-price__original ${originalClassName}`
          : 'dirham-sale-price__original'
      }
      style={defaultOriginalStyle}
    >
      {renderDirhamPrice(
        {
          ...configProps,
          amount: originalAmount,
          className: undefined,
          style: undefined,
        },
        providerConfig,
      )}
    </s>
  );

  let badgeContent: React.ReactNode = null;
  if (showBadge && hasDiscount) {
    if (badgeType === 'custom' && customBadgeText !== undefined) {
      badgeContent = customBadgeText;
    } else if (badgeType === 'saveAmount') {
      const formattedSavings = formatDirham(savings, {
        symbolType: cfg.symbolType === 'icon' ? 'aed' : (cfg.symbolType ?? 'aed'),
        locale,
        showDecimals: cfg.showDecimals,
        useEasternArabicNumerals: cfg.useEasternArabicNumerals,
      });
      badgeContent = `${saveLabel} ${formattedSavings}`;
    } else {
      badgeContent = `-${discountPct}%`;
    }
  }

  const badgeNode =
    badgeContent !== null ? (
      <span
        className={
          badgeClassName ? `dirham-sale-price__badge ${badgeClassName}` : 'dirham-sale-price__badge'
        }
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          padding: '0.125rem 0.45rem',
          borderRadius: '0.25rem',
          fontSize: '0.75em',
          fontWeight: 700,
          lineHeight: 1.25,
          backgroundColor: badgeColor,
          color: badgeTextColor,
          ...badgeStyle,
        }}
      >
        {badgeContent}
      </span>
    ) : null;

  if (layout === 'vertical') {
    return (
      <div
        {...htmlProps}
        className={rootClassName}
        style={rootStyle}
        dir={dir}
        aria-label={ariaLabel}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
          }}
        >
          {originalNode}
          {badgeNode}
        </div>
        {saleNode}
      </div>
    );
  }

  return (
    <div
      {...htmlProps}
      className={rootClassName}
      style={rootStyle}
      dir={dir}
      aria-label={ariaLabel}
    >
      {saleNode}
      {originalNode}
      {badgeNode}
    </div>
  );
}

/**
 * Displays an e-commerce sale price alongside a strikethrough original price and optional discount badge.
 */
export function DirhamSalePrice(props: DirhamSalePriceProps): React.ReactElement {
  const providerConfig = useDirhamConfig();
  return renderDirhamSalePrice(props, providerConfig);
}

export function ServerDirhamSalePrice(props: DirhamSalePriceProps): React.ReactElement {
  return renderDirhamSalePrice(props, {});
}
