import styles from './FeatureGrid.module.css';

const features = [
  {
    title: 'Automation flows',
    subtitle: 'Drag & drop builder with AI copilots',
    points: ['Branching logic with WhatsApp templates', 'AI suggested replies & workflow steps', 'Trigger from CRM, webhooks, or custom events']
  },
  {
    title: 'Unified inbox',
    subtitle: 'One inbox, all your teammates',
    points: ['Smart routing with SLA timers', 'Macros, auto-tagging, collision detection', 'Team performance dashboards']
  },
  {
    title: 'Commerce journeys',
    subtitle: 'Transactions inside WhatsApp',
    points: ['Dynamic product feeds & catalog sync', 'Payment links, subscriptions, order updates', 'Cart recovery nudges with A/B testing']
  },
  {
    title: 'Customer data engine',
    subtitle: 'Every chat is a data event',
    points: ['Segment audiences in real-time', 'Enrich profiles with CRM data', 'Broadcast campaigns with granular targeting']
  },
  {
    title: 'Security & compliance',
    subtitle: 'Enterprise-grade guardrails',
    points: ['GDPR & SOC2 ready audit trails', 'Role-based permissions & SSO', 'Regional data residency choices']
  },
  {
    title: 'Developer platform',
    subtitle: 'Extend and embed everywhere',
    points: ['GraphQL + REST APIs', 'Zapier, HubSpot, Shopify connectors', 'Realtime webhooks for message events']
  }
];

export function FeatureGrid() {
  return (
    <section id="features" className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <span>Product capabilities</span>
          <h2>Powerful building blocks to run WhatsApp as a SaaS channel</h2>
          <p>
            From onboarding to revenue expansion, PulseChat HQ delivers an end-to-end toolkit designed for high-volume messaging
            teams.
          </p>
        </div>
        <div className={styles.grid}>
          {features.map((feature) => (
            <article key={feature.title}>
              <div className={styles.card}>
                <h3>{feature.title}</h3>
                <p>{feature.subtitle}</p>
                <ul>
                  {feature.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
