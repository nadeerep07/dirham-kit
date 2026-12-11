import * as React from 'react';
import { useDirhamConfig } from './context';
import { renderDirhamPrice, type DirhamPriceProps } from './DirhamPrice';
import { splitConfigAndHtmlProps, type DirhamConfig } from './types';

export interface InlineDirhamTextProps extends Omit<DirhamPriceProps, 'as'> {
  /** Text or element rendered before the inline price. */
  prefix?: React.ReactNode;
  /** Text or element rendered after the inline price. */
  suffix?: React.ReactNode;
  /** Additional class name for the price span itself. */
  priceClassName?: string;
  /** Additional inline style for the price span itself. */
  priceStyle?: React.CSSProperties;
}

export function renderInlineDirhamText(
  props: InlineDirhamTextProps,
  providerConfig: DirhamConfig,
): React.ReactElement {
  const {
    prefix,
    suffix,
    amount,
    fallback,
    className,
    style,
    priceClassName,
    priceStyle,
    fontFamily,
    fontSize,
    fontWeight,
    color,
    dir,
    ...rest
  } = props;

  const { configProps, htmlProps } = splitConfigAndHtmlProps(rest);

  const rootStyle: React.CSSProperties = {
    display: 'inline',
    ...(fontFamily !== undefined ? { fontFamily } : null),
    ...(fontSize !== undefined ? { fontSize } : null),
    ...(fontWeight !== undefined ? { fontWeight } : null),
    ...(color !== undefined ? { color } : null),
    ...style,
  };

  return (
    <span
      {...htmlProps}
      className={className ? `dirham-inline-text ${className}` : 'dirham-inline-text'}
      style={rootStyle}
      dir={dir}
    >
      {prefix !== undefined && prefix !== null ? <>{prefix} </> : null}
      {renderDirhamPrice(
        {
          ...configProps,
          amount,
          fallback,
          className: priceClassName,
          style: priceStyle,
          color,
        },
        providerConfig,
      )}
      {suffix !== undefined && suffix !== null ? <> {suffix}</> : null}
    </span>
  );
}

/**
 * Displays a UAE Dirham currency amount embedded naturally inside a sentence with optional `prefix` and `suffix`.
 */
export function InlineDirhamText(props: InlineDirhamTextProps): React.ReactElement {
  const providerConfig = useDirhamConfig();
  return renderInlineDirhamText(props, providerConfig);
}

export function ServerInlineDirhamText(props: InlineDirhamTextProps): React.ReactElement {
  return renderInlineDirhamText(props, {});
}
