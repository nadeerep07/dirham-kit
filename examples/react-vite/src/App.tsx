import * as React from 'react';
import {
  DirhamBadge,
  DirhamIcon,
  DirhamInput,
  DirhamPrice,
  DirhamProvider,
  InlineDirhamText,
} from 'dirham-kit/react';
import 'dirham-kit/styles.css';

export function ReactExampleApp() {
  const [amount, setAmount] = React.useState<number | null>(250);
  const [fils, setFils] = React.useState<number | null>(25000);

  return (
    <DirhamProvider locale="en-AE" symbolType="icon" showDecimals>
      <main style={{ maxWidth: 640, margin: '2rem auto', fontFamily: 'system-ui, sans-serif' }}>
        <h1 style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <DirhamIcon size={28} color="#007A3D" /> React Currency Example
        </h1>

        <p>
          <InlineDirhamText prefix="Current invoice total:" amount={amount ?? 0} suffix="(incl. 5% VAT)" />
        </p>

        <div style={{ margin: '1rem 0' }}>
          <DirhamInput
            defaultValue={250}
            showClearButton
            aria-label="Enter UAE Dirham amount"
            onValueChange={setAmount}
            onFilsChange={setFils}
          />
          <p style={{ fontSize: 13, opacity: 0.7 }}>
            Numeric: {amount ?? 'empty'} · Minor units (Fils): {fils ?? 'empty'}
          </p>
        </div>

        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <DirhamPrice amount={amount ?? 0} fontSize={24} fontWeight={700} />
          <DirhamBadge amount={100} prefix="Cashback up to" />
        </div>
      </main>
    </DirhamProvider>
  );
}
