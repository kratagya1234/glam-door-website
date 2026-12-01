import FadeIn from '../components/FadeIn';
import LeadForm from '../components/LeadForm';

const phases = [
  {
    title: 'Days 1–30 · Design',
    items: [
      'Interview customers & professionals',
      'Finalize MVP requirements',
      'Design booking + Pro dashboard',
      'Pick 2–4 services in one Dubai area',
    ],
  },
  {
    title: 'Days 31–65 · Build',
    items: [
      'Marketplace + professional accounts',
      'Admin approval & payments',
      'WhatsApp notifications',
      'Verification & compliance checks',
    ],
  },
  {
    title: 'Days 66–90 · Launch',
    items: [
      'Test with real salons & home pros',
      'Launch concentrated Dubai zone',
      'Measure repeats & earnings lift',
      'Target: 100 customers · 20 professionals',
    ],
  },
];

const measures = [
  'Bookings completed',
  'Repeat booking rate',
  'Professional activation',
  'WhatsApp confirmation rate',
  'Average commission / booking',
  'Pro subscription conversion',
  'Review submission rate',
  'Rebooking campaign lift',
];

export default function Pilot() {
  return (
    <>
      <header className="page-hero">
        <div className="container">
          <FadeIn>
            <span className="eyebrow">Dubai pilot</span>
            <h1>Web-first MVP. One area. Prove the growth engine.</h1>
            <p>
              Launch Marketplace + basic Pro dashboard + WhatsApp — not three native apps on day one.
              Start concentrated, then expand after repeat bookings are real.
            </p>
          </FadeIn>
        </div>
      </header>

      <section className="section section--tight section--white">
        <div className="container">
          <div className="feature-strip">
            {phases.map((phase, i) => (
              <FadeIn key={phase.title} delay={i * 0.08}>
                <article>
                  <h3>{phase.title}</h3>
                  <ul className="checklist" style={{ marginTop: '1rem' }}>
                    {phase.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>
              </FadeIn>
            ))}
          </div>

          <FadeIn>
            <div className="pilot-metrics">
              {measures.map((m) => (
                <div key={m}>
                  <strong>{m}</strong>
                  <span>Tracked through the 90-day pilot</span>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="section uae-band">
        <div className="container form-shell">
          <FadeIn>
            <span className="eyebrow">Apply</span>
            <h2 className="display--md">Join as a founding professional or salon.</h2>
            <p className="lede" style={{ marginTop: '0.85rem' }}>
              Open to independents, home beauty professionals and salons ready to verify services,
              publish menus and run WhatsApp-first bookings in Dubai.
            </p>
          </FadeIn>
          <FadeIn delay={0.1}>
            <LeadForm source="pilot" submitLabel="Submit pilot application" />
          </FadeIn>
        </div>
      </section>
    </>
  );
}
