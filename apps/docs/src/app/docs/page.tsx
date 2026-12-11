import type { Metadata } from 'next';
import Link from 'next/link';
import { DOC_PAGES, SITE_URL } from '@/lib/docs-data';

export const metadata: Metadata = {
  title: 'Documentation — Dirham Kit',
  description:
    'Complete developer documentation for dirham-kit: core formatting, parsing, Fils math, React components, Next.js App Router, Arabic RTL, and Flutter migration.',
  alternates: { canonical: `${SITE_URL}/docs` },
};

export default function DocsIndexPage() {
  const categories = Array.from(new Set(DOC_PAGES.map((p) => p.category)));

  return (
    <div className="container" style={{ padding: '2.5rem 1.25rem 4rem' }}>
      <h1 style={{ marginTop: 0 }}>Dirham Kit Documentation</h1>
      <p style={{ color: 'var(--text-muted)', maxWidth: 700, marginBottom: '2rem' }}>
        Explore guides, component references, and integration recipes for <code>dirham-kit</code>.
        Machine-readable summaries are also available at{' '}
        <a href="/llms.txt" style={{ textDecoration: 'underline' }}>
          /llms.txt
        </a>{' '}
        and{' '}
        <a href="/llms-full.txt" style={{ textDecoration: 'underline' }}>
          /llms-full.txt
        </a>
        .
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        {categories.map((cat) => (
          <section key={cat}>
            <h2 style={{ margin: '0 0 0.85rem', fontSize: '1.25rem' }}>{cat}</h2>
            <div className="grid-3">
              {DOC_PAGES.filter((p) => p.category === cat).map((p) => (
                <Link key={p.slug.join('/')} href={`/docs/${p.slug.join('/')}`} className="card">
                  <div style={{ fontWeight: 700, marginBottom: 6 }}>{p.title}</div>
                  <div style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                    {p.description}
                  </div>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
