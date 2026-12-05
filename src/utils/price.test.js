import { describe, expect, it } from 'vitest';
import { discountedRent, totalPaid } from './price';

describe('discountedRent', () => {
  it('applies the discount', () => {
    expect(discountedRent(1000, 10)).toBe(900);
  });

  it('has no discount by default', () => {
    expect(discountedRent(1000)).toBe(1000);
  });

  it('rejects a negative rent', () => {
    expect(() => discountedRent(-1)).toThrow('Rent must be a positive number');
  });

  it('rejects a discount over 100', () => {
    expect(() => discountedRent(1000, 120)).toThrow('Discount must be between 0 and 100');
  });
});

describe('totalPaid', () => {
  it('adds the payment amounts', () => {
    expect(totalPaid([{ amount: 100 }, { amount: 250 }])).toBe(350);
  });
});
