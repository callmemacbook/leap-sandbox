/** Rent after a discount in percent (0-100), rounded to 2 decimals. */
export function discountedRent(rent, discountPercent = 0) {
  if (typeof rent !== 'number' || Number.isNaN(rent) || rent < 0) {
    throw new Error('Rent must be a positive number');
  }
  if (discountPercent < 0 || discountPercent > 100) {
    throw new Error('Discount must be between 0 and 100');
  }
  return Math.round(rent * (1 - discountPercent / 100) * 100) / 100;
}

/** Sum of the payment amounts. */
export function totalPaid(payments) {
  return payments.reduce((sum, p) => sum + p.amount, 0);
}

/** Late fee: none on time, 5% of the rent for 1-5 days late, 10% after that. */
export function lateFee(rent, daysLate = 0) {
  if (daysLate < 0) {
    throw new Error("Days late can't be negative");
  }
  if (daysLate === 0) {
    return 0;
  }
  const percent = daysLate <= 5 ? 5 : 10;
  return Math.round(rent * percent) / 100;
}
