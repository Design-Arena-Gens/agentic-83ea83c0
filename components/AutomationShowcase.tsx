import styles from './AutomationShowcase.module.css';

const playbooks = [
  {
    name: 'Lead qualification',
    description: 'Score inbound contacts, enrich data automatically, and handoff hot leads to reps.',
    metrics: ['AI tags prospects in <3 min', 'Integrates with HubSpot, Pipedrive']
  },
  {
    name: 'Customer support autopilot',
    description: 'Detect sentiment, resolve with macros, and escalate to agents with full context.',
    metrics: ['Deflects 62% repetitive tickets', 'Auto-translates in 100+ locales']
  },
  {
    name: 'Commerce nudges',
    description: 'Trigger product drops, cart recovery, and reorder reminders tied to inventory.',
    metrics: ['Average order value +27%', 'Personalized through customer segments']
  }
];

export function AutomationShowcase() {
  return (
    <section id="automations" className={styles.section}>
      <div className="container">
        <div className={styles.split}>
          <div className={styles.left}>
            <span className={styles.overline}>Automation studio</span>
            <h2>Orchestrate every WhatsApp touchpoint in minutes</h2>
            <p>
              Design sophisticated journeys combining triggers, conditions, and AI-copilot responses. Monitor performance with
              live analytics and iterate without developer waitlists.
            </p>
            <div className={styles.highlights}>
              <div>
                <h3>Visual flow builder</h3>
                <p>Drag blocks, preview message templates, and deploy instantly to production audiences.</p>
              </div>
              <div>
                <h3>AI response intelligence</h3>
                <p>Generate contextual replies trained on your knowledge base and agent transcripts.</p>
              </div>
            </div>
          </div>
          <div className={styles.right}>
            <div className={styles.canvas}>
              <div className={styles.timeline}>
                {playbooks.map((playbook) => (
                  <div key={playbook.name} className={styles.timelineItem}>
                    <div className={styles.timelineDot} />
                    <div>
                      <h4>{playbook.name}</h4>
                      <p>{playbook.description}</p>
                      <ul>
                        {playbook.metrics.map((metric) => (
                          <li key={metric}>{metric}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
              <div className={styles.sidecard}>
                <h5>Live impact</h5>
                <div className={styles.statBlock}>
                  <span>Realtime ROI</span>
                  <strong>3.4x</strong>
                  <p>Revenue vs. manual campaigns</p>
                </div>
                <div className={styles.statBlock}>
                  <span>Flow health</span>
                  <strong>99.98%</strong>
                  <p>Delivery rate with smart retries</p>
                </div>
                <a href="#demo" className={styles.link}>
                  Launch a playbook →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
