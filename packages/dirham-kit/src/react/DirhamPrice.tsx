import * as React from 'react';
import { DEFAULT_LOCALE } from '../constants';
import { formatDirhamNumber } from '../format';
import { parseDirham } from '../parse';
import { resolveSymbolPosition } from '../symbol';
import type { DirhamInputValue } from '../types';
import { useDirhamConfig } from './context';
import { DirhamSymbol } from './DirhamSymbol';
import {
  splitConfigAndHtmlProps,
  type DirhamConfig,
  type DirhamPriceCommonProps,
} from './types';

export interface DirhamPriceProps extends DirhamPriceCommonProps {
  /** Numeric amount or parseable currency string. */
  amount: DirhamInputValue;
  /** HTML element tag to render. Defaults to `'span'`. */
  as?: 'span' | 'div' | 'p';
}

export function mergeConfig(
  provider: DirhamConfig,
  props: DirhamConfig,
): DirhamConfig {
  const merged: DirhamConfig = { ...provider };
  for (const [key, value] of Object.entries(props)) {
    if (value !== undefined) {
      (merged as Record<string, unknown>)[key] = value;
    }
  }
  return merged;
}

export function renderDirhamPrice(
  props: DirhamPriceProps,
  providerConfig: DirhamConfig,
): React.ReactElement {
  const {
    amount,
    as = 'span',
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

  const parsed = parseDirham(amount, { locale });
  if (parsed === null) {
    if (fallback !== undefined) {
      return React.createElement(
        as,
        { ...htmlProps, className: cfg.className, style: cfg.style },
        fallback,
      );
    }
    // Throw consistent DirhamInvalidAmountError via formatDirhamNumber
    formatDirhamNumber(amount, { locale });
  }

  const numeric = parsed!;
  const isNegative = numeric < 0;
  const formattedNumber = formatDirhamNumber(Math.abs(numeric), {
    locale,
    showDecimals: cfg.showDecimals,
    decimalDigits: cfg.decimalDigits,
    minimumFractionDigits: cfg.minimumFractionDigits,
    maximumFractionDigits: cfg.maximumFractionDigits,
    formatNumber: cfg.formatNumber,
    compact: cfg.compact,
    useEasternArabicNumerals: cfg.useEasternArabicNumerals,
    roundingMode: cfg.roundingMode,
  });

  const gapValue =
    cfg.symbolSpacing !== undefined
      ? typeof cfg.symbolSpacing === 'number'
        ? `${cfg.symbolSpacing}px`
        : cfg.symbolSpacing
      : '0.25em';

  const rootStyle: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'baseline',
    gap: gapValue,
    fontVariantNumeric: 'tabular-nums',
    ...(cfg.fontFamily !== undefined ? { fontFamily: cfg.fontFamily } : null),
    ...(cfg.fontSize !== undefined ? { fontSize: cfg.fontSize } : null),
    ...(cfg.fontWeight !== undefined ? { fontWeight: cfg.fontWeight } : null),
    ...(cfg.color !== undefined ? { color: cfg.color } : null),
    ...providerConfig.style,
    ...props.style,
  };

  const rootClassName = ['dirham-price', providerConfig.className, props.className]
    .filter(Boolean)
    .join(' ');

  const resolvedSymbolColor = cfg.symbolStyle?.color ?? cfg.symbolColor ?? cfg.color;

  const symbolNode = (
    <DirhamSymbol
      type={symbolType}
      size={cfg.symbolSize}
      color={resolvedSymbolColor}
      verticalAlign={cfg.verticalAlign}
      className={
        [providerConfig.symbolClassName, props.symbolClassName].filter(Boolean).join(' ') ||
        undefined
      }
      style={{ ...providerConfig.symbolStyle, ...props.symbolStyle }}
      decorative
    />
  );

  const amountClass =
    [providerConfig.amountClassName, props.amountClassName].filter(Boolean).join(' ') ||
    undefined;

  const amountStyleMerged: React.CSSProperties | undefined =
    providerConfig.amountStyle || props.amountStyle || cfg.amountColor
      ? {
          ...(cfg.amountColor !== undefined ? { color: cfg.amountColor } : null),
          ...providerConfig.amountStyle,
          ...props.amountStyle,
        }
      : undefined;

  const computedAriaLabel =
    ariaLabel ?? `${isNegative ? '-' : ''}${formattedNumber} UAE Dirhams`;

  const resolvedDir = dir ?? (symbolType === 'arabic' ? 'auto' : undefined);

  const Tag = as;
  return (
    <Tag
      {...htmlProps}
      className={rootClassName}
      style={rootStyle}
      dir={resolvedDir}
      aria-label={computedAriaLabel}
    >
      {prefix !== undefined && prefix !== null ? (
        <span className="dirham-price__prefix">{prefix}</span>
      ) : null}
      {isNegative ? (
        <span className="dirham-price__sign" aria-hidden="true">
          -
        </span>
      ) : null}
      {symbolPosition === 'prefix' ? symbolNode : null}
      <span className={amountClass} style={amountStyleMerged}>
        {formattedNumber}
      </span>
      {symbolPosition === 'suffix' ? symbolNode : null}
      {suffix !== undefined && suffix !== null ? (
        <span className="dirham-price__suffix">{suffix}</span>
      ) : null}
    </Tag>
  );
}

/**
 * Displays a formatted UAE Dirham price with configurable symbol, locale, decimals, and typography.
 * Inherits defaults from `DirhamProvider` when present, and works standalone without a provider.
 */
export function DirhamPrice(props: DirhamPriceProps): React.ReactElement {
  const providerConfig = useDirhamConfig();
  return renderDirhamPrice(props, providerConfig);
}

/**
 * Pure server-compatible `DirhamPrice` that never touches React Context.
 * Exported from `dirham-kit/react/server` for Next.js React Server Components.
 */
export function ServerDirhamPrice(props: DirhamPriceProps): React.ReactElement {
  return renderDirhamPrice(props, {});
}
