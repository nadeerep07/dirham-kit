import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/docs-data';

export const metadata: Metadata = {
  title: 'Changelog — Dirham Kit',
  description: 'Release history and semantic versioning changelog for dirham-kit.',
  alternates: { canonical: `${SITE_URL}/changelog` },
};

export default function ChangelogPage() {
  return (
    <div className="container" style={{ padding: '2.5rem 1.25rem 4rem', maxWidth: 820 }}>
      <h1 style={{ marginTop: 0 }}>Changelog</h1>
      <div className="card" style={{ marginBottom: '1rem' }}>
        <h2 style={{ marginTop: 0 }}>v0.1.2 — 2026-12-11 (Pending Release)</h2>
        <ul>
          <li>Added native HTML attribute passthrough (<code>id</code>, <code>title</code>, <code>data-*</code>, <code>aria-*</code>) across all display components.</li>
          <li>Added <code>padDecimals</code> and <code>formatOnBlur</code> to <code>DirhamInput</code> + SSR-safe isomorphic layout effect.</li>
          <li>Re-exported shared types (including <code>DirhamSymbolPosition</code>) from <code>dirham-kit/react</code> and <code>dirham-kit/react/server</code>.</li>
          <li>Consistent canonical function declarations and explicit <code>Server*</code> aliases in <code>dirham-kit/react/server</code>.</li>
        </ul>
      </div>
      <div className="card" style={{ marginBottom: '1rem' }}>
        <h2 style={{ marginTop: 0 }}>v0.1.1 — 2026-12-11</h2>
        <ul>
          <li>Pointed npm package homepage and README to live GitHub Pages documentation and interactive playground.</li>
          <li>Synchronized AI-readable docs (<code>llms.txt</code>, <code>llms-full.txt</code>) and sitemap.</li>
        </ul>
      </div>
      <div className="card">
        <h2 style={{ marginTop: 0 }}>v0.1.0 — 2026-12-11 (Initial Release)</h2>
        <ul>
          <li>Framework-independent TypeScript core: formatting, parsing, Fils arithmetic, input formatter, discount &amp; savings math, SVG generator, Unicode 18.0 (<code>U+20C3</code>).</li>
          <li>Full React suite: <code>DirhamIcon</code>, <code>DirhamSymbol</code>, <code>DirhamPrice</code>, <code>InlineDirhamText</code>, <code>DirhamPriceRange</code>, <code>DirhamSalePrice</code>, <code>DirhamBadge</code>, <code>DirhamInput</code>, <code>AnimatedDirhamPrice</code>, <code>DirhamProvider</code>, <code>useDirham</code>.</li>
          <li>Dedicated Next.js App Router RSC entry (<code>dirham-kit/react/server</code>) and optional scoped CSS (<code>dirham-kit/styles.css</code>).</li>
          <li>Independent typography &amp; color customization (<code>symbolColor</code>, <code>amountColor</code>, <code>fontFamily</code>, <code>verticalAlign</code>).</li>
        </ul>
      </div>
    </div>
  );
}
