import type { Metadata } from 'next';
import Link from 'next/link';
import { CodeBlock } from '@/components/CodeBlock';
import { SITE_URL } from '@/lib/docs-data';

export const metadata: Metadata = {
  title: 'Examples — Dirham Kit',
  description: 'Real-world Vanilla JS, React, Next.js App Router, E-Commerce, and Business Dashboard examples for dirham-kit.',
  alternates: { canonical: `${SITE_URL}/examples` },
};

export default function ExamplesPage() {
  return (
    <div className="container" style={{ padding: '2.5rem 1.25rem 4rem' }}>
      <h1 style={{ marginTop: 0 }}>Real-World Examples</h1>
      <p style={{ color: 'var(--text-muted)', maxWidth: 680 }}>
        All five runnable examples live in the repository under <code>examples/</code> and use the
        real <code>dirham-kit</code> package.
      </p>

      <div className="grid-3" style={{ marginTop: '1.5rem' }}>
        <div className="card">
          <h2 style={{ marginTop: 0, fontSize: '1.1rem' }}>Vanilla JS &amp; Node.js</h2>
          <p style={{ color: 'var(--text-muted)' }}>
            Formatting, parsing, Fils conversion, discount math, and SVG string rendering without React.
          </p>
          <CodeBlock code="node examples/vanilla-js/index.mjs" language="bash" />
        </div>
        <div className="card">
          <h2 style={{ marginTop: 0, fontSize: '1.1rem' }}>E-Commerce Storefront</h2>
          <p style={{ color: 'var(--text-muted)' }}>
            Strikethrough sale prices, percentage badges, price ranges, free-shipping badges, and
            animated Fils-safe cart totals.
          </p>
          <Link href="/docs/guides/ecommerce" className="btn">Read E-Commerce Guide</Link>
        </div>
        <div className="card">
          <h2 style={{ marginTop: 0, fontSize: '1.1rem' }}>Business &amp; FinTech Dashboard</h2>
          <p style={{ color: 'var(--text-muted)' }}>
            Compact YTD revenue KPIs, invoice tables, animated treasury balances, and validated payout inputs.
          </p>
          <Link href="/playground" className="btn">Try in Playground</Link>
        </div>
      </div>
    </div>
  );
}
