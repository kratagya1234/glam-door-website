import FadeIn from '../components/FadeIn';
import ContactForm from '../components/ContactForm';

export default function Contact() {
  return (
    <>
      <header className="page-hero">
        <div className="container">
          <FadeIn>
            <span className="eyebrow">Company</span>
            <h1>Enterprise salon infrastructure for the UAE.</h1>
            <p>
              Glam Door helps beauty and wellness operators win and keep local customers — with
              bilingual product, VAT-ready invoicing, WhatsApp retention and flat-fee economics.
            </p>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="about-stats">
              <article>
                <strong>USD 11bn</strong>
                <p>UAE salon services market context (2025 estimate).</p>
              </article>
              <article>
                <strong>12 salons</strong>
                <p>Governed 90-day pilot cohort across Dubai and Sharjah.</p>
              </article>
              <article>
                <strong>~23</strong>
                <p>Locations toward operating break-even at AED 450 avg MRR.</p>
              </article>
            </div>
          </FadeIn>
        </div>
      </header>

      <section className="section--tight">
        <div className="container form-shell">
          <FadeIn>
            <span className="eyebrow">Briefing desk</span>
            <h2 className="display--md">Partnerships, procurement, or press.</h2>
            <p className="lede" style={{ marginTop: '0.85rem' }}>
              Tell us your footprint and timeline. For salon onboarding, the Enterprise Pilot form is
              the fastest path to evaluation.
            </p>
            <ul className="checklist" style={{ marginTop: '1.25rem' }}>
              <li>hello@glamdoor.ae</li>
              <li>Dubai · Sharjah · Abu Dhabi coverage</li>
              <li>NDA available for multi-branch groups</li>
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
