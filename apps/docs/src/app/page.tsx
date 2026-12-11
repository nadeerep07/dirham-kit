import Link from 'next/link';
import {
  DirhamBadge,
  DirhamIcon,
  DirhamPrice,
  DirhamPriceRange,
  DirhamSalePrice,
  InlineDirhamText,
} from 'dirham-kit/react/server';
import { CodeBlock } from '@/components/CodeBlock';

export default function HomePage() {
  return (
    <div>
      {/* Editorial Hero */}
      <section style={{ padding: '4.5rem 0 3.5rem', borderBottom: '1px solid var(--border)' }}>
        <div className="container" style={{ maxWidth: 920, textAlign: 'center' }}>
          <div style={{ display: 'inline-flex', marginBottom: '1.25rem' }}>
            <DirhamBadge
              amount={100}
              prefix="UAE Dirham Toolkit ·"
              suffix="JS · TS · React · Next.js"
              symbolType="icon"
              backgroundColor="var(--accent-soft)"
              textColor="var(--accent)"
              borderColor="var(--accent)"
            />
          </div>

          <h1
            style={{
              fontSize: 'clamp(2.25rem, 5vw, 3.5rem)',
              lineHeight: 1.1,
              letterSpacing: '-0.03em',
              margin: '0 0 1.25rem',
            }}
          >
            The Customizable UAE Dirham Toolkit for{' '}
            <span style={{ color: 'var(--accent)' }}>Modern Web Apps</span>
          </h1>

          <p
            style={{
              fontSize: '1.12rem',
              color: 'var(--text-muted)',
              maxWidth: 700,
              margin: '0 auto 2rem',
            }}
          >
            Built for e-commerce, POS, ERP, invoicing, and fintech dashboards. Official SVG symbol
            rendering, Intl-backed formatting, safe integer Fils arithmetic, Arabic &amp; RTL,
            e-commerce sale pricing, accessible currency inputs, and Next.js App Router support —
            the web counterpart to Flutter&apos;s{' '}
            <a
              href="https://pub.dev/packages/dirham_symbol"
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: 'underline', color: 'var(--text)' }}
            >
              dirham_symbol
            </a>
            .
          </p>

          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              flexWrap: 'wrap',
              gap: '0.75rem',
              marginBottom: '2.25rem',
            }}
          >
            <Link href="/playground" className="btn btn-primary">
              Open Interactive Playground
            </Link>
            <Link href="/docs" className="btn">
              Read Documentation
            </Link>
          </div>

          <div style={{ maxWidth: 460, margin: '0 auto', textAlign: 'left' }}>
            <CodeBlock code="npm install dirham-kit" language="bash" />
          </div>
        </div>
      </section>

      {/* Live RSC Showcase */}
      <section style={{ padding: '3.5rem 0', background: 'var(--bg-subtle)' }}>
        <div className="container">
          <h2 style={{ marginTop: 0, fontSize: '1.45rem', letterSpacing: '-0.02em' }}>
            Rendered on the server with <code>dirham-kit/react/server</code>
          </h2>
          <div className="grid-3">
            <div className="card">
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: 8 }}>
                Independent Symbol &amp; Amount Styling
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <DirhamIcon size={32} color="var(--accent)" />
                <DirhamPrice
                  amount={1250.5}
                  symbolColor="var(--accent)"
                  fontSize={26}
                  fontWeight={700}
                />
              </div>
            </div>

            <div className="card">
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: 8 }}>
                E-Commerce Sale Price &amp; Auto Discount
              </div>
              <DirhamSalePrice originalAmount={499} saleAmount={349} fontSize={20} />
            </div>

            <div className="card">
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: 8 }}>
                Price Range &amp; Arabic RTL Numerals
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <DirhamPriceRange minAmount={50} maxAmount={250} fontSize={18} />
                <DirhamPrice
                  amount={1500.5}
                  symbolType="arabic"
                  useEasternArabicNumerals
                  fontSize={18}
                />
              </div>
            </div>
          </div>

          <div className="card" style={{ marginTop: '1rem' }}>
            <InlineDirhamText
              prefix="Free express UAE delivery on orders starting from"
              amount={150}
              suffix="— computed with safe integer Fils arithmetic."
              fontSize={16}
            />
          </div>
        </div>
      </section>

      {/* Architecture Highlights */}
      <section style={{ padding: '3.5rem 0' }}>
        <div className="container">
          <h2 style={{ marginTop: 0, fontSize: '1.45rem', letterSpacing: '-0.02em' }}>
            Designed for real-world commerce &amp; finance
          </h2>
          <div className="grid-3">
            <div className="card">
              <h3 style={{ marginTop: 0 }}>Framework-Independent Core</h3>
              <p style={{ color: 'var(--text-muted)', marginBottom: 0 }}>
                Import <code>dirham-kit</code> in Node.js, Edge runtimes, Vanilla JS, or any future
                Vue, Angular, or Svelte adapter without bundling React.
              </p>
            </div>
            <div className="card">
              <h3 style={{ marginTop: 0 }}>Next.js App Router Ready</h3>
              <p style={{ color: 'var(--text-muted)', marginBottom: 0 }}>
                Dedicated <code>dirham-kit/react/server</code> entry with zero{' '}
                <code>&apos;use client&apos;</code> for Server Components, plus full interactive
                client components in <code>dirham-kit/react</code>.
              </p>
            </div>
            <div className="card">
              <h3 style={{ marginTop: 0 }}>Safe Fils &amp; Explicit Rounding</h3>
              <p style={{ color: 'var(--text-muted)', marginBottom: 0 }}>
                Strict validation (never silently turns invalid strings into 0), 5 explicit rounding
                modes, and safe integer minor-unit conversions.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
