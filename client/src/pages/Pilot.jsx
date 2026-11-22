import FadeIn from '../components/FadeIn';
import LeadForm from '../components/LeadForm';

const phases = [
  {
    title: 'Days 1–30 · Onboard',
    items: ['12 salons in Dubai & Sharjah', 'Secure client migration', 'Google profile linking', 'Booking pages & WhatsApp opt-in'],
  },
  {
    title: 'Days 31–60 · Activate',
    items: ['Reminders & review requests', 'Rebooking and win-back', 'Waitlist & QR acquisition', 'Salon passport stamps'],
  },
  {
    title: 'Days 61–90 · Convert',
    items: ['Day-0 baseline comparison', 'Weekly owner action list', 'Executive salon reports', 'Paid conversion offers'],
  },
];

const measures = [
  'New customers',
  'Booking conversion',
  'Repeat bookings',
  'Google reviews gained',
  'Slots recovered',
  'Revenue vs baseline',
  'Cost per new customer',
  'Paid conversion',
];

export default function Pilot() {
  return (
    <>
      <header className="page-hero">
        <div className="container">
          <FadeIn>
            <span className="eyebrow">Enterprise pilot</span>
            <h1>A controlled 90-day proof with executive governance.</h1>
            <p>
              Twelve salons. Three phases. Eight KPIs. Success bar: 6 of 12 convert to paid — with
              targets agreed at day 0 and reported weekly to owners.
            </p>
          </FadeIn>
        </div>
      </header>

      <section className="section--tight">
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
                  <span>Tracked from day 0 through day 90</span>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="section uae-band">
        <div className="container form-shell">
          <FadeIn>
            <span className="eyebrow">Pilot application</span>
            <h2 className="display--md">Join the founding operator cohort.</h2>
            <p className="lede" style={{ marginTop: '0.85rem' }}>
              Shortlist is open for independents and small groups prepared to migrate clients and run
              WhatsApp-first retention under a measured pilot protocol.
            </p>
            <p className="muted" style={{ marginTop: '1.25rem', fontWeight: 300 }}>
              NDA-backed briefing packs available for multi-branch groups via Contact.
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
