import ActionButton from '../../COMPONENTS/action_button';
import {
  CompassIcon,
  HandshakeIcon,
  PeopleGroupIcon,
} from '../../COMPONENTS/icons';
import Marquee from '../../COMPONENTS/marquee';
import PillBadge from '../../COMPONENTS/pill_badge';
import ScrollReveal from '../../COMPONENTS/scroll_reveal';
import SmartImage from '../../COMPONENTS/smart_image';
import './products_page.css';

const KNOTNEX_FEATURES = [
  {
    title: 'Connect',
    desc: 'Build meaningful connections with people, families, and supportive communities.',
  },
  {
    title: 'Share',
    desc: 'Showcase your talents, stories, and everyday achievements.',
  },
  {
    title: 'Discover',
    desc: 'Find inclusive events, career roles, and government schemes in one place.',
  },
];

export default function ProductTwoPage({ onNavigate }) {
  return (
    <div className="reveal">
      {/* Hero */}
      <section className="vithara-hero">
        <div className="container">
          <div className="vithara-hero__grid">
            <div className="vithara-hero__content">
              <PillBadge label="NEXYUGA PRODUCT · KNOTNEX" />
              <h1 className="vithara-hero__title">
                Your Ability. Your Voice.
                <span className="vithara-hero__italic">
                  Your Opportunities.
                </span>
              </h1>
              <p className="vithara-hero__desc">
                A space to connect with people, showcase your talents, discover
                opportunities, and be part of an inclusive community.
              </p>
              <div className="vithara-hero__actions">
                <ActionButton
                  label="Explore KnotNex"
                  variant="green"
                  href="#knotnex-about"
                />
                <a href="#footer-cta" className="btn-outline-pill">
                  Join the Community
                </a>
              </div>
              <span className="vithara-hero__caption">
                Connect · Share · Discover
              </span>
            </div>

            <div className="vithara-hero__media-wrap">
              <div className="vithara-hero__media">
                <SmartImage
                  src="/images/knotnex/hero-app-phone.png"
                  alt="KnotNex inclusive community mobile app"
                  loading="eager"
                  fallbackLabel="KnotNex App Preview"
                />
              </div>
              <div className="vithara-hero__media-meta">
                <span>Inclusive Community Platform</span>
                <span>02 / 02</span>
              </div>
            </div>
          </div>

          <div className="vithara-pillars">
            <div className="vithara-pillar">
              <span className="vithara-pillar__icon" aria-hidden="true">
                <PeopleGroupIcon size={20} color="#2E5E3B" />
              </span>
              <h2 className="vithara-pillar__title">Connect</h2>
              <p className="vithara-pillar__desc">Build supportive networks</p>
            </div>
            <div className="vithara-pillar">
              <span className="vithara-pillar__icon" aria-hidden="true">
                <CompassIcon size={20} color="#2E5E3B" />
              </span>
              <h2 className="vithara-pillar__title">Share</h2>
              <p className="vithara-pillar__desc">Showcase your talents</p>
            </div>
            <div className="vithara-pillar">
              <span className="vithara-pillar__icon" aria-hidden="true">
                <HandshakeIcon size={20} color="#2E5E3B" />
              </span>
              <h2 className="vithara-pillar__title">Discover</h2>
              <p className="vithara-pillar__desc">Explore opportunities</p>
            </div>
          </div>
        </div>
      </section>

      <Marquee />

      {/* About KnotNex */}
      <section className="vithara-section" id="knotnex-about">
        <div className="container">
          <div className="vithara-demo-head">
            <div className="vithara-demo-head__left">
              <h2 className="vithara-demo-head__title">
                More Than a Platform. A Place to Belong.
              </h2>
              <p className="vithara-demo-head__sub">
                KnotNex brings individuals, families, organisations, and
                communities together to create meaningful connections and equal
                opportunities.
              </p>
            </div>

            <div className="vithara-demo-head__right">
              <ActionButton
                label="Explore Vithara"
                variant="green"
                onClick={() => onNavigate('products')}
              />
            </div>
          </div>

          <div className="vithara-pillars" style={{ marginTop: 40 }}>
            {KNOTNEX_FEATURES.map((feat) => (
              <ScrollReveal key={feat.title} className="vithara-pillar" variant="up">
                <h3 className="vithara-pillar__title">{feat.title}</h3>
                <p className="vithara-pillar__desc">{feat.desc}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
