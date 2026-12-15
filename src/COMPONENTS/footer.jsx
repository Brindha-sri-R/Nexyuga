import { ChevronRightIcon } from './icons';
import './footer.css';

const FOOTER_COLUMNS = [
  {
    title: 'Product',
    links: [
      'NEX-Touch Tablet',
      'NEX-Slate Digital',
      'Braille Audio Engine',
      'Tactile Display',
      'Assistive Sandbox',
    ],
  },
  {
    title: 'Developers',
    links: [
      'Documentation',
      'API Reference',
      'SDKs & Tools',
      'Hardware Standards',
      'GitHub',
    ],
  },
  {
    title: 'Company',
    links: ['About Us', 'Careers', 'Blog', 'Press Kit', 'Contact'],
  },
  {
    title: 'Resources',
    links: ['Help Center', 'Community', 'Security', 'Status', 'FAQ'],
  },
  {
    title: 'Legal',
    links: [
      'Terms of Service',
      'Privacy Policy',
      'Cookie Policy',
      'Risk Disclosure',
      'Compliance',
    ],
  },
];

const FOOTER_ROUTE_MAP = {
  'NEX-Touch Tablet': 'products',
  'NEX-Slate Digital': 'products',
  'Braille Audio Engine': 'products',
  'Tactile Display': 'products',
  'Assistive Sandbox': 'product-2',
  'About Us': 'our-journey',
  Careers: 'careers',
  Blog: 'events',
  'Press Kit': 'events',
  Contact: 'careers',
  Community: 'events',
};

export default function Footer({ onNavigate }) {
  return (
    <footer className="footer" id="footer-cta">
      <div className="container footer__inner">
        <div className="footer__top">
          <div className="footer__lead">
            <h2 className="footer__heading">
              See how accessible learning looks like
            </h2>
            <p className="footer__sub">
              Creating secure, scalable, and inclusive assistive infrastructure
              for the future of universal education.
            </p>
          </div>

          <a
            href="#careers"
            className="footer__cta"
            onClick={(e) => {
              if (onNavigate) {
                e.preventDefault();
                onNavigate('careers');
              }
            }}
          >
            <span className="footer__cta-icon" aria-hidden="true">
              <ChevronRightIcon size={14} color="#111111" />
            </span>
            <span>Join With Us</span>
          </a>
        </div>

        <div className="footer__divider-dark" />

        <div className="footer__grid">
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="footer__col-title">{col.title}</h3>
              <ul className="footer__list">
                {col.links.map((label) => (
                  <li key={label}>
                    <a
                      href={`#${label.toLowerCase().replace(/\s+/g, '-')}`}
                      className="footer__link"
                      onClick={(e) => {
                        const target = FOOTER_ROUTE_MAP[label];
                        if (target && onNavigate) {
                          e.preventDefault();
                          onNavigate(target);
                        }
                      }}
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer__divider-light" />

        <div className="footer__bottom">
          <p>© 2026 Nexyuga. All rights reserved.</p>
          <p>
            Empowering the accessible future through innovation, security, and
            accessibility.
          </p>
        </div>
      </div>
    </footer>
  );
}
