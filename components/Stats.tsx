import styles from './Stats.module.css';

const stats = [
  { value: '4.8M', label: 'Monthly conversations automated' },
  { value: '68%', label: 'Drop in first-response time' },
  { value: '32%', label: 'Revenue attributed to WhatsApp flows' },
  { value: '45+', label: 'Integrations & data connectors' }
];

export function Stats() {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.grid}>
          {stats.map((stat) => (
            <div key={stat.label} className={styles.card}>
              <span>{stat.value}</span>
              <p>{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
