import { DirhamPrice, DirhamSalePrice } from 'dirham-kit/react/server';
import { CheckoutClient } from './CheckoutClient';

// React Server Component: zero 'use client' required for static Dirham presentation
export default function NextExamplePage() {
  return (
    <main style={{ maxWidth: 720, margin: '2rem auto', fontFamily: 'system-ui, sans-serif' }}>
      <h1>Next.js App Router — Server + Client Example</h1>
      <section>
        <h2>Server-Rendered Summary</h2>
        <DirhamPrice amount={1899.5} fontSize={28} fontWeight={700} />
        <div style={{ marginTop: 12 }}>
          <DirhamSalePrice originalAmount={2400} saleAmount={1899.5} />
        </div>
      </section>
      <CheckoutClient initialTotal={1899.5} />
    </main>
  );
}
