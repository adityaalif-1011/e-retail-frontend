'use client';

import { Package, Users, CreditCard, DollarSign } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import StatisticCard from '@/components/StatisticCard/StatisticCard';
import Card from '@/components/Card/Card';
import Table from '@/components/Table/Table';
import Badge from '@/components/Badge/Badge';
import PageHeader from '@/components/PageHeader/PageHeader';
import { reports, products, customers, transactions, formatCurrency } from '@/data';
import styles from './page.module.css';

const todaySales = reports[reports.length - 1];
const revenueData = reports.slice(-7);

const statusMap = {
  completed: 'success',
  pending: 'warning',
  cancelled: 'danger',
};

const columns = [
  { key: 'id', label: 'ID' },
  { key: 'customer', label: 'Customer' },
  { key: 'items', label: 'Items' },
  { key: 'total', label: 'Total', render: (v) => formatCurrency(v) },
  { key: 'paymentMethod', label: 'Payment' },
  { key: 'status', label: 'Status', render: (v) => <Badge variant={statusMap[v]}>{v}</Badge> },
];

export default function DashboardPage() {
  return (
    <div>
      <PageHeader
        title="Dashboard"
        subtitle="Overview of your retail performance"
      />

      <div className={styles.stats}>
        <StatisticCard
          title="Total Products"
          value={products.length}
          icon={<Package size={20} />}
          trend={12}
          color="primary"
        />
        <StatisticCard
          title="Total Customers"
          value={customers.length}
          icon={<Users size={20} />}
          trend={8}
          color="success"
        />
        <StatisticCard
          title="Total Transactions"
          value={transactions.length}
          icon={<CreditCard size={20} />}
          trend={-3}
          color="warning"
        />
        <StatisticCard
          title="Revenue Today"
          value={formatCurrency(todaySales.revenue)}
          icon={<DollarSign size={20} />}
          trend={5}
          color="primary"
        />
      </div>

      <div className={styles.grid}>
        <Card title="Sales Overview" subtitle="Last 7 days">
          <div className={styles.chart}>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis
                  dataKey="date"
                  tick={{ fontSize: 12, fill: 'var(--text-tertiary)' }}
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
          </div>
        </Card>

        <Card title="Recent Transactions">
          <Table columns={columns} data={transactions.slice(0, 5)} />
        </Card>
      </div>
    </div>
  );
}
