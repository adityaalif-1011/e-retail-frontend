import styles from './Card.module.css';

export default function Card({ children, title, subtitle, action, className, padding = true }) {
  return (
    <div className={`${styles.card} ${className || ''} ${padding ? styles.padded : ''}`}>
      {(title || action) && (
        <div className={styles.header}>
          <div>
            {title && <h3 className={styles.title}>{title}</h3>}
            {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
          </div>
          {action && <div className={styles.action}>{action}</div>}
        </div>
      )}
      {children}
    </div>
  );
}
