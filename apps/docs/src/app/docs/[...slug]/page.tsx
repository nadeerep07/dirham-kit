import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CodeBlock } from '@/components/CodeBlock';
import { DOC_PAGES, getDocBySlug, SITE_URL } from '@/lib/docs-data';

export function generateStaticParams() {
  return DOC_PAGES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = getDocBySlug(slug);
  if (!page) return {};
  const url = `${SITE_URL}/docs/${page.slug.join('/')}`;
  return {
    title: `${page.title} — Dirham Kit Docs`,
    description: page.description,
    alternates: { canonical: url },
    openGraph: {
      title: `${page.title} — Dirham Kit`,
      description: page.description,
      url,
      type: 'article',
    },
  };
}

export default async function DocDetailPage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const page = getDocBySlug(slug);
  if (!page) notFound();

  const url = `${SITE_URL}/docs/${page.slug.join('/')}`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TechArticle',
        headline: `${page.title} — Dirham Kit`,
        description: page.description,
        url,
        version: page.version,
        author: {
          '@type': 'Person',
          name: 'Nadeer E P',
          url: 'https://www.nadeerep.in/',
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Docs', item: `${SITE_URL}/docs` },
          { '@type': 'ListItem', position: 3, name: page.title, item: url },
        ],
      },
    ],
  };

  const categories = Array.from(new Set(DOC_PAGES.map((p) => p.category)));

  return (
    <div className="container docs-layout">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <aside className="docs-sidebar" aria-label="Documentation navigation">
        {categories.map((cat) => (
          <div key={cat} style={{ marginBottom: '0.75rem' }}>
            <div
              style={{
                fontSize: '0.74rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                color: 'var(--text-muted)',
                padding: '0.25rem 0.7rem',
              }}
            >
              {cat}
            </div>
            {DOC_PAGES.filter((p) => p.category === cat).map((p) => {
              const href = `/docs/${p.slug.join('/')}`;
              const active = p.slug.join('/') === page.slug.join('/');
              return (
                <Link
                  key={href}
                  href={href}
                  style={{
                    display: 'block',
                    fontWeight: active ? 700 : 400,
                    color: active ? 'var(--accent)' : undefined,
                    background: active ? 'var(--accent-soft)' : undefined,
                  }}
                >
                  {p.title}
                </Link>
              );
            })}
          </div>
        ))}
      </aside>

      <article style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
        <nav aria-label="Breadcrumb" style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
          <Link href="/">Home</Link> / <Link href="/docs">Docs</Link> /{' '}
          <span>{page.category}</span> / <strong style={{ color: 'var(--text)' }}>{page.title}</strong>
        </nav>

        <header>
          <div style={{ fontSize: '0.78rem', color: 'var(--accent)', fontWeight: 700, marginBottom: 6 }}>
            {page.category} · dirham-kit v{page.version}
          </div>
          <h1 style={{ margin: '0 0 0.75rem', fontSize: '2.1rem', letterSpacing: '-0.025em' }}>
            {page.title}
          </h1>
          <p style={{ margin: 0, fontSize: '1.05rem', color: 'var(--text-muted)' }}>{page.summary}</p>
        </header>

        <section>
          <h2>When to Use</h2>
          <ul>
            {page.useCases.map((u) => (
              <li key={u}>{u}</li>
            ))}
          </ul>
        </section>

        <section>
          <h2>Import</h2>
          <CodeBlock code={page.importCode} language="ts" />
        </section>

        <section>
          <h2>Minimal Working Example</h2>
          <CodeBlock code={page.minimalExample} language="tsx" />
        </section>

        {page.advancedExample ? (
          <section>
            <h2>Advanced Customization Example</h2>
            <CodeBlock code={page.advancedExample} language="tsx" />
          </section>
        ) : null}

        {page.props && page.props.length > 0 ? (
          <section>
            <h2>Properties &amp; Options</h2>
            <table className="table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Type</th>
                  <th>Default</th>
                  <th>Description</th>
                </tr>
              </thead>
              <tbody>
                {page.props.map((row) => (
                  <tr key={row.name}>
                    <td><code>{row.name}</code></td>
                    <td><code>{row.type}</code></td>
                    <td><code>{row.defaultValue}</code></td>
                    <td>{row.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        ) : null}

        {page.accessibility ? (
          <section className="card">
            <h2 style={{ marginTop: 0, fontSize: '1.05rem' }}>Accessibility</h2>
            <p style={{ marginBottom: 0, color: 'var(--text-muted)' }}>{page.accessibility}</p>
          </section>
        ) : null}

        <section className="card">
          <h2 style={{ marginTop: 0, fontSize: '1.05rem' }}>Compatibility &amp; Limitations</h2>
          <p style={{ margin: '0 0 0.5rem' }}>
            <strong>Supported:</strong> {page.compatibility}
          </p>
          {page.limitations ? (
            <p style={{ margin: 0, color: 'var(--text-muted)' }}>
              <strong>Limitations:</strong> {page.limitations}
            </p>
          ) : null}
        </section>

        {page.relatedSlugs && page.relatedSlugs.length > 0 ? (
          <section>
            <h2>Related Documentation</h2>
            <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
              {page.relatedSlugs.map((rel) => {
                const target = getDocBySlug(rel.split('/'));
                if (!target) return null;
                return (
                  <Link key={rel} href={`/docs/${rel}`} className="btn">
                    {target.title}
                  </Link>
                );
              })}
            </div>
          </section>
        ) : null}
      </article>
    </div>
  );
}
