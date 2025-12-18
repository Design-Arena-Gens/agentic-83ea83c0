import styles from './Testimonials.module.css';

const testimonials = [
  {
    quote: 'PulseChat HQ turned WhatsApp into our highest converting sales channel within two quarters.',
    name: 'Sasha Patel',
    role: 'VP Growth, NovaCommerce',
    metric: '+38% sales velocity'
  },
  {
    quote: 'Our support team clears queues 3x faster — automations resolve repetitive questions before agents see them.',
    name: 'Diego Castillo',
    role: 'Director of CX, Alto Air',
    metric: '3.1x agent efficiency'
  },
  {
    quote: 'We plugged PulseChat into our data warehouse and finally attribute WhatsApp revenue down to the campaign.',
    name: 'Mina Laurent',
    role: 'Head of Lifecycle, Fleetly',
    metric: 'Full-funnel attribution'
  }
];

export function Testimonials() {
  return (
    <section id="testimonials" className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <span>Loved by revenue and support teams</span>
          <h2>Teams shipping outcomes, not manual conversations</h2>
        </div>
        <div className={styles.grid}>
          {testimonials.map((testimonial) => (
            <figure key={testimonial.name} className={styles.card}>
              <blockquote>“{testimonial.quote}”</blockquote>
              <figcaption>
                <strong>{testimonial.name}</strong>
                <span>{testimonial.role}</span>
                <em>{testimonial.metric}</em>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
