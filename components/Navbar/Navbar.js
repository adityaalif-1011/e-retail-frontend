'use client';

import { Bell, Search, ChevronDown } from 'lucide-react';
import styles from './Navbar.module.css';

export default function Navbar() {
  return (
    <header className={styles.navbar}>
      <div className={styles.left}>
        <div className={styles.searchWrap}>
          <Search size={16} className={styles.searchIcon} />
          <input
            type="text"
            className={styles.searchInput}
            placeholder="Search anything..."
          />
        </div>
      </div>
      <div className={styles.right}>
        <button className={styles.notifBtn}>
          <Bell size={20} />
          <span className={styles.notifDot} />
        </button>
        <div className={styles.userMenu}>
          <div className={styles.avatar}>
            <span>A</span>
          </div>
          <div className={styles.userInfo}>
            <p className={styles.userName}>Aditya Alif</p>
            <p className={styles.userRole}>Admin</p>
          </div>
          <ChevronDown size={16} className={styles.chevron} />
        </div>
      </div>
    </header>
  );
}
