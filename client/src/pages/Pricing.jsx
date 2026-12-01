import { Link } from 'react-router-dom';
import FadeIn from '../components/FadeIn';
import LeadForm from '../components/LeadForm';

const tiers = [
  {
    name: 'Pro Starter',
    price: '99',
    note: 'Independents · proposed test price',
    features: [
      'Appointment calendar',
      'Service catalogue',
      'Basic customer CRM',
      'WhatsApp notifications',
      'Limited free onboarding path available',
    ],
  },
  {
    name: 'Pro Growth',
    price: '199',
    note: 'Active professionals · recommended',
    featured: true,
    features: [
      'Everything in Starter',
      'Earnings & commission reports',
      'Rebooking & review collection',
      'Availability & travel settings',
      'Campaign-ready customer segments',
    ],
  },
  {
    name: 'Pro Premium',
    price: '349',
    note: 'Salons & multi-provider teams',
    features: [
      'Everything in Growth',
      'AI Marketing Studio',
      'Custom mini website',
      'Priority support',
      'Advanced retention analytics',
    ],
  },
];

const addons = [
  { name: 'Booking commission', price: '10–15%', hint: 'Target range vs 20–30% rival acquisition fees' },
  { name: 'Custom salon website setup', price: 'AED 499–999', hint: 'One-time setup' },
  { name: 'AI Marketing add-on', price: 'AED 99/mo', hint: 'Campaigns & reactivation' },
  { name: 'Featured listing', price: 'AED 99/mo', hint: 'Marketplace visibility' },
];

export default function Pricing() {
  return (
    <>
      <header className="page-hero">
        <div className="container">
          <FadeIn>
            <span className="eyebrow">Commercial model</span>
            <h1>Commissions + SaaS + AI — not marketplace tax alone.</h1>
            <p>
              Proposed test prices for GlamDoor Pro. Avoid depending only on commissions. Build
              recurring software revenue while keeping booking fees competitive.
            </p>
          </FadeIn>
        </div>
      </header>

      <section className="section section--tight section--white">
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
            <div className="about-stats about-stats--4" style={{ marginTop: '3rem' }}>
              {addons.map((a) => (
                <article key={a.name}>
                  <strong style={{ fontSize: '1.35rem' }}>{a.price}</strong>
                  <p>
                    <b style={{ color: 'var(--plum)' }}>{a.name}</b>
                    <br />
                    {a.hint}
                  </p>
                </article>
              ))}
            </div>
          </FadeIn>

          <FadeIn>
            <p className="muted" style={{ marginTop: '2rem', maxWidth: '46rem', fontWeight: 300 }}>
              Illustrative scenario only: 100 Pro × AED 199 + 500 bookings × AED 30 commission + 30
              marketing add-ons ≈ AED 37,870 / month gross — before fees, ads, salaries, refunds and
              tax. Not a forecast.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="section uae-band">
        <div className="container form-shell">
          <FadeIn>
            <span className="eyebrow">Commercial briefing</span>
            <h2 className="display--md">Tell us your footprint.</h2>
            <p className="lede" style={{ marginTop: '0.85rem' }}>
              Independent, home salon or multi-chair business? We’ll map Marketplace vs Pro vs AI
              Marketing for your Dubai launch area.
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
