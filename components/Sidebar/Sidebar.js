'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard, FolderTree, Package, Users, ShoppingCart,
  Truck, ClipboardList, BarChart3, UserCircle, Store
} from 'lucide-react';
import styles from './Sidebar.module.css';

const iconMap = {
  LayoutDashboard, FolderTree, Package, Users,
  ShoppingCart, Truck, ClipboardList, BarChart3, UserCircle
};

const navItems = [
  { label: 'Dashboard', path: '/dashboard', icon: 'LayoutDashboard' },
  { label: 'Categories', path: '/categories', icon: 'FolderTree' },
  { label: 'Products', path: '/products', icon: 'Package' },
  { label: 'Customers', path: '/customers', icon: 'Users' },
  { label: 'Cashier', path: '/cashier', icon: 'ShoppingCart' },
  { label: 'Delivery', path: '/delivery', icon: 'Truck' },
  { label: 'Queue', path: '/queue', icon: 'ClipboardList' },
  { label: 'Reports', path: '/reports', icon: 'BarChart3' },
  { label: 'Profile', path: '/profile', icon: 'UserCircle' },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className={styles.sidebar}>
      <Link href="/dashboard" className={styles.logo}>
        <Store size={24} />
        <span className={styles.logoText}>E-Retail</span>
      </Link>

      <nav className={styles.nav}>
        {navItems.map((item) => {
          const Icon = iconMap[item.icon];
          const isActive = pathname === item.path || pathname.startsWith(item.path + '/');

          return (
            <Link
              key={item.path}
              href={item.path}
              className={`${styles.navItem} ${isActive ? styles.active : ''}`}
            >
              <Icon size={20} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className={styles.footer}>
        <div className={styles.storeInfo}>
          <div className={styles.storeDot} />
          <div>
            <p className={styles.storeName}>E-Retail Store</p>
            <p className={styles.storeVersion}>v1.0.0</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
