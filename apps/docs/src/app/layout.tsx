import type { Metadata } from 'next';
import 'dirham-kit/styles.css';
import './globals.css';
import { SiteHeader } from '@/components/SiteHeader';

export const metadata: Metadata = {
  title: 'Dirham Kit — UAE Dirham Currency Toolkit for JavaScript, TypeScript & React',
  description:
    'A comprehensive, customizable UAE Dirham (AED) currency toolkit for JavaScript, TypeScript, React, and Next.js by Nadeer E P.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <SiteHeader />
        <main>{children}</main>
        <footer
          style={{
            borderTop: '1px solid var(--border)',
            padding: '2rem 0',
            color: 'var(--text-muted)',
            fontSize: '0.88rem',
          }}
        >
          <div
            className="container"
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '1rem',
            }}
          >
            <span>
              <strong>dirham-kit</strong> — Independent open-source MIT project by{' '}
              <a
                href="https://www.nadeerep.in/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ textDecoration: 'underline' }}
              >
                Nadeer E P
              </a>
            </span>
            <span style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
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
                Flutter dirham_symbol
              </a>
              <a
                href="https://github.com/nadeerep07/dirham-kit/issues"
                target="_blank"
                rel="noopener noreferrer"
              >
                Issues
              </a>
            </span>
          </div>
        </footer>
      </body>
    </html>
  );
}
