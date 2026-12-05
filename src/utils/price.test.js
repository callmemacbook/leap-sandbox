import { describe, expect, it } from 'vitest';
import { discountedRent, lateFee, totalPaid } from './price';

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

describe('lateFee', () => {
  it('has no fee when paid on time', () => {
    expect(lateFee(1000, 0)).toBe(0);
  });

  it('charges 5% for 1 day late', () => {
    expect(lateFee(1000, 1)).toBe(50);
  });

  it('charges 5% for 5 days late', () => {
    expect(lateFee(1000, 5)).toBe(50);
  });

  it('charges 10% for more than 5 days late', () => {
    expect(lateFee(1000, 6)).toBe(100);
  });

  it('rounds to 2 decimals', () => {
    expect(lateFee(999.99, 3)).toBe(50);
  });

  it('rejects negative days', () => {
    expect(() => lateFee(1000, -1)).toThrow("Days late can't be negative");
  });
});
