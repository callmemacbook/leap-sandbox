import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import RentCalculator from './RentCalculator';

describe('RentCalculator', () => {
  it('shows the rent after the discount', async () => {
    const user = userEvent.setup();
    render(<RentCalculator />);

    await user.type(screen.getByLabelText('Monthly rent'), '1000');
    await user.clear(screen.getByLabelText('Discount (%)'));
    await user.type(screen.getByLabelText('Discount (%)'), '10');
    await user.click(screen.getByRole('button', { name: 'Calculate' }));

    expect(screen.getByText('Rent to pay: $900.00')).toBeInTheDocument();
  });

  it('shows an error for a negative rent', async () => {
    const user = userEvent.setup();
    render(<RentCalculator />);

    await user.type(screen.getByLabelText('Monthly rent'), '-5');
    await user.click(screen.getByRole('button', { name: 'Calculate' }));

    expect(screen.getByRole('alert')).toHaveTextContent('Rent must be a positive number');
  });

  it('shows no late fee by default', async () => {
    const user = userEvent.setup();
    render(<RentCalculator />);

    expect(screen.getByLabelText('Days late')).toHaveValue(0);
    await user.type(screen.getByLabelText('Monthly rent'), '1000');
    await user.click(screen.getByRole('button', { name: 'Calculate' }));

    expect(screen.getByText('Late fee: $0.00')).toBeInTheDocument();
  });

  it('shows the late fee under the result', async () => {
    const user = userEvent.setup();
    render(<RentCalculator />);

    await user.type(screen.getByLabelText('Monthly rent'), '1000');
    await user.clear(screen.getByLabelText('Days late'));
    await user.type(screen.getByLabelText('Days late'), '7');
    await user.click(screen.getByRole('button', { name: 'Calculate' }));

    expect(screen.getByText('Rent to pay: $1,000.00')).toBeInTheDocument();
    expect(screen.getByText('Late fee: $100.00')).toBeInTheDocument();
  });

  it('shows an error for negative days late', async () => {
    const user = userEvent.setup();
    render(<RentCalculator />);

    await user.type(screen.getByLabelText('Monthly rent'), '1000');
    await user.clear(screen.getByLabelText('Days late'));
    await user.type(screen.getByLabelText('Days late'), '-2');
    await user.click(screen.getByRole('button', { name: 'Calculate' }));

    expect(screen.getByRole('alert')).toHaveTextContent("Days late can't be negative");
    expect(screen.queryByText(/Late fee/)).not.toBeInTheDocument();
  });
});
