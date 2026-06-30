'use client';

import styles from './Button.module.css';

export default function Button({ children, variant = 'primary', size = 'md', icon, fullWidth, className, ...props }) {
  const cls = [
    styles.button,
    styles[variant],
    styles[size],
    fullWidth ? styles.fullWidth : '',
    className || '',
  ].filter(Boolean).join(' ');

  return (
    <button className={cls} {...props}>
      {icon && <span className={styles.icon}>{icon}</span>}
      {children}
    </button>
  );
}
