import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid footer__grid--enterprise">
        <div>
          <div className="footer__brand">
            <img className="footer__logo" src="/logo-dark.png" alt="glamdoor" width="200" height="52" />
          </div>
          <p className="muted" style={{ maxWidth: '28rem', fontWeight: 300 }}>
            Beauty at your door step — enterprise salon & wellness software for the UAE. Booking,
            retention, compliance and growth on a predictable flat fee.
          </p>
          <div className="footer__chips">
            <span>PDPL-aware</span>
            <span>VAT-ready</span>
            <span>WhatsApp Business</span>
          </div>
        </div>

        <div>
          <h4>Platform</h4>
          <ul>
            <li>
              <Link to="/product">Capabilities</Link>
            </li>
            <li>
              <Link to="/pricing">Commercial packages</Link>
            </li>
            <li>
              <Link to="/pilot">90-day enterprise pilot</Link>
            </li>
            <li>
              <Link to="/contact">Partnerships</Link>
            </li>
          </ul>
        </div>

        <div>
          <h4>Governance</h4>
          <ul>
            <li>
              <span className="muted">UAE PDPL consent logging</span>
            </li>
            <li>
              <span className="muted">Role-based access & audit</span>
            </li>
            <li>
              <span className="muted">Tax invoices · TRN · AED</span>
            </li>
            <li>
              <span className="muted">Google review policy-safe</span>
            </li>
          </ul>
        </div>

        <div>
          <h4>Contact</h4>
          <ul>
            <li>
              <a href="mailto:hello@glamdoor.ae">hello@glamdoor.ae</a>
            </li>
            <li>
              <span className="muted">Dubai · Sharjah · Abu Dhabi</span>
            </li>
            <li>
              <span className="muted">B2B onboarding desks</span>
            </li>
            <li>
              <Link to="/pilot">Apply for pilot access</Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="container footer__bottom">
        <span>© {new Date().getFullYear()} Glam Door. All rights reserved.</span>
        <span>Confidential pilot materials available under NDA on request.</span>
      </div>
    </footer>
  );
}
