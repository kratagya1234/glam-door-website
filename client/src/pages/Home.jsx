import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import FadeIn from '../components/FadeIn';
import PlatformConsole from '../components/PlatformConsole';
import Faq from '../components/Faq';

const HERO_IMG = '/images/salon-hero.jpg?v=3';

const trust = [
  { label: 'Market context', value: '~US$5B', hint: 'UAE home-services CY2024' },
  { label: 'Beauty share', value: '33%', hint: 'of home-services demand' },
  { label: 'Online adoption', value: '40–45%', hint: 'households using platforms' },
  { label: 'Launch stack', value: '3-in-1', hint: 'Marketplace · Pro · AI' },
];

const pillars = [
  {
    num: '01 / BOOKINGS',
    title: 'See your whole day clearly',
    copy: 'Appointments, walk-ins, home jobs and staff schedules in one calendar — not five chats.',
  },
  {
    num: '02 / BUSINESS',
    title: 'Know what you earned',
    copy: 'Billing, commissions, products and reports connected so owners can follow the numbers.',
  },
  {
    num: '03 / GROWTH',
    title: 'Bring clients back',
    copy: 'WhatsApp campaigns, AI creatives and rebooking flows that turn one visit into repeat revenue.',
  },
];

const integrations = [
  { tag: 'Messaging', title: 'WhatsApp', copy: 'Confirm, remind, reschedule and run campaigns where UAE clients already reply.' },
  { tag: 'Creative', title: 'GlamDoor AI', copy: 'Generate offer visuals, captions and reactivation ideas inside the Pro workspace.' },
  { tag: 'Discovery', title: 'Marketplace', copy: 'List verified professionals and salons so new clients can find and book you.' },
  { tag: 'Payments', title: 'Local rails', copy: 'AED checkout paths with Apple Pay / Google Pay readiness on the roadmap.' },
];

const types = [
  {
    title: 'Salons',
    img: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Spas',
    img: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Barbers',
    img: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Home beauty',
    img: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=900&q=80',
  },
];

const tiers = [
  {
    name: 'Pro Starter',
    price: '99',
    note: 'Independents getting organised',
    features: ['Calendar & services', 'Basic CRM', 'WhatsApp notifications', 'Online booking link'],
  },
  {
    name: 'Pro Growth',
    price: '199',
    note: 'Teams ready to retain clients',
    featured: true,
    features: ['Everything in Starter', 'Earnings & commissions', 'Rebooking automation', 'Review collection'],
  },
  {
    name: 'Pro Premium',
    price: '349',
    note: 'Salons that want growth tools',
    features: ['Everything in Growth', 'AI Marketing Studio', 'Mini website', 'Priority onboarding'],
  },
];

