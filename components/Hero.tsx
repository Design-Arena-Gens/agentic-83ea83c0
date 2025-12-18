import styles from './Hero.module.css';

export function Hero() {
  return (
    <section className={styles.hero}>
      <div className="blur-pill" style={{ top: '-120px', left: '-80px', width: '340px', height: '340px', background: '#25d366' }} />
      <div className="blur-pill" style={{ bottom: '-140px', right: '-140px', width: '420px', height: '420px', background: '#3e60ff' }} />
      <div className="container">
        <div className={styles.inner}>
          <div className={styles.badge}>WhatsApp-first customer operating system</div>
          <h1 className={styles.title}>
            The complete WhatsApp <span>revenue machine</span> for modern teams
          </h1>
          <p className={styles.description}>
            Launch automated conversations, orchestrate commerce flows, and deliver real-time support — all inside a single
            platform purpose-built for WhatsApp.
          </p>
          <div className={styles.actions}>
            <a className={styles.primaryAction} href="#demo">
              Start 14-day free trial
            </a>
            <a className={styles.secondaryAction} href="#features">
              Explore product tour
            </a>
          </div>
          <ul className={styles.points}>
            <li>Flow builder with AI copilots</li>
            <li>Shared inbox with automation rules</li>
            <li>Commerce-ready chat journeys</li>
          </ul>
        </div>
        <div className={styles.mockup}>
          <div className={styles.mockupCard}>
            <div className={styles.mockupHeader}>
              <span>Pipeline · Deals closing</span>
              <span>98% CSAT</span>
            </div>
            <div className={styles.chatBubbleUser}>Hey Jordan, your order is prepped. Confirm delivery?</div>
            <div className={styles.chatBubbleReply}>Yes, send it today. Can I add 2 more items?</div>
            <div className={styles.chatBubbleUser}>Done! Updated invoice is on the way 💸</div>
            <div className={styles.metrics}>
              <div>
                <strong>+42%</strong>
                <span>Conversion lift</span>
              </div>
              <div>
                <strong>3.2x</strong>
                <span>Support efficiency</span>
              </div>
              <div>
                <strong>+68</strong>
                <span>NPS with automation</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
