'use client';

import * as React from 'react';
import type { DirhamConfig } from './types';

const DirhamContext = React.createContext<DirhamConfig>({});

export interface DirhamProviderProps extends DirhamConfig {
  children: React.ReactNode;
}

/**
 * App-wide configuration provider for `dirham-kit/react` components.
 *
 * Supports nested providers: inner providers inherit and override outer provider values.
 * Individual component props always take highest precedence over provider defaults.
 *
 * Configuration precedence (highest to lowest):
 * 1. Component prop
 * 2. Nearest `DirhamProvider`
 * 3. Outer `DirhamProvider`(s)
 * 4. Package built-in defaults
 */
export function DirhamProvider({ children, ...config }: DirhamProviderProps) {
  const parentConfig = React.useContext(DirhamContext);

  const mergedConfig = React.useMemo<DirhamConfig>(() => {
    const next: DirhamConfig = { ...parentConfig };
    for (const [key, value] of Object.entries(config)) {
      if (value !== undefined) {
        (next as Record<string, unknown>)[key] = value;
      }
    }
    return next;
  }, [parentConfig, config]);

  return React.createElement(DirhamContext.Provider, { value: mergedConfig }, children);
}

/**
 * Returns the resolved `DirhamConfig` from the nearest `DirhamProvider`,
 * merged with built-in defaults.
 */
export function useDirham(): Required<
  Pick<DirhamConfig, 'symbolType' | 'locale' | 'formatNumber' | 'symbolPosition'>
> &
  DirhamConfig {
  const ctx = React.useContext(DirhamContext);
  return {
    symbolType: 'icon',
    locale: 'en-AE',
    formatNumber: true,
    symbolPosition: 'auto',
    ...ctx,
  };
}

/**
 * Internal hook reading the nearest `DirhamProvider` config (defaults to `{}`).
 */
export function useDirhamConfig(): DirhamConfig {
  return React.useContext(DirhamContext);
}
