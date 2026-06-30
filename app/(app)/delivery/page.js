'use client';

import { useState } from 'react';
import { MapPin, Phone, User, Send } from 'lucide-react';
import PageHeader from '@/components/PageHeader/PageHeader';
import Card from '@/components/Card/Card';
import Input from '@/components/Input/Input';
import Button from '@/components/Button/Button';
import styles from './page.module.css';

export default function DeliveryPage() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    address: '',
    notes: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Delivery order submitted! (Demo)');
  };

  return (
    <div>
      <PageHeader title="Delivery" subtitle="Manage delivery orders" />

      <div className={styles.grid}>
        <Card title="Delivery Details">
          <form onSubmit={handleSubmit} className={styles.form}>
            <Input
              label="Receiver Name"
              icon={<User size={16} />}
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Full name"
            />
            <Input
              label="Phone Number"
              icon={<Phone size={16} />}
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="08xxxxxxxxxx"
            />
            <Input
              label="Delivery Address"
              icon={<MapPin size={16} />}
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              placeholder="Street, city, postal code"
            />
            <div className={styles.field}>
              <label className={styles.fieldLabel}>Delivery Notes</label>
              <textarea
                className={styles.textarea}
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                placeholder="Gate code, landmark, etc."
                rows={3}
              />
            </div>
            <Button type="submit" fullWidth icon={<Send size={16} />}>
              Submit Delivery
            </Button>
          </form>
        </Card>

        <Card title="Map Location">
          <div className={styles.mapPlaceholder}>
            <MapPin size={32} className={styles.mapIcon} />
            <div className={styles.mapOverlay}>
              <h3 className={styles.mapTitle}>Geolocation</h3>
              <p className={styles.mapDesc}>
                Interactive map will be displayed here.
                <br />
                Use GPS to auto-detect location.
              </p>
              <div className={styles.coords}>
                <span>-6.2088° S, 106.8456° E</span>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
