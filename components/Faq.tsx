import styles from './Faq.module.css';

const faqs = [
  {
    question: 'How does PulseChat HQ connect with WhatsApp Business API?',
    answer:
      'We provision your WhatsApp Business Account or can connect to an existing provider. Once verified, templates sync automatically and message throughput scales with your usage.'
  },
  {
    question: 'Can we migrate from another inbox or automation tool?',
    answer:
      'Yes. We import historical conversations, templates, tags, and automation logic. Our success team runs a guided migration to maintain channel continuity.'
  },
  {
    question: 'How are conversations billed?',
    answer:
      'Plans include monthly conversation credits. If you exceed the bundle, we charge transparent overages aligned with Meta’s pricing tiers. Credits roll over for 30 days.'
  },
  {
    question: 'Do you support on-premise or hybrid deployments?',
    answer:
      'Enterprise plans support dedicated infrastructure with region selection. Data residency controls and audit logs ensure compliance for regulated industries.'
  }
];

export function Faq() {
  return (
    <section id="faq" className={styles.section}>
      <div className="container">
        <div className={styles.inner}>
          <h2>FAQs</h2>
          <div className={styles.list}>
            {faqs.map((faq) => (
              <details key={faq.question} className={styles.item}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
