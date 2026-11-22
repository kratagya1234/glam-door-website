import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import FadeIn from '../components/FadeIn';
import PlatformConsole from '../components/PlatformConsole';

const HERO_IMG = '/images/salon-hero.jpg?v=2';

const trust = [
  { label: 'Home services context', value: '~US$5B', hint: 'UAE market CY2024 estimate' },
  { label: 'Beauty & wellness', value: '33%', hint: 'of UAE home-services share' },
  { label: 'Online adoption', value: '40–45%', hint: 'households using platforms' },
  { label: 'Launch model', value: '3 products', hint: 'Marketplace · Pro · AI Marketing' },
];

const products = [
  {
    name: 'Marketplace',
    copy: 'Customers search, compare and book salon or at-home beauty — with trusted professionals and transparent AED pricing.',
  },
  {
    name: 'GlamDoor Pro',
    copy: 'Professionals manage calendar, CRM, earnings, availability and repeat customers from one dashboard.',
  },
  {
    name: 'AI Marketing',
    copy: 'WhatsApp campaigns, reactivation offers, social captions and booking performance analytics that grow income.',
  },
];

const growth = [
  {
    num: '01',
    title: 'Book',
    copy: 'Customer books a facial — home or salon — with verified professionals matched to skills and location.',
  },
  {
    num: '02',
    title: 'Delight',
    copy: 'Service completed, feedback requested, preferences stored with consent for smarter next recommendations.',
  },
  {
    num: '03',
    title: 'Retain',
    copy: 'Personalized rebooking reminders and approved offers recover customers who have not returned.',
  },
  {
    num: '04',
    title: 'Grow',
    copy: 'Professionals see which campaigns generated bookings — revenue, repeats and earnings in one view.',
  },
];

const advantages = [
  {
    title: 'Customer intelligence',
    copy: 'Understand what customers book, when they return and which professionals they prefer.',
  },
  {
    title: 'Professional growth',
    copy: 'Help independents generate business without relying only on expensive marketplace leads.',
  },
  {
    title: 'Trust infrastructure',
    copy: 'Verified credentials, service-specific compliance, transparent pricing and dispute resolution.',
  },
  {
    title: 'Digital ownership',
    copy: 'Every professional gets a mini-site, booking link and customer tools — glamdoor.ae/name.',
  },
];

