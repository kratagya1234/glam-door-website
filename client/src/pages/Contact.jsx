import FadeIn from '../components/FadeIn';
import ContactForm from '../components/ContactForm';

export default function Contact() {
  return (
    <>
      <header className="page-hero">
        <div className="container">
          <FadeIn>
            <span className="eyebrow">Company</span>
            <h1>Beauty at your doorstep. Business growth at your fingertips.</h1>
            <p>
              GlamDoor is building an AI-powered beauty marketplace and growth platform for the UAE —
              connecting customers, salons, independents and home-service professionals.
            </p>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="about-stats">
              <article>
                <strong>~US$5B</strong>
                <p>UAE home-services market context (CY2024 estimate).</p>
              </article>
              <article>
                <strong>33%</strong>
                <p>Beauty & wellness share of that home-services market.</p>
              </article>
              <article>
                <strong>100 / 20</strong>
                <p>Pilot validation goal — customers / professionals in one Dubai area.</p>
              </article>
            </div>
          </FadeIn>
        </div>
      </header>

      <section className="section section--tight section--white">
        <div className="container form-shell">
          <FadeIn>
            <span className="eyebrow">Briefing desk</span>
            <h2 className="display--md">Partnerships, professionals, investors, press.</h2>
            <p className="lede" style={{ marginTop: '0.85rem' }}>
              Tell us who you are. For salon or professional onboarding, the Dubai Pilot form is the
              fastest path.
            </p>
            <ul className="checklist" style={{ marginTop: '1.25rem' }}>
              <li>hello@glamdoor.ae</li>
              <li>Primary launch focus: Dubai, then UAE expansion</li>
              <li>Web-first MVP — marketplace + Pro + WhatsApp</li>
            </ul>
          </FadeIn>
          <FadeIn delay={0.1}>
            <ContactForm />
          </FadeIn>
        </div>
      </section>
    </>
  );
}
