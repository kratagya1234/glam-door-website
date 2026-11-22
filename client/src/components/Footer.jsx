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
            Beauty at your doorstep. Business growth at your fingertips — marketplace, Pro SaaS and
            AI marketing for the UAE beauty ecosystem.
          </p>
          <div className="footer__chips">
            <span>Marketplace</span>
            <span>GlamDoor Pro</span>
            <span>AI Marketing</span>
          </div>
        </div>

        <div>
          <h4>Platform</h4>
          <ul>
            <li>
              <Link to="/product">Capabilities</Link>
            </li>
            <li>
              <Link to="/pricing">Commercial model</Link>
            </li>
            <li>
              <Link to="/pilot">Dubai pilot</Link>
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>
          </ul>
        </div>

        <div>
          <h4>For professionals</h4>
          <ul>
            <li>
              <span className="muted">Bookings & CRM</span>
            </li>
            <li>
              <span className="muted">WhatsApp automation</span>
            </li>
            <li>
              <span className="muted">Mini websites</span>
            </li>
            <li>
              <span className="muted">AI retention campaigns</span>
            </li>
          </ul>
        </div>

        <div>
          <h4>UAE-ready</h4>
          <ul>
            <li>
              <span className="muted">Arabic · English</span>
            </li>
            <li>
              <span className="muted">AED · WhatsApp</span>
            </li>
            <li>
              <span className="muted">PDPL · verification</span>
            </li>
            <li>
              <a href="mailto:hello@glamdoor.ae">hello@glamdoor.ae</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container footer__bottom">
        <span>© {new Date().getFullYear()} GlamDoor. All rights reserved.</span>
        <span>Don’t build another Fresha — build the growth engine.</span>
      </div>
    </footer>
  );
}
