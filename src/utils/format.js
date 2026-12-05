/** Format a number as US dollars: 1250 -> "$1,250.00". */
export function formatMoney(amount) {
  return '$' + amount.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}
