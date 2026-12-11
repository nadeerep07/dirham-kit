import * as React from 'react';
import { DEFAULT_LOCALE } from '../constants';
import { formatDirhamNumber } from '../format';
import { parseDirham } from '../parse';
import { resolveSymbolPosition } from '../symbol';
import type { DirhamInputValue } from '../types';
import { useDirhamConfig } from './context';
import { mergeConfig, renderDirhamPrice } from './DirhamPrice';
import { DirhamSymbol } from './DirhamSymbol';
import {
  splitConfigAndHtmlProps,
  type DirhamConfig,
  type DirhamPriceCommonProps,
} from './types';

export interface DirhamPriceRangeProps extends DirhamPriceCommonProps {
  /** Minimum amount in the range. */
  minAmount: DirhamInputValue;
  /** Maximum amount in the range. */
  maxAmount: DirhamInputValue;
  /** Separator between minimum and maximum amounts. Defaults to `'–'`. */
  separator?: React.ReactNode;
  /**
   * Whether to repeat the currency symbol for both min and max amounts.
   * - `true` (default): `AED 50 – AED 150`
   * - `false`: `AED 50 – 150` (or `50 – 150 د.إ` for suffix placement)
   */
  repeatSymbol?: boolean;
  /** Gap around the separator (CSS length or px). Defaults to `'0.35em'`. */
  rangeSpacing?: number | string;
}

export function renderDirhamPriceRange(
  props: DirhamPriceRangeProps,
  providerConfig: DirhamConfig,
): React.ReactElement {
  const {
    minAmount,
    maxAmount,
    separator = '–',
    repeatSymbol = true,
    rangeSpacing = '0.35em',
    prefix,
    suffix,
    fallback,
    dir,
    'aria-label': ariaLabel,
    ...rest
  } = props;

  const { configProps, htmlProps } = splitConfigAndHtmlProps(rest);
  const cfg = mergeConfig(providerConfig, configProps);
  const symbolType = cfg.symbolType ?? 'icon';
  const locale = cfg.locale ?? DEFAULT_LOCALE;
  const symbolPosition = resolveSymbolPosition(symbolType, cfg.symbolPosition);

  const parsedMin = parseDirham(minAmount, { locale });
  const parsedMax = parseDirham(maxAmount, { locale });

  if (parsedMin === null || parsedMax === null) {
    if (fallback !== undefined) {
      return (
        <span {...htmlProps} className={cfg.className} style={cfg.style}>
          {fallback}
        </span>
      );
    }
    // Throw consistent error
    formatDirhamNumber(parsedMin === null ? minAmount : maxAmount, { locale });
  }

  const gapVal = typeof rangeSpacing === 'number' ? `${rangeSpacing}px` : rangeSpacing;
  const rootStyle: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'baseline',
    gap: gapVal,
    fontVariantNumeric: 'tabular-nums',
    ...(cfg.fontFamily !== undefined ? { fontFamily: cfg.fontFamily } : null),
    ...(cfg.fontSize !== undefined ? { fontSize: cfg.fontSize } : null),
    ...(cfg.fontWeight !== undefined ? { fontWeight: cfg.fontWeight } : null),
    ...(cfg.color !== undefined ? { color: cfg.color } : null),
    ...providerConfig.style,
    ...props.style,
  };

  const rootClassName = ['dirham-price-range', providerConfig.className, props.className]
    .filter(Boolean)
    .join(' ');

  if (repeatSymbol) {
    return (
      <span
        {...htmlProps}
        className={rootClassName}
        style={rootStyle}
        dir={dir}
        aria-label={ariaLabel}
      >
        {prefix !== undefined && prefix !== null ? <span>{prefix}</span> : null}
        {renderDirhamPrice(
          {
            ...configProps,
            amount: minAmount,
            className: undefined,
            style: undefined,
          },
          providerConfig,
        )}
        <span className="dirham-price-range__separator" aria-hidden="true">
          {separator}
        </span>
        {renderDirhamPrice(
          {
            ...configProps,
            amount: maxAmount,
            className: undefined,
            style: undefined,
          },
          providerConfig,
        )}
        {suffix !== undefined && suffix !== null ? <span>{suffix}</span> : null}
      </span>
    );
  }

  // Single symbol mode: e.g. [symbol] 50 – 150 or 50 – 150 [symbol]
  const formatOpts = {
    locale,
    showDecimals: cfg.showDecimals,
    decimalDigits: cfg.decimalDigits,
    minimumFractionDigits: cfg.minimumFractionDigits,
    maximumFractionDigits: cfg.maximumFractionDigits,
    formatNumber: cfg.formatNumber,
    compact: cfg.compact,
    useEasternArabicNumerals: cfg.useEasternArabicNumerals,
    roundingMode: cfg.roundingMode,
  };

  const formattedMin = formatDirhamNumber(parsedMin!, formatOpts);
  const formattedMax = formatDirhamNumber(parsedMax!, formatOpts);

  const symbolNode = (
    <DirhamSymbol
      type={symbolType}
      size={cfg.symbolSize}
      color={cfg.symbolStyle?.color ?? cfg.symbolColor ?? cfg.color}
      verticalAlign={cfg.verticalAlign}
      className={cfg.symbolClassName}
      style={cfg.symbolStyle}
      decorative
    />
  );

  const amountStyleMerged =
    cfg.amountStyle || cfg.amountColor
      ? { ...(cfg.amountColor ? { color: cfg.amountColor } : null), ...cfg.amountStyle }
      : undefined;

  return (
    <span
      {...htmlProps}
      className={rootClassName}
      style={rootStyle}
      dir={dir ?? (symbolType === 'arabic' ? 'auto' : undefined)}
      aria-label={ariaLabel ?? `${formattedMin} to ${formattedMax} UAE Dirhams`}
    >
      {prefix !== undefined && prefix !== null ? <span>{prefix}</span> : null}
      {symbolPosition === 'prefix' ? symbolNode : null}
      <span className={cfg.amountClassName} style={amountStyleMerged}>
        {formattedMin}
      </span>
      <span className="dirham-price-range__separator" aria-hidden="true">
        {separator}
      </span>
      <span className={cfg.amountClassName} style={amountStyleMerged}>
        {formattedMax}
      </span>
      {symbolPosition === 'suffix' ? symbolNode : null}
      {suffix !== undefined && suffix !== null ? <span>{suffix}</span> : null}
    </span>
  );
}

/**
 * Displays a minimum-to-maximum UAE Dirham price range with configurable separator and symbol repetition.
 */
export function DirhamPriceRange(props: DirhamPriceRangeProps): React.ReactElement {
  const providerConfig = useDirhamConfig();
  return renderDirhamPriceRange(props, providerConfig);
}

export function ServerDirhamPriceRange(props: DirhamPriceRangeProps): React.ReactElement {
  return renderDirhamPriceRange(props, {});
}
