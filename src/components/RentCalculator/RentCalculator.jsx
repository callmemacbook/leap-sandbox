import { useState } from 'react';
import { discountedRent, lateFee } from '../../utils/price';
import { formatMoney } from '../../utils/format';
import styles from './RentCalculator.module.css';

export default function RentCalculator() {
  const [rent, setRent] = useState('');
  const [discount, setDiscount] = useState('0');
  const [daysLate, setDaysLate] = useState('0');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    try {
      const rentToPay = discountedRent(Number(rent), Number(discount));
      setResult({ rentToPay, fee: lateFee(rentToPay, Number(daysLate)) });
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
        <label>
          Days late
          <input type="number" value={daysLate} onChange={(e) => setDaysLate(e.target.value)} />
        </label>
        <button type="submit">Calculate</button>
      </form>
      {result !== null && (
        <>
          <p className={styles.result}>Rent to pay: {formatMoney(result.rentToPay)}</p>
          <p className={styles.result}>Late fee: {formatMoney(result.fee)}</p>
        </>
      )}
      {error && (
        <p role="alert" className={styles.error}>
          {error}
        </p>
      )}
    </section>
  );
}
