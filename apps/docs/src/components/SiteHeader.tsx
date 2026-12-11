'use client';

import * as React from 'react';
import Link from 'next/link';
import { DirhamIcon } from 'dirham-kit/react';

export function SiteHeader() {
  const [theme, setTheme] = React.useState<'light' | 'dark'>('light');

  React.useEffect(() => {
    const stored = window.localStorage.getItem('dirham-kit-theme');
    const initial =
      stored === 'dark' || stored === 'light'
        ? stored
        : window.matchMedia('(prefers-color-scheme: dark)').matches
          ? 'dark'
          : 'light';
    setTheme(initial);
    document.documentElement.setAttribute('data-theme', initial);
  }, []);

  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    document.documentElement.setAttribute('data-theme', next);
    window.localStorage.setItem('dirham-kit-theme', next);
  };

  return (
    <header className="nav">
      <div className="container nav-inner">
        <Link href="/" className="brand">
          <span className="brand-mark" aria-hidden="true">
            <DirhamIcon size={18} color="currentColor" decorative />
          </span>
          <span>Dirham Kit</span>
          <span className="brand-badge">v0.1.1 · AED</span>
        </Link>
        <nav className="nav-links" aria-label="Primary navigation">
          <Link href="/docs">Docs</Link>
          <Link href="/playground">Playground</Link>
          <Link href="/docs#api-reference">API</Link>
          <a
            href="https://github.com/nadeerep07/dirham-kit"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <a
            href="https://pub.dev/packages/dirham_symbol"
            target="_blank"
            rel="noopener noreferrer"
          >
            Flutter
          </a>
          <button
            type="button"
            className="btn"
            style={{ padding: '0.4rem 0.75rem', fontSize: '0.82rem' }}
            onClick={toggleTheme}
            aria-label="Toggle light and dark theme"
          >
            {theme === 'light' ? 'Dark' : 'Light'}
          </button>
        </nav>
      </div>
    </header>
  );
}
