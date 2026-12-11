'use client';

import * as React from 'react';
import { parseDirham } from '../parse';
import type { DirhamInputValue } from '../types';
import { useDirhamConfig } from './context';
import { renderDirhamPrice, type DirhamPriceProps } from './DirhamPrice';

export type DirhamEasingPreset = 'linear' | 'easeOutCubic' | 'easeOutQuart' | 'easeInOutCubic';
export type DirhamEasing = DirhamEasingPreset | ((t: number) => number);

export interface AnimatedDirhamPriceProps extends Omit<DirhamPriceProps, 'onAnimationEnd'> {
  /** Target numeric amount to animate toward. */
  amount: DirhamInputValue;
  /** Optional starting value for the initial mount animation. */
  initialValue?: DirhamInputValue;
  /** Animation duration in milliseconds. Defaults to `500`. */
  duration?: number;
  /** Easing preset name or custom `(t: number) => number` function. Defaults to `'easeOutCubic'`. */
  easing?: DirhamEasing;
  /** Respect `prefers-reduced-motion: reduce`. Defaults to `true`. */
  respectReducedMotion?: boolean;
  /** Called when an animation finishes. */
  onAnimationEnd?: (finalValue: number) => void;
}

const EASING_FUNCTIONS: Record<DirhamEasingPreset, (t: number) => number> = {
  linear: (t) => t,
  easeOutCubic: (t) => 1 - Math.pow(1 - t, 3),
  easeOutQuart: (t) => 1 - Math.pow(1 - t, 4),
  easeInOutCubic: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
};

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Smoothly animates UAE Dirham price transitions using browser-native `requestAnimationFrame`.
 *
 * Ideal for shopping cart totals, fintech wallet balances, and live revenue dashboards.
 * Respects `prefers-reduced-motion`, handles rapid value updates cleanly, and cancels animation
 * frames automatically on unmount.
 */
export function AnimatedDirhamPrice({
  amount,
  initialValue,
  duration = 500,
  easing = 'easeOutCubic',
  respectReducedMotion = true,
  onAnimationEnd,
  ...restProps
}: AnimatedDirhamPriceProps): React.ReactElement {
  const providerConfig = useDirhamConfig();
  const locale = restProps.locale ?? providerConfig.locale;

  const targetNumeric = parseDirham(amount, { locale, strict: true })!;
  const initialNumeric =
    initialValue !== undefined
      ? (parseDirham(initialValue, { locale, strict: true }) ?? targetNumeric)
      : targetNumeric;

  const [displayAmount, setDisplayAmount] = React.useState<number>(initialNumeric);
  const currentRef = React.useRef<number>(initialNumeric);
  const rafRef = React.useRef<number | null>(null);
  const onEndRef = React.useRef(onAnimationEnd);
  onEndRef.current = onAnimationEnd;

  React.useEffect(() => {
    const startValue = currentRef.current;
    const endValue = targetNumeric;

    if (startValue === endValue) {
      return;
    }

    const skipAnimation =
      duration <= 0 ||
      typeof requestAnimationFrame !== 'function' ||
      (respectReducedMotion && prefersReducedMotion());

    if (skipAnimation) {
      currentRef.current = endValue;
      setDisplayAmount(endValue);
      onEndRef.current?.(endValue);
      return;
    }

    const easeFn = typeof easing === 'function' ? easing : EASING_FUNCTIONS[easing];
    let startTime: number | null = null;
    let cancelled = false;

    const tick = (now: number) => {
      if (cancelled) return;
      if (startTime === null) {
        startTime = now;
      }
      const elapsed = now - startTime;
      const rawProgress = Math.min(1, elapsed / duration);
      const easedProgress = easeFn(rawProgress);
      const nextValue = startValue + (endValue - startValue) * easedProgress;

      currentRef.current = nextValue;
      setDisplayAmount(nextValue);

      if (rawProgress < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        currentRef.current = endValue;
        setDisplayAmount(endValue);
        rafRef.current = null;
        onEndRef.current?.(endValue);
      }
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      if (rafRef.current !== null && typeof cancelAnimationFrame === 'function') {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [targetNumeric, duration, easing, respectReducedMotion]);

  // Preserve smart decimal decision based on target amount so animation doesn't flicker decimals
  const effectiveShowDecimals =
    restProps.showDecimals ??
    providerConfig.showDecimals ??
    (Math.abs(targetNumeric % 1) >= 1e-12);

  return renderDirhamPrice(
    {
      ...restProps,
      amount: displayAmount,
      showDecimals: effectiveShowDecimals,
    },
    providerConfig,
  );
}
