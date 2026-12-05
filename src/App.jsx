import RentCalculator from './components/RentCalculator/RentCalculator';
import PaymentList from './components/PaymentList/PaymentList';
import styles from './App.module.css';

const SAMPLE_PAYMENTS = [
  { id: 1, month: 'January', amount: 1200 },
  { id: 2, month: 'February', amount: 1200 },
  { id: 3, month: 'March', amount: 1250 },
];

export default function App() {
  return (
    <main className={styles.page}>
      <h1>Leap sandbox</h1>
      <RentCalculator />
      <PaymentList payments={SAMPLE_PAYMENTS} />
    </main>
  );
}
