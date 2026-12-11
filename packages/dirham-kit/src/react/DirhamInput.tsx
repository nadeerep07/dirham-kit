'use client';

import * as React from 'react';
import { DEFAULT_LOCALE } from '../constants';
import { toFils } from '../fils';
import { formatDirhamInput } from '../input';
import { parseDirham } from '../parse';
import { resolveSymbolPosition } from '../symbol';
import type { DirhamInputValue, DirhamSymbolPosition, DirhamSymbolType } from '../types';
import { useDirhamConfig } from './context';
import { DirhamSymbol } from './DirhamSymbol';

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? React.useLayoutEffect : React.useEffect;

export interface DirhamInputProps
  extends Omit<
    React.InputHTMLAttributes<HTMLInputElement>,
    'value' | 'defaultValue' | 'onChange' | 'type'
  > {
  /** Controlled value (numeric amount or formatted string). */
  value?: DirhamInputValue | null;
  /** Uncontrolled initial value. */
  defaultValue?: DirhamInputValue | null;
  /** Symbol display type (`'icon' | 'arabic' | 'aed' | 'dh'`). */
  symbolType?: DirhamSymbolType;
  /** Symbol placement (`'prefix' | 'suffix' | 'auto'`). */
  symbolPosition?: DirhamSymbolPosition;
  /** Symbol size. Defaults to `'1em'`. */
  symbolSize?: number | string;
  /** Locale used to infer default separators. Defaults to `'en-AE'`. */
  locale?: string;
  /** Maximum decimal places allowed. Defaults to `2`. */
  decimalDigits?: number;
  /**
   * Pad trailing decimal zeros up to `decimalDigits` (e.g. `1250.5` -> `"1,250.50"`)
   * on initial render, controlled numeric updates when blurred, and on blur.
   * Never forces padding while actively typing so caret positioning stays smooth.
   * Defaults to `false`.
   */
  padDecimals?: boolean;
  /**
   * Format the current numeric value with fixed `decimalDigits` padding when the input loses focus.
   * Defaults to `false`.
   */
  formatOnBlur?: boolean;
  /** Allow negative amounts. Defaults to `false`. */
  allowNegative?: boolean;
  /** Minimum valid amount (sets invalid state when below). */
  minAmount?: number;
  /** Maximum allowed amount (blocks input exceeding this value). */
  maxAmount?: number;
  /** Explicit validation error state. */
  invalid?: boolean;
  /** Optional error message (rendered with `role="alert"` if provided). */
  errorMessage?: string;
  /** Show a clear (`×`) button when a value is present. Defaults to `false`. */
  showClearButton?: boolean;
  /** Accessible label for the clear button. Defaults to `'Clear amount'`. */
  clearButtonLabel?: string;
  /** Custom thousands separator (overrides locale default). */
  thousandSeparator?: string;
  /** Custom decimal separator (overrides locale default). */
  decimalSeparator?: string;
  /** Class name for the outer wrapper element. */
  wrapperClassName?: string;
  /** Inline style for the outer wrapper element. */
  wrapperStyle?: React.CSSProperties;
  /** Class name for the inner `<input>` element. */
  inputClassName?: string;
  /** Inline style for the inner `<input>` element. */
  inputStyle?: React.CSSProperties;
  /** Class name for the currency symbol. */
  symbolClassName?: string;
  /** Inline style for the currency symbol. */
  symbolStyle?: React.CSSProperties;
  /** Called on every edit with both the formatted string and parsed numeric value. */
  onChange?: (formattedValue: string, numericValue: number | null) => void;
  /** Convenience callback receiving the parsed numeric value (`number | null`). */
  onValueChange?: (numericValue: number | null) => void;
  /** Convenience callback receiving integer Fils (`number | null`). */
  onFilsChange?: (fils: number | null) => void;
}

function getLocaleSeparators(locale: string): { thousand: string; decimal: string } {
  try {
    const parts = new Intl.NumberFormat(locale).formatToParts(1234.5);
    const group = parts.find((p) => p.type === 'group')?.value ?? ',';
    const decimal = parts.find((p) => p.type === 'decimal')?.value ?? '.';
    return { thousand: group, decimal };
  } catch {
    return { thousand: ',', decimal: '.' };
  }
}

