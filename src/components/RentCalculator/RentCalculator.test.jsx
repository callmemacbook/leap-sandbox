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
});
