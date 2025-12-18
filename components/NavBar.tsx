import Link from 'next/link';
import styles from './NavBar.module.css';

const navItems: { label: string; href: string }[] = [
  { label: 'Features', href: '#features' },
  { label: 'Automations', href: '#automations' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'FAQ', href: '#faq' }
];

export function NavBar() {
  return (
    <header className={styles.wrapper}>
      <div className="container">
        <div className={styles.inner}>
          <Link href="/" className={styles.brand} aria-label="PulseChat HQ">
            <span className={styles.brandIcon}>💬</span>
            <span className={styles.brandText}>
              PulseChat <span>HQ</span>
            </span>
          </Link>
          <nav className={styles.nav}>
            <ul>
              {navItems.map((item) => (
                <li key={item.label}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
            <a className={styles.cta} href="#demo">
              Book a demo
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
