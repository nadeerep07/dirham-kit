'use client';

import * as React from 'react';
import { AnimatedDirhamPrice, DirhamInput } from 'dirham-kit/react';

export function CheckoutClient({ initialTotal }: { initialTotal: number }) {
  const [tip, setTip] = React.useState<number>(0);

  return (
    <section style={{ marginTop: 24 }}>
      <h2>Client Interactive Checkout</h2>
      <label style={{ display: 'block', marginBottom: 8 }}>Add courier tip (AED):</label>
      <DirhamInput
        placeholder="0.00"
        showClearButton
        maxAmount={500}
        onValueChange={(v) => setTip(v ?? 0)}
      />
      <div style={{ marginTop: 16 }}>
        <strong>Final Total: </strong>
        <AnimatedDirhamPrice amount={initialTotal + tip} fontSize={22} fontWeight={700} />
      </div>
    </section>
  );
}
