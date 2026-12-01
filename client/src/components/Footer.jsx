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
            AI marketing for UAE beauty businesses.
          </p>
          <div className="footer__chips">
            <span>Built for UAE</span>
            <span>WhatsApp-first</span>
            <span>AI growth</span>
          </div>
        </div>

        <div>
          <h4>Product</h4>
          <ul>
            <li>
              <Link to="/product">Platform</Link>
            </li>
            <li>
              <Link to="/pricing">Pricing</Link>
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
          <h4>For businesses</h4>
          <ul>
            <li>
              <span className="muted">Salons & spas</span>
            </li>
            <li>
              <span className="muted">Barber shops</span>
            </li>
            <li>
              <span className="muted">Home beauty pros</span>
            </li>
            <li>
              <span className="muted">Aesthetic clinics</span>
            </li>
          </ul>
        </div>

        <div>
          <h4>Talk to us</h4>
          <ul>
            <li>
              <a href="mailto:hello@glamdoor.ae">hello@glamdoor.ae</a>
            </li>
            <li>
              <span className="muted">Dubai · UAE</span>
            </li>
            <li>
              <Link to="/pilot">Book a free demo</Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="container footer__bottom">
        <span>© {new Date().getFullYear()} GlamDoor. All rights reserved.</span>
        <span>More than a booking calendar — a beauty growth engine.</span>
      </div>
    </footer>
  );
}
