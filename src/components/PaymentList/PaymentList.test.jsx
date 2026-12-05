import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import PaymentList from './PaymentList';

const payments = [
  { id: 1, month: 'January', amount: 1200 },
  { id: 2, month: 'February', amount: 1250 },
];

describe('PaymentList', () => {
  it('shows each payment', () => {
    render(<PaymentList payments={payments} />);
    expect(screen.getByText('January')).toBeInTheDocument();
    expect(screen.getByText('$1,250.00')).toBeInTheDocument();
  });

  it('shows the total', () => {
    render(<PaymentList payments={payments} />);
    expect(screen.getByText('Total: $2,450.00')).toBeInTheDocument();
  });
});
