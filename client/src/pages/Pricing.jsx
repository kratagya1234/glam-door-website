import { Link } from 'react-router-dom';
import FadeIn from '../components/FadeIn';
import LeadForm from '../components/LeadForm';

const tiers = [
  {
    name: 'Essential',
    price: '199',
    note: 'Onboarding AED 0 · Boutique operators',
    features: [
      'Booking page and CRM',
      'WhatsApp reminders at cost',
      'Staff, commissions, invoices',
      'Arabic & English ready',
      'Standard onboarding desk',
    ],
  },
  {
    name: 'Business Growth',
    price: '449',
    note: 'Onboarding AED 500 · Scaling teams',
    featured: true,
    features: [
      'Everything in Essential',
      'Review requests & win-back',
      'Waitlist and loyalty stamps',
      'Weekly owner action list',
      'Google review ask flows',
    ],
  },
  {
    name: 'Business Pro',
    price: '899',
    note: 'Onboarding AED 1,500 · Multi-branch',
    features: [
      'Everything in Growth',
      'Multi-branch command view',
      'AI assistant & priority SLA',
      'Dedicated success contact',
      'Advanced revenue briefings',
    ],
  },
];

export default function Pricing() {
  return (
    <>
      <header className="page-hero">
        <div className="container">
          <FadeIn>
            <span className="eyebrow">Commercial packages</span>
            <h1>Enterprise pricing without marketplace tax.</h1>
            <p>
              Fresha and Vagaro take ~20% of a new client’s first booking. Glam Door is a transparent
              AED subscription — Essential 199, Growth 449, Pro 899 — built for finance predictability.
            </p>
          </FadeIn>
        </div>
      </header>

      <section className="section--tight">
        <div className="container">
          <div className="pricing-grid">
            {tiers.map((tier, i) => (
              <FadeIn key={tier.name} delay={i * 0.08}>
                <article className={`price-tier ${tier.featured ? 'price-tier--featured' : ''}`}>
                  {tier.featured ? <div className="price-tier__badge">Recommended</div> : null}
                  <div className="price-tier__name">{tier.name}</div>
                  <div className="price-tier__amount">
                    AED {tier.price}
                    <small>/mo</small>
                  </div>
                  <p className="price-tier__note">{tier.note}</p>
                  <ul>
                    {tier.features.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                  <Link to="/pilot" className={`btn ${tier.featured ? 'btn--primary' : 'btn--ghost'}`}>
                    Discuss this plan
                  </Link>
                </article>
              </FadeIn>
            ))}
          </div>

          <FadeIn>
            <p className="muted" style={{ marginTop: '2rem', maxWidth: '44rem', fontWeight: 300 }}>
              Optional managed marketing add-on AED 1,500–3,500 / month. External benchmarks: Salonist
              ~ AED 290–660, DINGG AED 450–850, Fresha from USD 14.95 per team member plus new-client
              fees. Final commercials confirmed during pilot scoping.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="section uae-band">
        <div className="container form-shell">
          <FadeIn>
            <span className="eyebrow">Procurement / demo</span>
            <h2 className="display--md">Request a commercial briefing.</h2>
            <p className="lede" style={{ marginTop: '0.85rem' }}>
              Share salon footprint and current stack. We’ll map package fit and whether the 90-day
              enterprise pilot is the right entry path.
            </p>
          </FadeIn>
          <FadeIn delay={0.1}>
            <LeadForm source="pricing" submitLabel="Request commercial briefing" />
          </FadeIn>
        </div>
      </section>
    </>
  );
}
