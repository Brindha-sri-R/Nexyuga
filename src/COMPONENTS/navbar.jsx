import { useState } from 'react';
import { ASSETS } from '../DATA/assets';
import { CloseIcon, MenuIcon } from './icons';
import './navbar.css';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', target: 'home' },
  { id: 'our-journey', label: 'Our Journey', target: 'our-journey' },
  { id: 'products', label: 'Products', target: 'products' },
  { id: 'events', label: 'Events', target: 'events' },
  { id: 'careers', label: 'Careers', target: 'careers' },
];

export default function Navbar({ activePage, onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  const ctaLabel =
    activePage === 'events' || activePage === 'careers'
      ? 'Partner With Us'
      : 'Join with us';

  const handleSelect = (item) => {
    onNavigate(item.target);
    setMenuOpen(false);
  };

  return (
    <header className="navbar-wrap">
      <nav
        className={`navbar ${activePage === 'careers' ? 'navbar--dark' : ''}`}
        aria-label="Main navigation"
      >
        <a
          href={`#${activePage}`}
          className="navbar__logo"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('our-journey');
          }}
        >
          {!logoError ? (
            <img
              src={ASSETS.brand.nexyugaLogo}
              alt="Nexyuga"
              style={{ height: 36, width: 'auto', objectFit: 'contain' }}
              onError={() => setLogoError(true)}
            />
          ) : (
            <>
              <span className="navbar__logo-mark" aria-hidden="true">
                N
              </span>
              <span>NEXYUGA</span>
            </>
          )}
        </a>

        <div className="navbar__pill">
          {NAV_ITEMS.map((item) => {
            const isActive = item.id === activePage;
            return (
              <button
                key={item.id}
                type="button"
                className={`navbar__link ${isActive ? 'navbar__link--active' : ''}`}
                onClick={() => handleSelect(item)}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <a
          href="#footer-cta"
          className={`navbar__cta navbar__cta--desktop ${
            activePage === 'events' ? 'navbar__cta--glass' : ''
          }`}
        >
          {ctaLabel}
        </a>

        <button
          type="button"
          className="navbar__toggle"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </nav>

      {menuOpen && (
        <div className="navbar__mobile">
          {NAV_ITEMS.map((item) => {
            const isActive = item.id === activePage;
            return (
              <button
                key={item.id}
                type="button"
                className={`navbar__mobile-link ${
                  isActive ? 'navbar__mobile-link--active' : ''
                }`}
                onClick={() => handleSelect(item)}
              >
                {item.label}
              </button>
            );
          })}
          <a
            href="#footer-cta"
            className="navbar__cta"
            onClick={() => setMenuOpen(false)}
          >
            {ctaLabel}
          </a>
        </div>
      )}
    </header>
  );
}