function addGrouping(integerDigits: string, separator: string): string {
  if (integerDigits.length <= 3) return integerDigits;
  return integerDigits.replace(/\B(?=(\d{3})+(?!\d))/g, separator);
}

function formatPaddedNumeric(
  numeric: number,
  decimalDigits: number,
  thousandSeparator: string,
  decimalSeparator: string,
): string {
  const safeDigits = Math.max(0, Math.trunc(decimalDigits));
  const isNeg = numeric < 0;
  const fixed = Math.abs(numeric).toFixed(safeDigits);
  const [intPart = '0', decPart] = fixed.split('.');
  const grouped = addGrouping(intPart, thousandSeparator);
  return `${isNeg ? '-' : ''}${grouped}${decPart !== undefined ? `${decimalSeparator}${decPart}` : ''}`;
}

function formatInitialValue(
  val: DirhamInputValue | null | undefined,
  decimalDigits: number,
  thousandSeparator: string,
  decimalSeparator: string,
  allowNegative: boolean,
  padDecimals: boolean,
  locale: string,
): string {
  if (val === null || val === undefined || val === '') {
    return '';
  }
  if (padDecimals) {
    const parsed = parseDirham(val, { locale });
    if (parsed !== null && (allowNegative || parsed >= 0)) {
      return formatPaddedNumeric(parsed, decimalDigits, thousandSeparator, decimalSeparator);
    }
  }
  const raw = typeof val === 'number' ? String(val) : val;
  const res = formatDirhamInput(raw, {
    decimalDigits,
    thousandSeparator,
    decimalSeparator,
    allowNegative,
  });
  return res.formatted;
}

/**
 * Accessible, customizable UAE Dirham currency input with live thousands formatting,
 * smart caret preservation, optional decimal padding (`padDecimals`, `formatOnBlur`),
 * IME composition support, paste handling, and mobile decimal keyboard.
 */
