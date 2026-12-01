import { Link } from 'react-router-dom';
import FadeIn from '../components/FadeIn';
import PlatformConsole from '../components/PlatformConsole';

const features = [
  {
    title: 'AI Beauty Concierge',
    copy: '“I need a manicure and facial tomorrow at home in JVC.” GlamDoor finds professionals, availability, prices and arrival windows.',
    points: ['Natural-language requests', 'Skill + location matching', 'Transparent AED estimates'],
  },
  {
    title: 'WhatsApp Booking Assistant',
    copy: 'Discover services, ask questions, receive reminders, reschedule and confirm — inside WhatsApp.',
    points: ['Reminders & confirmations', 'Reschedule flows', 'Consent-aware messaging'],
    reverse: true,
  },
  {
    title: 'Verified professional profiles',
    copy: 'Qualifications, approved categories, portfolio, languages, experience, reviews and coverage areas.',
    points: ['Compliance-aware onboarding', 'Portfolio & languages', 'Service eligibility checks'],
  },
  {
    title: 'Smart availability matching',
    copy: 'Match by location, skills, availability, travel distance and service duration — fewer failed bookings.',
    points: ['Travel-aware routing', 'Duration-aware slots', 'Home or salon modes'],
    reverse: true,
  },
  {
    title: 'Membership & personalization',
    copy: 'Packages, prepaid credits, loyalty, birthday benefits — plus preference-based recommendations with consent.',
    points: ['Monthly beauty packages', 'Preferred professionals', 'Allergy disclosures (voluntary)'],
  },
  {
    title: 'Pro dashboard & AI Marketing Studio',
    copy: 'Revenue, appointments, repeats, cancellations and earnings — plus Instagram captions, WhatsApp campaigns and reactivation offers.',
    points: ['Earnings & CRM', 'Campaign performance', 'Customer reactivation'],
    reverse: true,
  },
];

const matrix = [
  ['Capability', 'Marketplace', 'Pro', 'AI Marketing'],
  ['Search & book', 'Included', 'Feeds calendar', 'Uses booking data'],
  ['WhatsApp flows', 'Included', 'Included', 'Campaign layer'],
  ['Professional CRM', '—', 'Included', 'Uses segments'],
  ['Mini website', 'Link out', 'Included (Premium)', 'Landing pages'],
  ['AI concierge', 'Roadmap', 'Roadmap', 'Assist content'],
  ['Rebooking engine', 'Basic', 'Included', 'Advanced offers'],
];

export default function Product() {
  return (
    <>
      <header className="page-hero">
        <div className="container">
          <FadeIn>
            <span className="eyebrow">Platform</span>
            <h1>Marketplace + Pro SaaS + AI growth — one beauty OS.</h1>
            <p>
              GlamDoor is an AI-powered beauty services and business growth platform for UAE
              residents, independent professionals, home salons and established beauty businesses.
            </p>
          </FadeIn>
        </div>
      </header>

      <section className="section section--tight section--white">
        <div className="container platform-split">
          <FadeIn>
            <span className="eyebrow">USP</span>
            <h2 className="display--md">GlamDoor Beauty Business Growth Engine.</h2>
            <p className="lede" style={{ marginTop: '1rem' }}>
              Get customers. Manage bookings. Increase revenue. Retain clients. That is more valuable
              than a profile on another app.
            </p>
          </FadeIn>
          <FadeIn delay={0.1}>
            <PlatformConsole />
          </FadeIn>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <FadeIn className="section-head">
            <span className="eyebrow">Capabilities</span>
            <h2 className="display--md">What we would build into GlamDoor.</h2>
          </FadeIn>

          {features.map((block) => (
            <FadeIn key={block.title}>
              <article className={`product-block ${block.reverse ? 'product-block--reverse' : ''}`}>
                <div className="product-block__media">
                  <img
                    src={
                      block.reverse
                        ? 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=1400&q=80'
                        : 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1400&q=80'
                    }
                    alt=""
                    loading="lazy"
                  />
                </div>
                <div>
                  <h2>{block.title}</h2>
                  <p>{block.copy}</p>
                  <ul className="checklist">
                    {block.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="section uae-band">
        <div className="container">
          <FadeIn className="section-head">
            <span className="eyebrow">Product matrix</span>
            <h2 className="display--md">How Marketplace, Pro and AI Marketing connect.</h2>
          </FadeIn>

          <FadeIn>
            <div className="matrix" role="table" aria-label="Product capability matrix">
              {matrix.map((row, rowIndex) => (
                <div
                  key={row.join('-')}
                  className={`matrix__row ${rowIndex === 0 ? 'matrix__row--head' : ''}`}
                  role="row"
                >
                  {row.map((cell) => (
                    <div key={`${row[0]}-${cell}`} className="matrix__cell" role="cell">
                      {cell}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="section--tight">
        <div className="container">
          <FadeIn className="section-head">
            <span className="eyebrow">Digital ownership</span>
            <h2 className="display--md">Every professional gets a GlamDoor mini website.</h2>
            <p>
              glamdoor.ae/professional-name — menus, prices, booking, WhatsApp, reviews, portfolio and
              Google-friendly service pages. Marketplace commissions are not the only revenue path.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="section--tight cta-band">
        <div className="container cta-band__inner">
          <FadeIn>
            <span className="eyebrow">Next</span>
            <h2 className="display--md">See commercial packaging for UAE launch.</h2>
          </FadeIn>
          <FadeIn delay={0.08}>
            <div className="btn-row" style={{ marginTop: 0 }}>
              <Link to="/pricing" className="btn btn--primary">
                View pricing
              </Link>
              <Link to="/pilot" className="btn btn--ghost">
                Join pilot
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
