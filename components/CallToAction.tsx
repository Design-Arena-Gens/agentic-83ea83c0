import styles from './CallToAction.module.css';

export function CallToAction() {
  return (
    <section id="demo" className={styles.section}>
      <div className="container">
        <div className={styles.box}>
          <div>
            <h2>Ready to turn WhatsApp into a revenue engine?</h2>
            <p>
              Launch your first flow in under an hour with guided onboarding. Try PulseChat HQ free or book a live demo with our
              solutions team.
            </p>
          </div>
          <div className={styles.actions}>
            <a className={styles.primary} href="https://cal.com" target="_blank" rel="noreferrer">
              Book live demo
            </a>
            <a className={styles.secondary} href="mailto:hello@pulsechat.com">
              Talk to an expert
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
