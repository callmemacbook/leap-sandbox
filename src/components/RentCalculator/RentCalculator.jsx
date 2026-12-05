import { useState } from 'react';
import { discountedRent } from '../../utils/price';
import { formatMoney } from '../../utils/format';
import styles from './RentCalculator.module.css';

export default function RentCalculator() {
  const [rent, setRent] = useState('');
  const [discount, setDiscount] = useState('0');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    try {
      setResult(discountedRent(Number(rent), Number(discount)));
      setError('');
    } catch (err) {
      setResult(null);
      setError(err.message);
    }
  };

  return (
    <section className={styles.card}>
      <h2>Rent calculator</h2>
      <form onSubmit={handleSubmit} className={styles.form}>
        <label>
          Monthly rent
          <input type="number" value={rent} onChange={(e) => setRent(e.target.value)} />
        </label>
        <label>
          Discount (%)
          <input type="number" value={discount} onChange={(e) => setDiscount(e.target.value)} />
        </label>
        <button type="submit">Calculate</button>
      </form>
      {result !== null && <p className={styles.result}>Rent to pay: {formatMoney(result)}</p>}
      {error && (
        <p role="alert" className={styles.error}>
          {error}
        </p>
      )}
    </section>
  );
}
