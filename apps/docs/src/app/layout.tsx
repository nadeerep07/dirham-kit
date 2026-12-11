import type { Metadata } from 'next';
import 'dirham-kit/styles.css';
import './globals.css';
import { SiteHeader } from '@/components/SiteHeader';
import { PACKAGE_VERSION, SITE_URL } from '@/lib/docs-data';

export const metadata: Metadata = {
  title: 'Dirham Kit — UAE Dirham Currency Toolkit for JavaScript, TypeScript & React',
  description:
    'A customizable UAE Dirham (AED) currency toolkit for JavaScript, TypeScript, React, and Next.js by Nadeer E P.',
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: SITE_URL },
  openGraph: {
    title: 'Dirham Kit — UAE Dirham Currency Toolkit',
    description:
      'Official UAE Dirham symbol, formatting, Fils math, currency inputs, e-commerce sale prices, animations, and theming for JS, TS, React & Next.js.',
    url: SITE_URL,
    siteName: 'Dirham Kit',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dirham Kit — UAE Dirham Currency Toolkit',
    description:
      'Customizable UAE Dirham currency toolkit for JavaScript, TypeScript, React & Next.js.',
  },
};

const SITE_JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'SoftwareApplication',
      name: 'dirham-kit',
      applicationCategory: 'DeveloperApplication',
      operatingSystem: 'Cross-platform',
      softwareVersion: PACKAGE_VERSION,
      license: 'https://opensource.org/licenses/MIT',
      url: SITE_URL,
      codeRepository: 'https://github.com/nadeerep07/dirham-kit',
      author: {
        '@type': 'Person',
        name: 'Nadeer E P',
        url: 'https://www.nadeerep.in/',
      },
    },
    {
      '@type': 'Person',
      name: 'Nadeer E P',
      url: 'https://www.nadeerep.in/',
      sameAs: ['https://github.com/nadeerep07', 'https://pub.dev/packages/dirham_symbol'],
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(SITE_JSON_LD) }}
        />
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
              <a href="/examples">Examples</a>
              <a href="/benchmarks">Benchmarks</a>
              <a href="/changelog">Changelog</a>
              <a href="/llms.txt">llms.txt</a>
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
            </span>
          </div>
        </footer>
      </body>
    </html>
  );
}
