import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import FadeIn from '../components/FadeIn';
import PlatformConsole from '../components/PlatformConsole';

const HERO_IMG = '/images/salon-hero.jpg?v=2';

const trust = [
  { label: 'Market context', value: 'USD 11bn', hint: 'UAE salon services' },
  { label: 'Pilot design', value: '12 salons', hint: '90-day controlled rollout' },
  { label: 'Commercial model', value: '0% commission', hint: 'on salon-owned clients' },
  { label: 'Unit economics', value: '~23 salons', hint: 'path to operating break-even' },
];

const journey = [
  {
    num: '01',
    title: 'Acquire',
    copy: 'Booking surfaces, Google Business link-up, QR, referrals and attribution.',
  },
  {
    num: '02',
    title: 'Convert',
    copy: 'Live inventory, deposits, WhatsApp-to-booking and campaign source tracking.',
  },
  {
    num: '03',
    title: 'Retain',
    copy: 'Utility reminders, rebooking cadences, loyalty stamps and review requests.',
  },
  {
    num: '04',
    title: 'Recover',
    copy: 'Waitlists, last-minute fill, no-show controls and weekly revenue guidance.',
  },
];

const governance = [
  {
    title: 'Data & consent',
    copy: 'Explicit WhatsApp/SMS opt-in, easy withdrawal, and deletion workflows aligned to UAE PDPL.',
  },
  {
    title: 'Fiscal readiness',
    copy: 'Tax invoices with TRN, sequence control, 5% VAT and AED totals for salon operators.',
  },
  {
    title: 'Access control',
    copy: 'Role-based permissions, branch isolation, backups and audit logs for multi-staff teams.',
  },
  {
    title: 'Channel policy',
    copy: 'Google review asks without gating or incentives — automate the ask, never the outcome.',
  },
];

const integrations = [
  'WhatsApp Business API',
  'Google Business Profile',
  'Maps & Places',
  'Telr / Network International',
  'VAT invoicing',
  'Arabic · English RTL',
];

const tiers = [
  {
    name: 'Essential',
    price: '199',
    note: 'Onboarding AED 0 · Solo & boutique',
    features: [
      'Booking page & CRM',
      'WhatsApp reminders at cost',
      'Staff, commissions, invoices',
      'Standard onboarding desk',
    ],
  },
  {
    name: 'Business Growth',
    price: '449',
    note: 'Onboarding AED 500 · Growth teams',
    featured: true,
    features: [
      'Everything in Essential',
      'Review requests & win-back',
      'Waitlist & loyalty stamps',
      'Weekly owner action list',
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
    ],
  },
];

