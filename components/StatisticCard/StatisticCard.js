import styles from './StatisticCard.module.css';

export default function StatisticCard({ title, value, icon, trend, color = 'primary' }) {
  const colorMap = {
    primary: { bg: 'var(--primary-bg)', icon: 'var(--primary)' },
    success: { bg: 'var(--success-bg)', icon: 'var(--success)' },
    warning: { bg: 'var(--warning-bg)', icon: 'var(--warning)' },
    danger: { bg: 'var(--danger-bg)', icon: 'var(--danger)' },
  };

  const theme = colorMap[color] || colorMap.primary;

  return (
    <div className={styles.card}>
      <div className={styles.content}>
        <p className={styles.label}>{title}</p>
        <h3 className={styles.value}>{value}</h3>
        {trend && (
          <span className={`${styles.trend} ${trend > 0 ? styles.up : styles.down}`}>
            {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}%
          </span>
        )}
      </div>
      <div className={styles.iconWrap} style={{ background: theme.bg, color: theme.icon }}>
        {icon}
      </div>
    </div>
  );
}
