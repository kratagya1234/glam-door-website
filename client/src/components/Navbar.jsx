import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

const links = [
  { to: '/product', label: 'Platform' },
  { to: '/pricing', label: 'Pricing' },
  { to: '/pilot', label: 'Dubai pilot' },
  { to: '/contact', label: 'About' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const close = () => setOpen(false);

  return (
    <>
      <div className="announce">
        AI Beauty Concierge · WhatsApp booking · Pro growth tools
        <Link to="/contact">Talk to GlamDoor</Link>
      </div>

      <header className="nav">
        <div className="nav__bar">
          <div className="nav__inner">
            <Link to="/" className="brand" onClick={close} aria-label="GlamDoor home">
              <img className="brand__logo" src="/logo-dark.png" alt="glamdoor" width="180" height="48" />
            </Link>

            <nav className="nav__links" aria-label="Primary">
              {links.map((l) => (
                <NavLink key={l.to} to={l.to} className={({ isActive }) => (isActive ? 'active' : undefined)}>
                  {l.label}
                </NavLink>
              ))}
            </nav>

            <div className="nav__actions">
              <span className="nav__locale" aria-hidden="true">
                EN · AR
              </span>
              <Link to="/contact" className="btn btn--ghost btn--sm">
                Login
              </Link>
              <Link to="/pilot" className="btn btn--primary btn--sm">
                Book a free demo
              </Link>
            </div>

            <button
              type="button"
              className={`nav__toggle ${open ? 'is-open' : ''}`}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              <span />
            </button>
          </div>
        </div>
      </header>

      <div className={`nav__drawer ${open ? 'is-open' : ''}`} aria-hidden={!open}>
        {links.map((l) => (
          <Link key={l.to} to={l.to} onClick={close}>
            {l.label}
          </Link>
        ))}
        <Link to="/pilot" className="btn btn--primary" onClick={close} style={{ width: 'fit-content' }}>
          Book a free demo
        </Link>
      </div>
    </>
  );
}