export default function Home() {
  const reduce = useReducedMotion();

  return (
    <>
      <section className="hero">
        <div
          className="hero__media"
          aria-hidden="true"
          style={{ backgroundImage: `url(${HERO_IMG})` }}
        >
          <img className="hero__photo" src={HERO_IMG} alt="" />
          <div className="hero__scrim" />
        </div>

        <div className="container hero__content">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <h1 className="hero__brand">
              <img className="hero__logo" src="/logo-dark.png" alt="glamdoor" width="420" height="110" />
            </h1>
            <p className="hero__tag">Beauty at your door step</p>
            <p className="hero__headline">Enterprise salon software for the UAE local journey.</p>
            <p className="hero__support">
              Discover, book, remind on WhatsApp, collect reviews and rebook — on a flat subscription
              with no commission on your own clients.
            </p>
            <div className="btn-row">
              <Link to="/pilot" className="btn btn--primary">
                Start enterprise pilot
              </Link>
              <Link to="/product" className="btn btn--ghost">
                Explore the platform
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="trust-bar">
        <div className="container trust-bar__grid">
          {trust.map((item, i) => (
            <FadeIn key={item.label} delay={i * 0.05} className="trust-bar__item">
              <span>{item.label}</span>
              <strong>{item.value}</strong>
              <em>{item.hint}</em>
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container platform-split">
          <FadeIn>
            <span className="eyebrow">Operating system</span>
            <h2 className="display--md">One command layer for bookings, retention and revenue.</h2>
            <p className="lede" style={{ marginTop: '1rem' }}>
              Built for salon groups and ambitious independents that need enterprise controls —
              without marketplace fees eating first bookings.
            </p>
            <ul className="checklist" style={{ marginTop: '1.5rem' }}>
              <li>Unified client, staff and branch operations</li>
              <li>WhatsApp-first retention with consent audit trails</li>
              <li>Weekly recommended action instead of dashboard noise</li>
              <li>Arabic and English from day one</li>
            </ul>
            <div className="btn-row">
              <Link to="/product" className="btn btn--ghost">
                View capabilities
              </Link>
            </div>
          </FadeIn>
          <FadeIn delay={0.12}>
            <PlatformConsole />
          </FadeIn>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <FadeIn className="section-head">
            <span className="eyebrow">Growth architecture</span>
            <h2 className="display--md">Acquire, convert, retain, recover.</h2>
            <p>A closed-loop engine designed for measurable lift across a 90-day pilot.</p>
          </FadeIn>

          <div className="journey">
            {journey.map((step, i) => (
              <FadeIn key={step.num} delay={i * 0.08} className="journey__step">
                <div className="journey__num">{step.num}</div>
                <h3>{step.title}</h3>
                <p>{step.copy}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <hr className="divider" />

      <section className="section">
        <div className="container diff-grid">
          <FadeIn>
            <span className="eyebrow">Commercial advantage</span>
            <h2 className="display--md">Enterprise outcomes. Predictable cost.</h2>
            <p className="lede" style={{ marginTop: '1rem' }}>
              Leading booking tools take ~20% of a new client’s first visit. Glam Door is priced as
              software — not a tax on growth.
            </p>
            <div className="btn-row">
              <Link to="/pricing" className="btn btn--ghost">
                Review packages
              </Link>
            </div>
          </FadeIn>

          <FadeIn delay={0.12}>
            <ul className="diff-list">
              <li>
                <strong>Flat subscription economics</strong>
                <p>No commission on salon-owned customers. Transparent AED packaging for finance teams.</p>
              </li>
              <li>
                <strong>Local execution stack</strong>
                <p>Google discovery, WhatsApp messaging, reviews and rebooking in one owner workflow.</p>
              </li>
              <li>
                <strong>UAE operating requirements</strong>
                <p>Bilingual UX, VAT-ready invoicing and regional payment gateway readiness.</p>
              </li>
              <li>
                <strong>Phased network strategy</strong>
                <p>Salon passport first. Shared network passport only after ~50 paying locations.</p>
              </li>
            </ul>
          </FadeIn>
        </div>
      </section>

      <section className="section uae-band">
        <div className="container">
          <FadeIn className="section-head">
            <span className="eyebrow">Trust & governance</span>
            <h2 className="display--md">Controls enterprises expect before go-live.</h2>
            <p>Compliance, messaging consent and fiscal detail treated as product — not afterthoughts.</p>
          </FadeIn>

          <div className="gov-grid">
            {governance.map((item, i) => (
              <FadeIn key={item.title} delay={i * 0.06}>
                <article className="gov-item">
                  <h3>{item.title}</h3>
                  <p>{item.copy}</p>
                </article>
              </FadeIn>
            ))}
          </div>

          <FadeIn>
            <div className="integration-rail" aria-label="Integration readiness">
              {integrations.map((name) => (
                <span key={name}>{name}</span>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <FadeIn className="section-head">
            <span className="eyebrow">Commercial packages</span>
            <h2 className="display--md">Clear tiers for finance and operations.</h2>
            <p>Benchmark-aware pricing versus Salonist, DINGG and Fresha — without new-client fees.</p>
          </FadeIn>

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
        </div>
      </section>

      <section className="section--tight cta-band">
        <div className="container cta-band__inner">
          <FadeIn>
            <span className="eyebrow">Controlled rollout</span>
            <h2 className="display--md">90-day enterprise pilot. Twelve salons. Eight KPIs.</h2>
            <p className="lede" style={{ marginTop: '0.85rem' }}>
              Dubai and Sharjah first — migrate clients, connect Google, activate WhatsApp, then
              convert on measured results.
            </p>
          </FadeIn>
          <FadeIn delay={0.1}>
            <div className="btn-row" style={{ marginTop: 0 }}>
              <Link to="/pilot" className="btn btn--primary">
                Apply for pilot access
              </Link>
              <Link to="/contact" className="btn btn--ghost">
                Book a briefing
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