export default function Home() {
  const reduce = useReducedMotion();

  return (
    <>
      <section className="hero">
        <div className="container hero__grid">
          <motion.div
            className="hero__copy"
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="eyebrow">Beauty OS · Built for the UAE</span>
            <h1 className="hero__headline">
              Run the day. <span className="accent">Grow the business.</span>
            </h1>
            <p className="hero__support">
              One place for bookings, billing, staff and customers — plus WhatsApp campaigns, AI
              creatives and a marketplace that brings new clients to your chair or their door.
            </p>
            <div className="btn-row">
              <Link to="/pilot" className="btn btn--primary">
                Book a free demo →
              </Link>
              <Link to="/product" className="btn btn--ghost">
                Explore the product
              </Link>
            </div>
            <p className="hero__note">
              For salons, spas, barbers and home-care beauty teams across the UAE.
            </p>
          </motion.div>

          <motion.div
            className="hero__visual"
            initial={reduce ? false : { opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="hero__photo-wrap">
              <img src={HERO_IMG} alt="Beauty professional styling a client in a UAE salon" />
            </div>
            <div className="hero__float">
              <PlatformConsole />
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

      <section className="section section--white">
        <div className="container">
          <FadeIn className="section-head">
            <span className="eyebrow">Less admin. More clients.</span>
            <h2 className="display--md">
              Your team should know what is booked, paid and due for follow-up — without five apps.
            </h2>
          </FadeIn>
          <div className="feature-rail">
            {pillars.map((p, i) => (
              <FadeIn key={p.title} delay={i * 0.08}>
                <article className="feature-card">
                  <div className="feature-card__num">{p.num}</div>
                  <h3>{p.title}</h3>
                  <p>{p.copy}</p>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <FadeIn>
            <div className="split__media">
              <img
                src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1400&q=80"
                alt=""
                loading="lazy"
              />
            </div>
          </FadeIn>
          <FadeIn delay={0.08}>
            <span className="eyebrow">Front desk, connected</span>
            <h2>Give every booking its place.</h2>
            <p>
              See staff availability, add walk-ins, manage home visits and keep customer details next
              to every appointment.
            </p>
            <ul className="checklist">
              <li>Staff and appointment view</li>
              <li>Services, prices and customer history</li>
              <li>Online booking link for social and WhatsApp</li>
            </ul>
            <div className="btn-row">
              <Link to="/product" className="btn btn--ghost">
                See platform →
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container split split--reverse">
          <FadeIn>
            <div className="split__media">
              <img
                src="https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=1400&q=80"
                alt=""
                loading="lazy"
              />
            </div>
          </FadeIn>
          <FadeIn delay={0.08}>
            <span className="eyebrow">Create. Reach. Book.</span>
            <h2>Campaign tools that end in a booking link.</h2>
            <p>
              GlamDoor AI helps create offer visuals and captions. WhatsApp campaigns and marketplace
              discovery bring clients back — then they book in one tap.
            </p>
            <ul className="checklist">
              <li>AI creative suggestions for beauty offers</li>
              <li>WhatsApp reactivation and reminders</li>
              <li>Marketplace listing + mini website for every pro</li>
            </ul>
            <div className="btn-row">
              <Link to="/pricing" className="btn btn--primary">
                Compare plans
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <FadeIn className="section-head">
            <span className="eyebrow">Integrations</span>
            <h2 className="display--md">The tools your team already uses — working together.</h2>
          </FadeIn>
          <div className="integ-grid">
            {integrations.map((item, i) => (
              <FadeIn key={item.title} delay={i * 0.06}>
                <article className="integ-card">
                  <span>{item.tag}</span>
                  <h3>{item.title}</h3>
                  <p>{item.copy}</p>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <FadeIn className="section-head">
            <span className="eyebrow">Business types</span>
            <h2 className="display--md">Built around how beauty businesses actually work.</h2>
          </FadeIn>
          <div className="type-grid">
            {types.map((t, i) => (
              <FadeIn key={t.title} delay={i * 0.05}>
                <article className="type-card">
                  <img src={t.img} alt="" loading="lazy" />
                  <h3>{t.title}</h3>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="quote-band">
        <div className="container">
          <FadeIn>
            <blockquote>
              “Earlier we had one system and WhatsApp to manage things. With GlamDoor, bookings,
              follow-ups and growth live in one place.”
            </blockquote>
            <cite>— Independent beauty team, Dubai (pilot narrative)</cite>
          </FadeIn>
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <FadeIn className="section-head">
            <span className="eyebrow">Pricing</span>
            <h2 className="display--md">Choose the tools that fit your salon or solo practice.</h2>
            <p>Subscriptions fund growth — commissions stay competitive at 10–15% on marketplace bookings.</p>
          </FadeIn>
          <div className="pricing-grid">
            {tiers.map((tier, i) => (
              <FadeIn key={tier.name} delay={i * 0.08}>
                <article className={`price-tier ${tier.featured ? 'price-tier--featured' : ''}`}>
                  {tier.featured ? <div className="price-tier__badge">Popular</div> : null}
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
                    Book a free demo
                  </Link>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container form-shell">
          <FadeIn>
            <span className="eyebrow">FAQ</span>
            <h2 className="display--md">Questions before you start?</h2>
            <p className="lede" style={{ marginTop: '0.85rem' }}>
              Still unsure? Book a demo and we’ll map GlamDoor to how you run appointments today.
            </p>
          </FadeIn>
          <FadeIn delay={0.08}>
            <Faq />
          </FadeIn>
        </div>
      </section>

      <section className="cta-band">
        <div className="container cta-band__inner">
          <FadeIn>
            <span className="eyebrow">Next step</span>
            <h2 className="display--md">See how GlamDoor fits your beauty business.</h2>
            <p className="lede" style={{ marginTop: '0.75rem' }}>
              Tell us how you manage bookings and follow-ups. We’ll show the parts that matter to your
              team.
            </p>
          </FadeIn>
          <FadeIn delay={0.08}>
            <div className="btn-row" style={{ marginTop: 0 }}>
              <Link to="/pilot" className="btn btn--primary">
                Book a free demo →
              </Link>
              <Link to="/contact" className="btn btn--ghost">
                Contact sales
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
