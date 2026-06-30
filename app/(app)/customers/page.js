'use client';

import { useState } from 'react';
import PageHeader from '@/components/PageHeader/PageHeader';
import Card from '@/components/Card/Card';
import Table from '@/components/Table/Table';
import SearchBar from '@/components/SearchBar/SearchBar';
import Badge from '@/components/Badge/Badge';
import { customers, formatCurrency } from '@/data';
import styles from './page.module.css';

const statusColor = {
  Platinum: 'primary',
  Gold: 'warning',
  Silver: 'default',
  Regular: 'default',
};

export default function CustomersPage() {
  const [search, setSearch] = useState('');

  const filtered = customers.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.email.toLowerCase().includes(search.toLowerCase())
  );

  const columns = [
    { key: 'id', label: 'ID', width: '60px' },
    { key: 'name', label: 'Name' },
    { key: 'email', label: 'Email' },
    { key: 'phone', label: 'Phone' },
    {
      key: 'memberStatus', label: 'Member',
      render: (v) => <Badge variant={statusColor[v]}>{v}</Badge>,
    },
    { key: 'nfcUid', label: 'NFC UID', render: (v) => v || <span style={{ color: 'var(--text-tertiary)' }}>—</span> },
    { key: 'memberPoint', label: 'Points', render: (v) => v.toLocaleString() },
    { key: 'totalSpent', label: 'Total Spent', render: (v) => formatCurrency(v) },
  ];

  return (
    <div>
      <PageHeader
        title="Customers"
        subtitle={`${customers.length} registered customers`}
      />

      <Card>
        <div style={{ marginBottom: 16 }}>
          <SearchBar
            value={search}
            onChange={setSearch}
            placeholder="Search customers..."
          />
        </div>
        <Table columns={columns} data={filtered} />
      </Card>
    </div>
  );
}
