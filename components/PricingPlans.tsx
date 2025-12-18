import styles from './PricingPlans.module.css';

const plans = [
  {
    name: 'Starter',
    price: '$149',
    cadence: '/month',
    caption: 'Perfect for teams launching their first WhatsApp journeys',
    features: ['Up to 5 team seats', '2,000 conversation credits', 'Automation builder with 10 playbooks', 'CRM + Shopify integrations']
  },
  {
    name: 'Growth',
    price: '$429',
    cadence: '/month',
    caption: 'Scale campaigns and support with advanced workflows',
    popular: true,
    features: [
      'Unlimited team seats',
      '10,000 conversation credits',
      'AI response copilot & smart routing',
      'Broadcast campaigns & segmentation',
      'Analytics workspace with data exports'
    ]
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    cadence: '',
    caption: 'Mission-critical messaging with enterprise compliance',
    features: [
      'Dedicated infrastructure & SLAs',
      'Regional data residency options',
      'Advanced roles, SSO, SCIM provisioning',
      'Customer success partner & solution design',
      'Unlimited automation flows & webhooks'
    ]
  }
];

export function PricingPlans() {
  return (
    <section id="pricing" className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <span>Transparent pricing</span>
          <h2>Everything you need to launch WhatsApp as your next growth channel</h2>
          <p>Upgrade, downgrade, or add conversation packs anytime. No surprise carrier fees.</p>
        </div>
        <div className={styles.grid}>
          {plans.map((plan) => (
            <article key={plan.name} className={`${styles.card} ${plan.popular ? styles.popular : ''}`}>
              {plan.popular && <div className={styles.ribbon}>Most popular</div>}
              <div>
                <h3>{plan.name}</h3>
                <div className={styles.price}>
                  <span>{plan.price}</span>
                  <small>{plan.cadence}</small>
                </div>
                <p>{plan.caption}</p>
              </div>
              <ul>
                {plan.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <a href="#demo" className={styles.button}>
                {plan.price === 'Custom' ? 'Talk to sales' : 'Start free trial'}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