export const DirhamInput = React.forwardRef<HTMLInputElement, DirhamInputProps>(
  function DirhamInput(
    {
      value,
      defaultValue,
      symbolType,
      symbolPosition,
      symbolSize = '1em',
      locale,
      decimalDigits = 2,
      padDecimals = false,
      formatOnBlur = false,
      allowNegative = false,
      minAmount,
      maxAmount,
      invalid,
      errorMessage,
      showClearButton = false,
      clearButtonLabel = 'Clear amount',
      thousandSeparator,
      decimalSeparator,
      wrapperClassName,
      wrapperStyle,
      inputClassName,
      inputStyle,
      symbolClassName,
      symbolStyle,
      className,
      style,
      disabled = false,
      readOnly = false,
      placeholder = '0.00',
      onChange,
      onValueChange,
      onFilsChange,
      onFocus,
      onBlur,
      onCompositionStart,
      onCompositionEnd,
      onPaste,
      id,
      ...restInputProps
    },
    forwardedRef,
  ) {
    const providerConfig = useDirhamConfig();
    const effectiveLocale = locale ?? providerConfig.locale ?? DEFAULT_LOCALE;
    const effectiveSymbolType = symbolType ?? providerConfig.symbolType ?? 'icon';
    const effectivePosition = resolveSymbolPosition(
      effectiveSymbolType,
      symbolPosition ?? providerConfig.symbolPosition,
    );

    const localeSeps = React.useMemo(
      () => getLocaleSeparators(effectiveLocale),
      [effectiveLocale],
    );
    const activeThousandSep = thousandSeparator ?? localeSeps.thousand;
    const activeDecimalSep = decimalSeparator ?? localeSeps.decimal;

    const isControlled = value !== undefined;
    const [isFocused, setIsFocused] = React.useState<boolean>(false);
    const [internalText, setInternalText] = React.useState<string>(() =>
      formatInitialValue(
        isControlled ? value : defaultValue,
        decimalDigits,
        activeThousandSep,
        activeDecimalSep,
        allowNegative,
        padDecimals,
        effectiveLocale,
      ),
    );

    const inputRef = React.useRef<HTMLInputElement | null>(null);
    const pendingCaretRef = React.useRef<number | null>(null);
    const isComposingRef = React.useRef<boolean>(false);

    // Sync controlled value changes from parent
    const controlledFormatted = React.useMemo(() => {
      if (!isControlled) return null;
      if (value === null || value === '') {
        // Preserve lone "-" while user is actively typing a negative amount
        if (isFocused && allowNegative && internalText === '-') {
          return '-';
        }
        return '';
      }
      // While focused and parent echoes the same numeric value (e.g. user typed "100." or "100.5"),
      // preserve the user's in-progress string so caret position is never disrupted.
      if (isFocused && typeof value === 'number') {
        const currentParsed = parseDirham(internalText, { locale: effectiveLocale });
        if (currentParsed !== null && currentParsed === value) {
          return internalText;
        }
      }
      return formatInitialValue(
        value,
        decimalDigits,
        activeThousandSep,
        activeDecimalSep,
        allowNegative,
        padDecimals && !isFocused,
        effectiveLocale,
      );
    }, [
      isControlled,
      isFocused,
      value,
      internalText,
      effectiveLocale,
      decimalDigits,
      activeThousandSep,
      activeDecimalSep,
      allowNegative,
      padDecimals,
    ]);

    const displayValue = isControlled ? (controlledFormatted ?? '') : internalText;

    // Restore caret position after React updates the input value (SSR-safe on React 18 & 19)
    useIsomorphicLayoutEffect(() => {
      const el = inputRef.current;
      const target = pendingCaretRef.current;
      if (el && target !== null && document.activeElement === el) {
        const clamped = Math.max(0, Math.min(target, el.value.length));
        el.setSelectionRange(clamped, clamped);
      }
      pendingCaretRef.current = null;
    });

    const setRefs = React.useCallback(
      (node: HTMLInputElement | null) => {
        inputRef.current = node;
        if (typeof forwardedRef === 'function') {
          forwardedRef(node);
        } else if (forwardedRef) {
          forwardedRef.current = node;
        }
      },
      [forwardedRef],
    );

    const applyFormattedEdit = (rawText: string, caret: number) => {
      const result = formatDirhamInput(rawText, {
        decimalDigits,
        allowNegative,
        maxAmount,
        thousandSeparator: activeThousandSep,
        decimalSeparator: activeDecimalSep,
        previousValue: displayValue,
        caretPosition: caret,
      });

      pendingCaretRef.current = result.caretPosition;
      setInternalText(result.formatted);

      if (!result.rejected) {
        onChange?.(result.formatted, result.numericValue);
        onValueChange?.(result.numericValue);
        onFilsChange?.(result.fils);
      }
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const raw = e.target.value;
      const caret = e.target.selectionStart ?? raw.length;

      // Do not interrupt IME composition
      if (isComposingRef.current) {
        setInternalText(raw);
        return;
      }

      applyFormattedEdit(raw, caret);
    };

    const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
      setIsFocused(true);
      onFocus?.(e);
    };

    const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
      setIsFocused(false);

      if ((padDecimals || formatOnBlur) && !readOnly && !disabled) {
        if (displayValue === '-') {
          setInternalText('');
          onChange?.('', null);
          onValueChange?.(null);
          onFilsChange?.(null);
        } else if (displayValue.length > 0) {
          const parsed = parseDirham(displayValue, { locale: effectiveLocale });
          if (parsed !== null) {
            const padded = formatPaddedNumeric(
              parsed,
              decimalDigits,
              activeThousandSep,
              activeDecimalSep,
            );
            if (padded !== displayValue) {
              setInternalText(padded);
              onChange?.(padded, parsed);
              try {
                onFilsChange?.(toFils(parsed));
              } catch {
                // Keep existing Fils value if out of safe range
              }
            }
          }
        }
      }

      onBlur?.(e);
    };

    const handleCompositionStart = (e: React.CompositionEvent<HTMLInputElement>) => {
      isComposingRef.current = true;
      onCompositionStart?.(e);
    };

    const handleCompositionEnd = (e: React.CompositionEvent<HTMLInputElement>) => {
      isComposingRef.current = false;
      const target = e.currentTarget;
      applyFormattedEdit(target.value, target.selectionStart ?? target.value.length);
      onCompositionEnd?.(e);
    };

    const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
      onPaste?.(e);
      if (e.defaultPrevented) return;

      const pasted = e.clipboardData?.getData('text');
      if (!pasted) return;

      const parsed = parseDirham(pasted, { locale: effectiveLocale });
      if (parsed !== null) {
        e.preventDefault();
        const formattedRaw = String(parsed).replace('.', activeDecimalSep);
        applyFormattedEdit(formattedRaw, formattedRaw.length);
      }
    };

    const handleClear = () => {
      pendingCaretRef.current = 0;
      setInternalText('');
      onChange?.('', null);
      onValueChange?.(null);
      onFilsChange?.(null);
      inputRef.current?.focus();
    };

    // Compute min/max validation state
    const currentNumeric = parseDirham(displayValue, { locale: effectiveLocale });
    const isBelowMin =
      minAmount !== undefined && currentNumeric !== null && currentNumeric < minAmount;
    const isAboveMax =
      maxAmount !== undefined && currentNumeric !== null && currentNumeric > maxAmount;
    const isInvalid = Boolean(invalid || errorMessage || isBelowMin || isAboveMax);

    const errorId = id ? `${id}-error` : undefined;

    const symbolNode = (
      <DirhamSymbol
        type={effectiveSymbolType}
        size={symbolSize}
        className={symbolClassName}
        style={symbolStyle}
        decorative
      />
    );

    return (
      <div style={{ display: 'inline-flex', flexDirection: 'column', gap: '0.25rem' }}>
        <div
          className={['dirham-input-wrapper', wrapperClassName, className]
            .filter(Boolean)
            .join(' ')}
          data-invalid={isInvalid ? 'true' : undefined}
          data-disabled={disabled ? 'true' : undefined}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            padding: '0.45rem 0.7rem',
            border: `1px solid ${isInvalid ? '#dc2626' : 'rgba(128, 128, 128, 0.35)'}`,
            borderRadius: '0.5rem',
            opacity: disabled ? 0.55 : 1,
            ...wrapperStyle,
            ...style,
          }}
        >
          {effectivePosition === 'prefix' ? symbolNode : null}
          <input
            ref={setRefs}
            id={id}
            type="text"
            inputMode={decimalDigits > 0 ? 'decimal' : 'numeric'}
            autoComplete="off"
            value={displayValue}
            placeholder={placeholder}
            disabled={disabled}
            readOnly={readOnly}
            aria-invalid={isInvalid || undefined}
            aria-describedby={isInvalid && errorId ? errorId : restInputProps['aria-describedby']}
            className={inputClassName ? `dirham-input ${inputClassName}` : 'dirham-input'}
            style={{
              flex: '1 1 auto',
              minWidth: 0,
              border: 'none',
              outline: 'none',
              background: 'transparent',
              color: 'inherit',
              font: 'inherit',
              fontVariantNumeric: 'tabular-nums',
              ...inputStyle,
            }}
            onChange={handleInputChange}
            onFocus={handleFocus}
            onBlur={handleBlur}
            onCompositionStart={handleCompositionStart}
            onCompositionEnd={handleCompositionEnd}
            onPaste={handlePaste}
            {...restInputProps}
          />
          {showClearButton && displayValue.length > 0 && !disabled && !readOnly ? (
            <button
              type="button"
              className="dirham-input-clear"
              aria-label={clearButtonLabel}
              onClick={handleClear}
              style={{
                border: 'none',
                background: 'transparent',
                color: 'inherit',
                cursor: 'pointer',
                padding: '0.15rem',
                lineHeight: 1,
              }}
            >
              ×
            </button>
          ) : null}
          {effectivePosition === 'suffix' ? symbolNode : null}
        </div>
        {errorMessage ? (
          <span
            id={errorId}
            role="alert"
            className="dirham-input-error"
            style={{ color: '#dc2626', fontSize: '0.8em' }}
          >
            {errorMessage}
          </span>
        ) : null}
      </div>
    );
  },
);
