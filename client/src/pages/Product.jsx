import { Link } from 'react-router-dom';
import FadeIn from '../components/FadeIn';
import PlatformConsole from '../components/PlatformConsole';

const blocks = [
  {
    title: 'Operations core',
    copy: 'Live slots, deposits, staff and branch controls — the enterprise foundation before growth automation.',
    points: ['Public booking pages & embeddable widgets', 'Staff schedules, roles and commissions', 'Multi-branch command readiness on Pro'],
    image:
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1400&q=80',
  },
  {
    title: 'WhatsApp retention rail',
    copy: 'Utility messaging for confirmations, consented campaigns for win-back, and full opt-in auditability.',
    points: ['Utility reminders & confirmations', 'Consent capture with withdrawal logging', 'Birthday, win-back and rebooking cadences'],
    image:
      'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=1400&q=80',
    reverse: true,
  },
  {
    title: 'Reputation governance',
    copy: 'Automate the ask after every visit. Never gate happy clients. Never incentivise reviews with loyalty points.',
    points: ['Uniform review request to every client', 'Business Profile reply workflows', 'AI draft replies with owner approval'],
    image:
      'https://images.unsplash.com/photo-1633681926022-84c1034ee28d?auto=format&fit=crop&w=1400&q=80',
  },
  {
    title: 'Loyalty architecture',
    copy: 'Start with each salon’s stamps, packages and memberships. Shared network passport only after scale and legal clearance.',
    points: ['Loyalty stamps & controlled rewards', 'Prepaid packages as salon liability', 'Membership renewals & cancellation terms'],
    image:
      'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=1400&q=80',
    reverse: true,
  },
];

const matrix = [
  ['Capability', 'Essential', 'Growth', 'Pro'],
  ['Booking + CRM', 'Included', 'Included', 'Included'],
  ['WhatsApp reminders', 'At cost', 'At cost', 'At cost'],
  ['Review & win-back', '—', 'Included', 'Included'],
  ['Loyalty stamps', '—', 'Included', 'Included'],
  ['Multi-branch dashboard', '—', '—', 'Included'],
  ['AI assistant + priority SLA', '—', '—', 'Included'],
];

export default function Product() {
  return (
    <>
      <header className="page-hero">
        <div className="container">
          <FadeIn>
            <span className="eyebrow">Platform</span>
            <h1>Enterprise capabilities for UAE salon operators.</h1>
            <p>
              Glam Door unifies discovery, booking, WhatsApp, reviews and loyalty into one operating
              system — flat fee, bilingual, VAT-aware, and ready for controlled pilot rollout.
            </p>
          </FadeIn>
        </div>
      </header>

      <section className="section--tight">
        <div className="container platform-split">
          <FadeIn>
            <span className="eyebrow">Command view</span>
            <h2 className="display--md">Designed for operators, not vanity dashboards.</h2>
            <p className="lede" style={{ marginTop: '1rem' }}>
              Every week, owners get one recommended action grounded in bookings, repeat rate,
              no-shows and review momentum.
            </p>
          </FadeIn>
          <FadeIn delay={0.1}>
            <PlatformConsole />
          </FadeIn>
        </div>
      </section>

      <section className="section--tight">
        <div className="container">
          {blocks.map((block) => (
            <FadeIn key={block.title}>
              <article className={`product-block ${block.reverse ? 'product-block--reverse' : ''}`}>
                <div className="product-block__media">
                  <img src={block.image} alt="" loading="lazy" />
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
            <span className="eyebrow">Package matrix</span>
            <h2 className="display--md">What finance and ops can plan around.</h2>
          </FadeIn>

          <FadeIn>
            <div className="matrix" role="table" aria-label="Capability matrix">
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

      <section className="section--tight cta-band">
        <div className="container cta-band__inner">
          <FadeIn>
            <span className="eyebrow">Next step</span>
            <h2 className="display--md">Align commercial terms with your rollout plan.</h2>
          </FadeIn>
          <FadeIn delay={0.08}>
            <div className="btn-row" style={{ marginTop: 0 }}>
              <Link to="/pricing" className="btn btn--primary">
                View pricing
              </Link>
              <Link to="/pilot" className="btn btn--ghost">
                Start pilot
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
