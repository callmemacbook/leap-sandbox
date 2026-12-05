import { formatMoney } from '../../utils/format';
import { totalPaid } from '../../utils/price';
import styles from './PaymentList.module.css';

export default function PaymentList({ payments }) {
  return (
    <section className={styles.card}>
      <h2>Payments</h2>
      <ul className={styles.list}>
        {payments.map((p) => (
          <li key={p.id} className={styles.row}>
            <span>{p.month}</span>
            <span>{formatMoney(p.amount)}</span>
          </li>
        ))}
      </ul>
      <p className={styles.total}>Total: {formatMoney(totalPaid(payments))}</p>
    </section>
  );
}
