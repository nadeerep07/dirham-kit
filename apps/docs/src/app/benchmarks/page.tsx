import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/docs-data';

export const metadata: Metadata = {
  title: 'Benchmarks & Bundle Sizes — Dirham Kit',
  description: 'Verified entry-point bundle sizes (raw, gzip, brotli) and formatting throughput benchmarks for dirham-kit v0.1.0.',
  alternates: { canonical: `${SITE_URL}/benchmarks` },
};

export default function BenchmarksPage() {
  return (
    <div className="container" style={{ padding: '2.5rem 1.25rem 4rem', maxWidth: 920 }}>
      <h1 style={{ marginTop: 0 }}>Benchmarks &amp; Bundle Sizes</h1>
      <p style={{ color: 'var(--text-muted)' }}>
        Measured on <strong>2026-12-11</strong> using Node.js <code>v26.9.0</code> directly against
        built distribution artifacts of <code>dirham-kit@0.1.0</code>.
      </p>

      <h2>Entry-Point Bundle Sizes</h2>
      <table className="table">
        <thead>
          <tr>
            <th>Entry Point</th>
            <th>Unminified Raw</th>
            <th>Gzip (L9)</th>
            <th>Brotli</th>
            <th>Runtime Deps</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>dirham-kit</code> (core ESM)</td>
            <td>21.46 kB</td>
            <td><strong>6.55 kB</strong></td>
            <td><strong>5.67 kB</strong></td>
            <td>0</td>
          </tr>
          <tr>
            <td><code>dirham-kit/react/server</code></td>
            <td>31.59 kB</td>
            <td><strong>8.04 kB</strong></td>
            <td><strong>6.93 kB</strong></td>
            <td>0 (React peerDep)</td>
          </tr>
          <tr>
            <td><code>dirham-kit/react</code></td>
            <td>50.97 kB</td>
            <td><strong>12.40 kB</strong></td>
            <td><strong>10.80 kB</strong></td>
            <td>0 (React peerDep)</td>
          </tr>
          <tr>
            <td><code>dirham-kit/styles.css</code></td>
            <td>3.14 kB</td>
            <td><strong>0.94 kB</strong></td>
            <td><strong>0.75 kB</strong></td>
            <td>0</td>
          </tr>
        </tbody>
      </table>

      <h2 style={{ marginTop: '2.25rem' }}>Core Runtime Throughput (50,000 iterations)</h2>
      <table className="table">
        <thead>
          <tr>
            <th>Operation</th>
            <th>50,000 ops</th>
            <th>Throughput</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>formatDirham(1250.5)</code></td>
            <td>39.4 ms</td>
            <td>~1,267,688 ops/sec</td>
          </tr>
          <tr>
            <td><code>formatDirham(1250.5, arabic + eastern)</code></td>
            <td>38.5 ms</td>
            <td>~1,297,651 ops/sec</td>
          </tr>
          <tr>
            <td><code>formatDirhamCompact(2500000)</code></td>
            <td>27.2 ms</td>
            <td>~1,835,960 ops/sec</td>
          </tr>
          <tr>
            <td><code>parseDirham(&quot;AED 1,250.50&quot;)</code></td>
            <td>24.2 ms</td>
            <td>~2,069,401 ops/sec</td>
          </tr>
          <tr>
            <td><code>toFils(19.99)</code></td>
            <td>2.8 ms</td>
            <td>~17,923,826 ops/sec</td>
          </tr>
          <tr>
            <td><code>formatDirhamInput(&quot;1234567.89&quot;)</code></td>
            <td>51.2 ms</td>
            <td>~977,375 ops/sec</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
