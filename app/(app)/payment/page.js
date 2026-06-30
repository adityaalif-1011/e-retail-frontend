'use client';

import { Suspense, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Check, Banknote, QrCode, CreditCard, Smartphone, Printer } from 'lucide-react';
import Card from '@/components/Card/Card';
import Button from '@/components/Button/Button';
import { formatCurrency } from '@/data';
import styles from './page.module.css';

const methods = [
  { id: 'cash', label: 'Cash', icon: <Banknote size={24} />, desc: 'Pay with cash' },
  { id: 'qris', label: 'QRIS', icon: <QrCode size={24} />, desc: 'Scan QR code' },
  { id: 'transfer', label: 'Bank Transfer', icon: <CreditCard size={24} />, desc: 'Transfer manually' },
  { id: 'ewallet', label: 'E-Wallet', icon: <Smartphone size={24} />, desc: 'GoPay, OVO, DANA' },
];

function PaymentContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const total = parseInt(searchParams.get('total')) || 0;
  const [method, setMethod] = useState(null);
  const [success, setSuccess] = useState(false);

  const handlePay = () => {
    setSuccess(true);
  };

  if (success) {
    return (
      <div className={styles.successPage}>
        <div className={styles.successCard}>
          <div className={styles.successIcon}>
            <Check size={40} />
          </div>
          <h1 className={styles.successTitle}>Payment Successful!</h1>
          <p className={styles.successDesc}>Transaction completed successfully</p>

          <div className={styles.invoice}>
            <div className={styles.invoiceRow}>
              <span>Invoice</span>
              <span className={styles.invoiceId}>INV-{Date.now().toString(36).toUpperCase()}</span>
            </div>
            <div className={styles.invoiceRow}>
              <span>Amount</span>
              <span className={styles.invoiceAmount}>{formatCurrency(total)}</span>
            </div>
            <div className={styles.invoiceRow}>
              <span>Payment</span>
              <span className={styles.invoiceMethod}>{methods.find((m) => m.id === method)?.label}</span>
            </div>
            <div className={styles.invoiceRow}>
              <span>Date</span>
              <span>{new Date().toLocaleString()}</span>
            </div>
          </div>

          <div className={styles.successActions}>
            <Button variant="secondary" icon={<Printer size={16} />}>Print Invoice</Button>
            <Button onClick={() => router.push('/cashier')}>Back to Cashier</Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <Card title="Payment Summary" className={styles.summaryCard}>
        <div className={styles.totalDisplay}>
          <p className={styles.totalLabel}>Total Amount</p>
          <h1 className={styles.totalAmount}>{formatCurrency(total)}</h1>
        </div>

        <div className={styles.details}>
          <div className={styles.detailRow}>
            <span>Subtotal</span>
            <span>{formatCurrency(Math.round(total / 1.11))}</span>
          </div>
          <div className={styles.detailRow}>
            <span>Tax (11%)</span>
            <span>{formatCurrency(total - Math.round(total / 1.11))}</span>
          </div>
        </div>
      </Card>

      <Card title="Payment Method" className={styles.methodsCard}>
        <div className={styles.methods}>
          {methods.map((m) => (
            <button
              key={m.id}
              className={`${styles.method} ${method === m.id ? styles.methodActive : ''}`}
              onClick={() => setMethod(m.id)}
            >
              <div className={styles.methodIcon}>{m.icon}</div>
              <div className={styles.methodInfo}>
                <p className={styles.methodLabel}>{m.label}</p>
                <p className={styles.methodDesc}>{m.desc}</p>
              </div>
              {method === m.id && <Check size={20} className={styles.methodCheck} />}
            </button>
          ))}
        </div>

        <Button
          fullWidth
          size="lg"
          disabled={!method}
          onClick={handlePay}
          style={{ marginTop: 24 }}
        >
          Pay {formatCurrency(total)}
        </Button>
      </Card>
    </div>
  );
}

export default function PaymentPage() {
  return (
    <Suspense fallback={
      <div className={styles.successPage}>
        <div className={styles.successCard}>
          <p style={{ color: 'var(--text-tertiary)' }}>Loading...</p>
        </div>
      </div>
    }>
      <PaymentContent />
    </Suspense>
  );
}
