'use client';

import { useState } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
} from 'recharts';
import { FileText, Download } from 'lucide-react';
import PageHeader from '@/components/PageHeader/PageHeader';
import Card from '@/components/Card/Card';
import Table from '@/components/Table/Table';
import Button from '@/components/Button/Button';
import Badge from '@/components/Badge/Badge';
import { reports, salesByCategory, transactions, formatCurrency } from '@/data';
import styles from './page.module.css';

const statusMap = {
  completed: 'success',
  pending: 'warning',
  cancelled: 'danger',
};

const columns = [
  { key: 'id', label: 'ID' },
  { key: 'date', label: 'Date' },
  { key: 'customer', label: 'Customer' },
  { key: 'total', label: 'Amount', render: (v) => formatCurrency(v) },
  { key: 'paymentMethod', label: 'Payment' },
  { key: 'status', label: 'Status', render: (v) => <Badge variant={statusMap[v]}>{v}</Badge> },
];

const COLORS = ['#2563eb', '#16a34a', '#d97706', '#dc2626', '#8b5cf6', '#ec4899', '#14b8a6', '#f97316'];

export default function ReportsPage() {
  const [dateRange, setDateRange] = useState('all');

  return (
    <div>
      <PageHeader
        title="Reports"
        subtitle="Sales analytics and transaction history"
        action={
          <Button variant="secondary" icon={<Download size={16} />}>
            Export PDF
          </Button>
        }
      />

      <div className={styles.statsGrid}>
        <Card>
          <div className={styles.statItem}>
            <p className={styles.statLabel}>Total Revenue</p>
            <h2 className={styles.statValue}>
              {formatCurrency(reports.reduce((s, r) => s + r.revenue, 0))}
            </h2>
          </div>
        </Card>
        <Card>
          <div className={styles.statItem}>
            <p className={styles.statLabel}>Total Transactions</p>
            <h2 className={styles.statValue}>
              {reports.reduce((s, r) => s + r.transactions, 0).toLocaleString()}
            </h2>
          </div>
        </Card>
        <Card>
          <div className={styles.statItem}>
            <p className={styles.statLabel}>Products Sold</p>
            <h2 className={styles.statValue}>
              {reports.reduce((s, r) => s + r.productsSold, 0).toLocaleString()}
            </h2>
          </div>
        </Card>
        <Card>
          <div className={styles.statItem}>
            <p className={styles.statLabel}>Avg. Transaction</p>
            <h2 className={styles.statValue}>
              {formatCurrency(Math.round(
                reports.reduce((s, r) => s + r.revenue, 0) /
                reports.reduce((s, r) => s + r.transactions, 0)
              ))}
            </h2>
          </div>
        </Card>
      </div>

      <div className={styles.chartsGrid}>
        <Card title="Revenue Trend" className={styles.chartCard}>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={reports}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis
                dataKey="date"
                tick={{ fontSize: 11, fill: 'var(--text-tertiary)' }}
                tickFormatter={(v) => new Date(v).getDate().toString()}
              />
              <YAxis
                tick={{ fontSize: 12, fill: 'var(--text-tertiary)' }}
                tickFormatter={(v) => `${(v / 1000000).toFixed(0)}M`}
              />
              <Tooltip
                formatter={(v) => [formatCurrency(v), 'Revenue']}
                contentStyle={{
                  background: 'var(--bg)',
                  border: '1px solid var(--border)',
                  borderRadius: '8px',
                  fontSize: '13px',
                }}
              />
              <Bar dataKey="revenue" fill="var(--primary)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card title="Sales by Category" className={styles.chartCard}>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={salesByCategory}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={3}
                dataKey="value"
              >
                {salesByCategory.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                formatter={(v) => [`${v}%`, 'Share']}
                contentStyle={{
                  background: 'var(--bg)',
                  border: '1px solid var(--border)',
                  borderRadius: '8px',
                  fontSize: '13px',
                }}
              />
              <Legend
                wrapperStyle={{ fontSize: '12px', color: 'var(--text-secondary)' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <Card title="Transaction History" className={styles.transactionCard}>
        <div className={styles.filterBar}>
          <div className={styles.filterTabs}>
            {['all', 'today', 'week', 'month'].map((f) => (
              <button
                key={f}
                className={`${styles.filterTab} ${dateRange === f ? styles.filterActive : ''}`}
                onClick={() => setDateRange(f)}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
        </div>
        <Table columns={columns} data={transactions} />
      </Card>
    </div>
  );
}
