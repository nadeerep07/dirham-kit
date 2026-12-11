import type { Metadata } from 'next';
import { CodeBlock } from '@/components/CodeBlock';

export const metadata: Metadata = {
  title: 'Documentation — Dirham Kit',
  description: 'Complete developer reference for dirham-kit.',
};

const NAV_ITEMS = [
  ['#installation', 'Installation'],
  ['#quick-start', 'Quick Start'],
  ['#core-utilities', 'Core Utilities'],
  ['#react-components', 'React Components'],
  ['#theme-configuration', 'Theme Configuration'],
  ['#formatting-reference', 'Formatting & Rounding'],
  ['#arabic-rtl', 'Arabic & RTL'],
  ['#ecommerce', 'E-Commerce'],
  ['#frameworks', 'Framework Guides'],
  ['#flutter-migration', 'Flutter Migration'],
  ['#api-reference', 'API Reference'],
  ['#changelog', 'Changelog'],
] as const;

export default function DocsPage() {
  return (
    <div className="container docs-layout">
      <aside className="docs-sidebar" aria-label="Documentation sections">
        {NAV_ITEMS.map(([href, label]) => (
          <a key={href} href={href}>
            {label}
          </a>
        ))}
      </aside>

      <article style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
        <section id="installation">
          <h1 style={{ marginTop: 0 }}>Documentation</h1>
          <p style={{ color: 'var(--text-muted)' }}>
            <code>dirham-kit</code> provides a framework-independent TypeScript core,
            React 18/19 components, and Next.js App Router server-safe components in a single
            tree-shakeable package.
          </p>
          <CodeBlock code={`pnpm add dirham-kit\n# or\nnpm install dirham-kit`} language="bash" />
        </section>

        <section id="quick-start">
          <h2>Quick Start</h2>
          <CodeBlock
            language="tsx"
            code={`import { formatDirham, parseDirham, toFils } from 'dirham-kit';
import { DirhamPrice, DirhamSalePrice } from 'dirham-kit/react';
import 'dirham-kit/styles.css'; // Optional

formatDirham(1500);            // "AED 1,500"
formatDirham(99.99);           // "AED 99.99"
parseDirham('AED 1,250.50');   // 1250.5
toFils(19.99);                 // 1999

export function ProductPrice() {
  return <DirhamSalePrice originalAmount={200} saleAmount={150} />;
}`}
          />
        </section>

        <section id="core-utilities">
          <h2>Core Utilities</h2>
          <p style={{ color: 'var(--text-muted)' }}>
            Import from <code>dirham-kit</code> — zero React or DOM dependencies. Safe in
            Node.js, Edge functions, Cloudflare Workers, and browsers.
          </p>
          <CodeBlock
            language="ts"
            code={`import {
  formatDirham,
  formatDirhamGlyph,
  formatDirhamCompact,
  parseDirham,
  toFils,
  filsToDirham,
  filsToDirhamString,
  formatDirhamInput,
  calculateDiscountPercentage,
  calculateSavings,
  getDirhamSvgString,
} from 'dirham-kit';

formatDirham(1250.5, { symbolType: 'arabic' }); // "1,250.50 د.إ"
formatDirhamGlyph(99.99);                        // "⃃ 99.99" (Unicode 18.0 U+20C3)
formatDirhamCompact(2500000);                    // "AED 2.5M"
filsToDirhamString(2500);                        // "AED 25.00"
calculateDiscountPercentage(200, 150);           // 25
calculateSavings(19.99, 14.99);                  // 5`}
          />
        </section>

        <section id="react-components">
          <h2>React Components</h2>
          <p style={{ color: 'var(--text-muted)' }}>
            All components inherit surrounding font family, size, weight, and text color by default
            without forcing any CSS framework.
          </p>
          <table className="table">
            <thead>
              <tr>
                <th>Component</th>
                <th>Entry</th>
                <th>Purpose</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code>DirhamIcon</code></td>
                <td><code>/react</code> &amp; <code>/react/server</code></td>
                <td>Standalone distortion-free official UAE Dirham SVG</td>
              </tr>
              <tr>
                <td><code>DirhamSymbol</code></td>
                <td><code>/react</code> &amp; <code>/react/server</code></td>
                <td>Renders <code>icon</code>, <code>arabic</code>, <code>aed</code>, or <code>dh</code></td>
              </tr>
              <tr>
                <td><code>DirhamPrice</code></td>
                <td><code>/react</code> &amp; <code>/react/server</code></td>
                <td>Formatted price with symbol, decimals, locale, compact</td>
              </tr>
              <tr>
                <td><code>InlineDirhamText</code></td>
                <td><code>/react</code> &amp; <code>/react/server</code></td>
                <td>Price embedded inside natural sentences with prefix/suffix</td>
              </tr>
              <tr>
                <td><code>DirhamPriceRange</code></td>
                <td><code>/react</code> &amp; <code>/react/server</code></td>
                <td>Min–max price range with configurable separator &amp; repetition</td>
              </tr>
              <tr>
                <td><code>DirhamSalePrice</code></td>
                <td><code>/react</code> &amp; <code>/react/server</code></td>
                <td>Strikethrough original price, sale price, and discount badge</td>
              </tr>
              <tr>
                <td><code>DirhamBadge</code></td>
                <td><code>/react</code> &amp; <code>/react/server</code></td>
                <td>Promotional currency pill or clickable chip</td>
              </tr>
              <tr>
                <td><code>DirhamInput</code></td>
                <td><code>/react</code> (client)</td>
                <td>Live-formatted currency input with caret preservation &amp; Fils callback</td>
              </tr>
              <tr>
                <td><code>AnimatedDirhamPrice</code></td>
                <td><code>/react</code> (client)</td>
                <td>RAF-animated price ticker respecting <code>prefers-reduced-motion</code></td>
              </tr>
            </tbody>
          </table>
        </section>

        <section id="theme-configuration">
          <h2>Theme Configuration (<code>DirhamProvider</code>)</h2>
          <p style={{ color: 'var(--text-muted)' }}>
            Precedence (highest to lowest): Component prop &rarr; Nearest{' '}
            <code>DirhamProvider</code> &rarr; Outer <code>DirhamProvider</code> &rarr; Built-in
            defaults.
          </p>
          <CodeBlock
            language="tsx"
            code={`import { DirhamProvider, DirhamPrice } from 'dirham-kit/react';

export function App() {
  return (
    <DirhamProvider
      locale="en-AE"
      symbolType="icon"
      showDecimals={true}
      symbolPosition="prefix"
    >
      <DirhamPrice amount={250} />
      <DirhamPrice amount={250} symbolType="arabic" showDecimals={false} />
    </DirhamProvider>
  );
}`}
          />
        </section>

        <section id="formatting-reference">
          <h2>Formatting Reference &amp; Rounding</h2>
          <p style={{ color: 'var(--text-muted)' }}>
            Invalid inputs throw <code>DirhamInvalidAmountError</code> in formatting functions and
            return <code>null</code> in <code>parseDirham()</code> (never silently coerced to{' '}
            <code>0</code>). Rounding supports <code>half-expand</code> (default),{' '}
            <code>half-even</code>, <code>floor</code>, <code>ceil</code>, and <code>trunc</code>.
          </p>
        </section>

        <section id="arabic-rtl">
          <h2>Arabic &amp; RTL Examples</h2>
          <CodeBlock
            language="tsx"
            code={`formatDirham(1250.5, {
  symbolType: 'arabic',
  locale: 'ar-AE',
  useEasternArabicNumerals: true,
  rtlIsolate: true,
});
// => "\\u2068١٬٢٥٠٫٥٠ د.إ\\u2069"`}
          />
        </section>

        <section id="ecommerce">
          <h2>E-Commerce Examples</h2>
          <CodeBlock
            language="tsx"
            code={`<DirhamSalePrice
  originalAmount={499}
  saleAmount={349}
  badgeType="saveAmount"
  layout="vertical"
/>
<DirhamBadge amount={150} prefix="Free delivery over" />`}
          />
        </section>

        <section id="frameworks">
          <h2>Framework Integration Guides</h2>
          <p style={{ color: 'var(--text-muted)' }}>
            In Next.js App Router, import static presentation components from{' '}
            <code>dirham-kit/react/server</code> inside React Server Components to keep
            client bundles lean, and import interactive components (<code>DirhamInput</code>,{' '}
            <code>AnimatedDirhamPrice</code>, <code>DirhamProvider</code>) from{' '}
            <code>dirham-kit/react</code>.
          </p>
        </section>

        <section id="flutter-migration">
          <h2>Migration Guide from Flutter <code>dirham_symbol</code></h2>
          <table className="table">
            <thead>
              <tr>
                <th>Flutter (<code>dirham_symbol</code>)</th>
                <th>JavaScript / React (<code>dirham-kit</code>)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code>99.99.toDirham()</code></td>
                <td><code>&lt;DirhamPrice amount=&#123;99.99&#125; /&gt;</code></td>
              </tr>
              <tr>
                <td><code>1500.toDirhamString()</code></td>
                <td><code>formatDirham(1500)</code></td>
              </tr>
              <tr>
                <td><code>2500000.toDirhamCompact()</code></td>
                <td><code>formatDirhamCompact(2500000)</code></td>
              </tr>
              <tr>
                <td><code>&quot;AED 1,250&quot;.cleanDirhamAmount()</code></td>
                <td><code>parseDirham(&quot;AED 1,250&quot;)</code></td>
              </tr>
              <tr>
                <td><code>10.50.toFils()</code></td>
                <td><code>toFils(10.5)</code></td>
              </tr>
              <tr>
                <td><code>DirhamTextField</code></td>
                <td><code>&lt;DirhamInput /&gt;</code></td>
              </tr>
              <tr>
                <td><code>DirhamTheme</code></td>
                <td><code>&lt;DirhamProvider /&gt;</code></td>
              </tr>
            </tbody>
          </table>
        </section>

        <section id="api-reference">
          <h2>API Reference</h2>
          <p style={{ color: 'var(--text-muted)' }}>
            Entry points: <code>dirham-kit</code> (core),{' '}
            <code>dirham-kit/react</code> (full React suite),{' '}
            <code>dirham-kit/react/server</code> (RSC-safe static components),{' '}
            <code>dirham-kit/styles.css</code> (optional scoped styles).
          </p>
        </section>

        <section id="changelog">
          <h2>Changelog</h2>
          <div className="card">
            <strong>v0.1.0</strong> — Initial prerelease: core TypeScript currency utilities,
            verified official SVG symbol, Unicode 18.0 (<code>U+20C3</code>) glyph helper, full
            React component suite, <code>DirhamProvider</code>, Next.js RSC support, documentation
            website, and interactive playground.
          </div>
        </section>
      </article>
    </div>
  );
}
