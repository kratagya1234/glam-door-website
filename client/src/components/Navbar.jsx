import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

const links = [
  { to: '/product', label: 'Platform' },
  { to: '/pricing', label: 'Pricing' },
  { to: '/pilot', label: 'Enterprise pilot' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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
      <header className={`nav ${scrolled || open ? 'nav--scrolled' : ''}`}>
        <div className="nav__bar">
          <div className="nav__inner">
            <Link to="/" className="brand" onClick={close} aria-label="Glam Door home">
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
              <Link to="/contact" className="btn btn--ghost btn--sm nav__brief">
                Request briefing
              </Link>
              <Link to="/pilot" className="btn btn--primary btn--sm nav__cta">
                Start pilot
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
        <Link to="/contact" className="btn btn--ghost" onClick={close} style={{ width: 'fit-content' }}>
          Request briefing
        </Link>
        <Link to="/pilot" className="btn btn--primary" onClick={close} style={{ width: 'fit-content' }}>
          Start pilot
        </Link>
      </div>
    </>
  );
}
