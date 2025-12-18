import styles from './Footer.module.css';

const footerLinks = [
  {
    title: 'Product',
    items: ['Overview', 'Integrations', 'Automation studio', 'Shared inbox', 'Security']
  },
  {
    title: 'Solutions',
    items: ['E-commerce', 'Support desks', 'Sales teams', 'Agencies', 'Fintech']
  },
  {
    title: 'Company',
    items: ['About', 'Careers', 'Partners', 'Press kit']
  }
];

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.brand}>
            <div className={styles.logo}>💬</div>
            <h3>
              PulseChat <span>HQ</span>
            </h3>
            <p>Operate WhatsApp like a SaaS product — automated, revenue-driven, and enterprise-ready.</p>
            <div className={styles.badge}>SOC2 Type II</div>
          </div>
          {footerLinks.map((column) => (
            <div key={column.title} className={styles.column}>
              <h4 className={styles.columnTitle}>{column.title}</h4>
              <ul className={styles.linkList}>
                {column.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
          <div className={styles.newsletter}>
            <h4 className={styles.columnTitle}>Get product updates</h4>
            <p className={styles.newsletterText}>
              Join 7,000+ operators learning how to build automated messaging funnels.
            </p>
            <form className={styles.form}>
              <input className={styles.input} type="email" placeholder="Work email" required />
              <button className={styles.button} type="submit">
                Subscribe
              </button>
            </form>
          </div>
        </div>
        <div className={styles.bottom}>
          <span className={styles.copy}>© {new Date().getFullYear()} PulseChat HQ. All rights reserved.</span>
          <div className={styles.bottomLinks}>
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">Status</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
