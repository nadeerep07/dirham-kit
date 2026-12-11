import * as React from 'react';
import { filsToDirham, toFils } from 'dirham-kit';
import {
  AnimatedDirhamPrice,
  DirhamInput,
  DirhamPrice,
  DirhamProvider,
} from 'dirham-kit/react';

const SAMPLE_INVOICES = [
  { id: 'INV-2026-101', client: 'Al Noor Logistics LLC', amount: 18500.0, status: 'Paid' },
  { id: 'INV-2026-102', client: 'Crescent Tech Solutions', amount: 7250.5, status: 'Pending' },
  { id: 'INV-2026-103', client: 'Marina Retail Group', amount: 42900.0, status: 'Paid' },
];

export function BusinessDashboardExample() {
  const [balanceFils, setBalanceFils] = React.useState<number>(toFils(128450.75));
  const [payoutFils, setPayoutFils] = React.useState<number | null>(null);

  const handleSendPayout = (e: React.FormEvent) => {
    e.preventDefault();
    if (payoutFils && payoutFils > 0 && payoutFils <= balanceFils) {
      setBalanceFils((prev) => prev - payoutFils);
    }
  };

  return (
    <DirhamProvider locale="en-AE" symbolType="icon" showDecimals>
      <div style={{ maxWidth: 880, margin: '2rem auto', fontFamily: 'system-ui, sans-serif' }}>
        <h1>Al Manara Treasury Dashboard (Sample Data)</h1>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
          <div style={{ border: '1px solid #e5e7eb', borderRadius: 12, padding: 16 }}>
            <div style={{ fontSize: 12, opacity: 0.7 }}>Available Balance</div>
            <AnimatedDirhamPrice amount={filsToDirham(balanceFils)} fontSize={26} fontWeight={700} />
          </div>
          <div style={{ border: '1px solid #e5e7eb', borderRadius: 12, padding: 16 }}>
            <div style={{ fontSize: 12, opacity: 0.7 }}>YTD Revenue</div>
            <DirhamPrice amount={2450000} compact fontSize={26} fontWeight={700} />
          </div>
          <div style={{ border: '1px solid #e5e7eb', borderRadius: 12, padding: 16 }}>
            <div style={{ fontSize: 12, opacity: 0.7 }}>Pending Receivables</div>
            <DirhamPrice amount={7250.5} fontSize={26} fontWeight={700} />
          </div>
        </div>

        <h2 style={{ marginTop: 28 }}>Recent Invoices</h2>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <th align="left">Invoice</th>
              <th align="left">Client</th>
              <th align="right">Amount</th>
              <th align="right">Status</th>
            </tr>
          </thead>
          <tbody>
            {SAMPLE_INVOICES.map((inv) => (
              <tr key={inv.id}>
                <td>{inv.id}</td>
                <td>{inv.client}</td>
                <td align="right">
                  <DirhamPrice amount={inv.amount} />
                </td>
                <td align="right">{inv.status}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <form onSubmit={handleSendPayout} style={{ marginTop: 28, display: 'flex', gap: 12 }}>
          <DirhamInput
            aria-label="Payout amount"
            placeholder="Enter payout"
            maxAmount={filsToDirham(balanceFils)}
            showClearButton
            onFilsChange={setPayoutFils}
          />
          <button type="submit">Send Payout</button>
        </form>
      </div>
    </DirhamProvider>
  );
}
