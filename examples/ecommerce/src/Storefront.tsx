import * as React from 'react';
import { filsToDirham, toFils } from 'dirham-kit';
import {
  AnimatedDirhamPrice,
  DirhamBadge,
  DirhamPriceRange,
  DirhamProvider,
  DirhamSalePrice,
} from 'dirham-kit/react';

const SAMPLE_PRODUCTS = [
  { id: '1', name: 'Desert Oud Gift Set', original: 420, sale: 299 },
  { id: '2', name: 'Artisan Arabic Coffee Pot', original: 260, sale: 195 },
  { id: '3', name: 'Linen Summer Kandora', original: 350, sale: 280 },
];

export function EcommerceStorefrontExample() {
  const [cartFils, setCartFils] = React.useState<number>(toFils(299));

  return (
    <DirhamProvider locale="en-AE" symbolType="icon">
      <div style={{ maxWidth: 800, margin: '2rem auto', fontFamily: 'system-ui, sans-serif' }}>
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1>Oasis Market (Sample Storefront)</h1>
          <div>
            <span>Cart Total: </span>
            <AnimatedDirhamPrice amount={filsToDirham(cartFils)} fontSize={22} fontWeight={700} />
          </div>
        </header>

        <div style={{ margin: '1rem 0', display: 'flex', gap: 12, alignItems: 'center' }}>
          <DirhamBadge amount={250} prefix="Free UAE shipping over" />
          <span>
            Category range: <DirhamPriceRange minAmount={195} maxAmount={420} repeatSymbol={false} />
          </span>
        </div>

        <div style={{ display: 'grid', gap: 16 }}>
          {SAMPLE_PRODUCTS.map((p) => (
            <div key={p.id} style={{ border: '1px solid #e5e7eb', borderRadius: 12, padding: 16 }}>
              <h2 style={{ margin: '0 0 8px' }}>{p.name}</h2>
              <DirhamSalePrice originalAmount={p.original} saleAmount={p.sale} badgeType="percentage" />
              <div style={{ marginTop: 12 }}>
                <button
                  type="button"
                  onClick={() => setCartFils((prev) => prev + toFils(p.sale))}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DirhamProvider>
  );
}
