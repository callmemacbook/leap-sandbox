import { describe, expect, it } from 'vitest';
import { formatMoney } from './format';

describe('formatMoney', () => {
  it('adds the dollar sign, commas and cents', () => {
    expect(formatMoney(1250)).toBe('$1,250.00');
  });

  it('formats small amounts', () => {
    expect(formatMoney(5)).toBe('$5.00');
  });
});