const tiers = [
  {
    name: 'Pro Starter',
    price: '99',
    note: 'For independents starting out',
    features: ['Booking calendar', 'Service catalogue', 'Basic CRM', 'WhatsApp notifications'],
  },
  {
    name: 'Pro Growth',
    price: '199',
    note: 'Recommended for active professionals',
    featured: true,
    features: ['Everything in Starter', 'Earnings & commissions', 'Rebooking automation', 'Review collection'],
  },
  {
    name: 'Pro Premium',
    price: '349',
    note: 'For salons & multi-provider teams',
    features: ['Everything in Growth', 'AI Marketing Studio', 'Mini website', 'Priority support'],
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
            <p className="hero__tag">Beauty at your doorstep · Business growth at your fingertips</p>
            <p className="hero__headline">AI-powered beauty marketplace and growth platform for the UAE.</p>
            <p className="hero__support">
              Connect customers, salons, independents and home-service professionals — then help them
              get bookings, retain clients and grow income.
            </p>
            <div className="btn-row">
              <Link to="/pilot" className="btn btn--primary">
                Join the Dubai pilot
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
        <div className="container">
          <FadeIn className="section-head">
            <span className="eyebrow">GlamDoor ecosystem</span>
            <h2 className="display--md">Three products. One connected platform.</h2>
            <p>Launch marketplace + Pro first. Layer AI Marketing as professionals grow.</p>
          </FadeIn>

          <div className="feature-strip">
            {products.map((p, i) => (
              <FadeIn key={p.name} delay={i * 0.08}>
                <article>
                  <h3>{p.name}</h3>
                  <p>{p.copy}</p>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container platform-split">
          <FadeIn>
            <span className="eyebrow">Recommended USP</span>
            <h2 className="display--md">Beauty Business Growth Engine.</h2>
            <p className="lede" style={{ marginTop: '1rem' }}>
              Not another Fresha clone. GlamDoor helps professionals get customers, manage bookings,
              increase revenue and retain clients — in one system.
            </p>
            <ul className="checklist" style={{ marginTop: '1.5rem' }}>
              <li>Trusted, convenient, transparent beauty for UAE residents</li>
              <li>More bookings and repeats for salons and independents</li>
              <li>WhatsApp-first communication customers already use</li>
              <li>Mini websites so professionals own their digital presence</li>
            </ul>
            <div className="btn-row">
              <Link to="/product" className="btn btn--ghost">
                See capabilities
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
            <span className="eyebrow">Retention loop</span>
            <h2 className="display--md">Book, delight, retain, grow.</h2>
            <p>The journey that turns a first facial into repeat income for professionals.</p>
          </FadeIn>

          <div className="journey">
            {growth.map((step, i) => (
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
            <span className="eyebrow">Why GlamDoor wins</span>
            <h2 className="display--md">Hard-to-copy advantages over time.</h2>
            <p className="lede" style={{ marginTop: '1rem' }}>
              Compete on customer experience, professional earnings and repeat bookings — not just
              another calendar.
            </p>
            <div className="btn-row">
              <Link to="/pricing" className="btn btn--ghost">
                View commercial model
              </Link>
            </div>
          </FadeIn>

          <FadeIn delay={0.12}>
            <ul className="diff-list">
              {advantages.map((a) => (
                <li key={a.title}>
                  <strong>{a.title}</strong>
                  <p>{a.copy}</p>
                </li>
              ))}
            </ul>
          </FadeIn>
        </div>
      </section>

      <section className="section uae-band">
        <div className="container">
          <FadeIn className="section-head">
            <span className="eyebrow">UAE-native</span>
            <h2 className="display--md">Built for how Dubai and the Emirates actually book beauty.</h2>
            <p>Arabic + English, WhatsApp, AED, Apple Pay / Google Pay readiness, and compliance-aware onboarding.</p>
          </FadeIn>

          <div className="feature-strip">
            <FadeIn>
              <article>
                <h3>Arabic & English</h3>
                <p>Bilingual journeys for customers and professionals across emirates and areas.</p>
              </article>
            </FadeIn>
            <FadeIn delay={0.08}>
              <article>
                <h3>WhatsApp assistant</h3>
                <p>Discover, ask, confirm, reschedule and get reminders where UAE customers already chat.</p>
              </article>
            </FadeIn>
            <FadeIn delay={0.16}>
              <article>
                <h3>Verification & PDPL</h3>
                <p>Professional checks, consent-led marketing and service eligibility for regulated categories.</p>
              </article>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <FadeIn className="section-head">
            <span className="eyebrow">GlamDoor Pro</span>
            <h2 className="display--md">Subscriptions that fund growth — not only commissions.</h2>
            <p>Proposed test pricing. Marketplace commission target 10–15% — not 20–30% acquisition tax.</p>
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
                    Apply for pilot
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
            <span className="eyebrow">90-day Dubai launch</span>
            <h2 className="display--md">Start concentrated. Prove repeats. Then expand.</h2>
            <p className="lede" style={{ marginTop: '0.85rem' }}>
              Web-first MVP: marketplace + Pro dashboard + WhatsApp. Target validation — 100 customers
              and 20 professionals in one Dubai area.
            </p>
          </FadeIn>
          <FadeIn delay={0.1}>
            <div className="btn-row" style={{ marginTop: 0 }}>
              <Link to="/pilot" className="btn btn--primary">
                Join the pilot
              </Link>
              <Link to="/contact" className="btn btn--ghost">
                Talk to us
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
