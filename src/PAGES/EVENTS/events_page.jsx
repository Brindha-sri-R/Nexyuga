import ActionButton from '../../COMPONENTS/action_button';
import {
  BookOpenIcon,
  BrailleIcon,
  CalendarIcon,
  CompassIcon,
  HandshakeIcon,
  HeadphonesIcon,
  StarburstDecor,
} from '../../COMPONENTS/icons';
import Marquee from '../../COMPONENTS/marquee';
import PillBadge from '../../COMPONENTS/pill_badge';
import SmartImage from '../../COMPONENTS/smart_image';
import { ASSETS } from '../../DATA/assets';
import {
  CARNIVAL_GALLERY,
  GLIMPSE_PHOTOS,
  IMPACT_PILLARS,
  SPONSORS,
  VITHARA_FEATURES,
  VYUGA_STATS,
} from '../../DATA/events_data';
import './events_page.css';

const VITHARA_ICONS = {
  tactile: BookOpenIcon,
  braille: BrailleIcon,
  audio: HeadphonesIcon,
  independent: CompassIcon,
};

export default function EventsPage({ onNavigate }) {
  const heroImages = [...ASSETS.events.heroStrip, ...ASSETS.events.heroStrip];

  return (
    <div className="reveal">
      {/* Hero */}
      <section className="events-hero">
        <div className="events-hero__bg-strip" aria-hidden="true">
          <div className="events-hero__bg-track">
            {heroImages.map((src, idx) => (
              <div className="events-hero__bg-track-item" key={`${src}-${idx}`}>
                <SmartImage src={src} alt="" loading="eager" />
              </div>
            ))}
          </div>
        </div>
        <div className="events-hero__overlay" aria-hidden="true" />

        <div className="events-hero__content">
          <div className="events-hero__logo-box">
            <SmartImage
              src={ASSETS.brand.vyugaLogo}
              alt="VYUGA logo"
              loading="eager"
              fallbackLabel="Add /images/vyuga-logo.png"
            />
          </div>
          <h1 className="events-hero__title">
            Where Every Ability
            <br />
            Finds Its Stage.
          </h1>
          <p className="events-hero__desc">
            VYUGA gathered people with disabilities, creators, learners and
            communities to recognise talents, promote inclusive innovation and
            open doors to opportunities that create lasting impact today.
          </p>
          <ActionButton
            label="Explore the Journey"
            variant="green"
            href="#ability-carnival"
          />
        </div>
      </section>

      {/* Marquee */}
      <Marquee />

      {/* The Ability Carnival */}
      <section className="events-section" id="ability-carnival">
        <div className="container">
          <PillBadge
            label="The Ability Carnival"
            icon={
              <div style={{ width: 68, height: 20, borderRadius: 4, overflow: 'hidden' }}>
                <SmartImage
                  src={ASSETS.brand.vyugaBadgeMini}
                  alt=""
                  fallbackLabel="VYUGA"
                />
              </div>
            }
          />

          <div className="section-split">
            <h2 className="section-split__title">
              Talent Exists Everywhere.
              <br />
              Opportunities Should Too.
            </h2>
            <p className="section-split__desc">
              Vyuga brought people together to celebrate talent, share ideas, and
              create inclusive opportunities.
            </p>
          </div>

          <div className="carnival-gallery">
            {CARNIVAL_GALLERY.map((item) => (
              <div className="carnival-gallery__item" key={item.id}>
                <SmartImage
                  src={item.src}
                  alt={item.alt}
                  fallbackLabel={item.src}
                />
              </div>
            ))}
          </div>

          <div className="stats-bar" aria-label="Vyuga event impact statistics">
            {VYUGA_STATS.map((stat) => (
              <div className="stats-bar__item" key={stat.label}>
                <span className="stats-bar__value">{stat.value}</span>
                <span className="stats-bar__label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Sponsors */}
      <section className="events-section">
        <div className="container sponsors-wrap">
          <div className="sponsors-top-bars" aria-hidden="true">
            <span className="sponsors-top-bars__sm" />
            <span className="sponsors-top-bars__lg" />
          </div>

          <div className="sponsors-bottom-star" aria-hidden="true">
            <StarburstDecor size={72} color="#164021" />
          </div>

          <div className="sponsors-card">
            <div className="sponsors-card__blob" aria-hidden="true" />
            <div className="sponsors-card__lead">
              <div className="sponsors-card__date">
                <CalendarIcon size={16} color="#2E5E3B" />
                <span>25.06.2026</span>
              </div>
              <div className="sponsors-card__heading-row">
                <span className="sponsors-card__brand">VYUGA</span>
                <h2 className="sponsors-card__title">Ability Carnival &apos;26</h2>
              </div>
              <p className="sponsors-card__sub">
                We extend our heartfelt gratitude to our sponsors for supporting
                Vyuga and making this celebration of talent and inclusion
                possible.
              </p>
            </div>

            <div className="sponsors-card__right">
              <ActionButton
                label="Our Sponsors"
                variant="white"
                icon={<HandshakeIcon size={16} color="#FEFEFE" />}
                onClick={() => onNavigate('our-journey')}
              />
              <div className="sponsors-card__logos">
                {SPONSORS.map((sponsor) => (
                  <div className="sponsors-card__logo-circle" key={sponsor.id}>
                    <SmartImage
                      src={sponsor.src}
                      alt={sponsor.alt}
                      fallbackLabel={sponsor.alt}
                    />
                  </div>
                ))}
              </div>
            </div>

            <svg
              className="sponsors-card__wave"
              viewBox="0 0 800 60"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M0,60 L0,46 C22,38 42,36 62,42 C88,20 116,10 150,14 C178,17 196,28 214,34 C244,18 272,16 300,22 C326,27 344,35 362,38 C394,26 424,22 456,28 C482,33 502,41 522,46 C554,24 584,18 614,22 C638,25 654,35 670,42 C698,24 726,20 752,26 C774,31 788,42 800,52 L800,60 Z"
                fill="var(--bg-page, #fdfdfd)"
              />
            </svg>
          </div>
        </div>
      </section>

      {/* A Step Towards Inclusion / Introduced Vithara */}
      <section className="events-section vithara-section">
        <svg
          className="vithara-wave-svg"
          viewBox="0 0 1080 340"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M-10,165 C150,115 310,145 480,195 C660,248 840,290 1090,325"
            stroke="#2E5E3B"
            strokeWidth="2.6"
          />
        </svg>
        <div className="container vithara-section__inner">
          <div className="vithara-grid">
            <div className="vithara-grid__content">
              <PillBadge label="A Step Towards Inclusion" />
              <h2 className="vithara-grid__title">
                A New Chapter in Accessible Education.
              </h2>
              <p className="vithara-grid__serif">Introduced Vithara.</p>
              <p className="vithara-grid__desc">
                Without accessible learning resources, visually impaired children
                struggle to learn independently.
              </p>
              <ActionButton
                label="Explore Vithara"
                variant="green"
                onClick={() => onNavigate('our-journey')}
              />
            </div>

            <div className="vithara-grid__visual-wrap">
              <div className="vithara-grid__visual">
                <SmartImage
                  src={ASSETS.events.vitharaPreview}
                  alt="Vithara accessible learning preview"
                  fallbackLabel="Add /images/vithara-preview.jpg"
                />
              </div>
              <svg
                className="vithara-book"
                viewBox="0 0 150 130"
                fill="none"
                aria-hidden="true"
              >
                <g transform="rotate(-22 75 65)">
                  <path
                    d="M14 20 L48 16 L48 106 L14 102 Z"
                    fill="#D4D4D4"
                    stroke="#111111"
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M48 16 L114 26 L114 114 L48 106 Z"
                    fill="#E5E5E5"
                    stroke="#111111"
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                  />
                  <line
                    x1="48"
                    y1="16"
                    x2="48"
                    y2="106"
                    stroke="#9CA3AF"
                    strokeWidth="2"
                  />
                </g>
              </svg>
            </div>
          </div>

          <div className="vithara-features-row">
            <div className="vithara-features">
              {VITHARA_FEATURES.map((feat) => {
                const IconComp = VITHARA_ICONS[feat.id] || BookOpenIcon;
                return (
                  <div className="vithara-feature-card" key={feat.id}>
                    <div className="vithara-feature-card__icon" aria-hidden="true">
                      <IconComp size={22} color="#2E5E3B" />
                    </div>
                    <div>
                      <h3 className="vithara-feature-card__title">{feat.title}</h3>
                      <p className="vithara-feature-card__desc">{feat.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="vithara-features-decor" aria-hidden="true">
              <svg width="64" height="136" viewBox="0 0 64 136" fill="none">
                <path
                  d="M28 4 H58 V36 C58 52 46 62 30 62 V45 C36 45 40 41 40 34 H28 V4 Z"
                  fill="#164021"
                />
                <path
                  d="M38 132 H8 V100 C8 84 20 74 36 74 V91 C30 91 26 95 26 102 H38 V132 Z"
                  fill="#2E5E3B"
                />
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* Voices of Experience */}
      <section className="events-section">
        <div className="container voices-grid">
          <div className="voices-grid__content">
            <PillBadge label="Voices of Experience" />
            <h2 className="voices-grid__title">
              Not Just Introduced.
              <br />
              Experienced. Explored. Reviewed.
            </h2>
            <p className="voices-grid__desc">
              Vithara reached specially-abled learners, helping Nexyuga shape
              more inclusive learning through real experiences and feedback.
            </p>

            <blockquote className="testimonial-card">
              <span className="testimonial-card__quote-mark" aria-hidden="true">
                “
              </span>
              <div className="testimonial-card__author">
                <div className="testimonial-card__avatar">
                  <SmartImage
                    src={ASSETS.events.testimonialAvatar}
                    alt="Librarian at Chetna Trust"
                    fallbackLabel="CT"
                  />
                </div>
                <div>
                  <div className="testimonial-card__role">Librarian</div>
                  <div className="testimonial-card__org">Chetna Trust</div>
                </div>
              </div>
              <p className="testimonial-card__quote">
                “As a librarian, I’m amazed, these tactile books make reading
                more inclusive and joyful for all learners, it will help our
                children a lot”
              </p>
            </blockquote>
          </div>

          <div className="voices-grid__visual">
            <img
              src={ASSETS.events.voicesCurve}
              alt=""
              className="voices-grid__curve-img"
              aria-hidden="true"
            />
            <div className="voices-grid__photo-card">
              <SmartImage
                src={ASSETS.events.voicesFeature}
                alt="Learners exploring Vithara"
                fallbackLabel="Add /images/voices-feature.jpg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* A Glimpse of Vyuga */}
      <section className="events-section">
        <div className="container">
          <div className="glimpse-header">
            <PillBadge label="A Glimpse of Vyuga" />
          </div>

          <div className="glimpse-bento">
            {GLIMPSE_PHOTOS.map((photo, idx) => {
              const spanClass =
                idx === 0
                  ? 'glimpse-bento__item--tall'
                  : idx === 4
                    ? 'glimpse-bento__item--wide'
                    : '';
              return (
                <div
                  key={photo.id}
                  className={`glimpse-bento__item ${spanClass}`}
                >
                  <SmartImage
                    src={photo.src}
                    alt={photo.alt}
                    fallbackLabel={photo.src}
                  />
                </div>
              );
            })}

            <div className="glimpse-bento__watermark" aria-hidden="true">
              <SmartImage
                src={ASSETS.brand.vyugaWatermark}
                alt=""
                fallbackLabel=""
              />
            </div>
          </div>
        </div>
      </section>

      {/* The Impact Ahead */}
      <section className="events-section">
        <div className="container impact-ahead">
          <PillBadge label="The Impact Ahead" />
          <h2 className="impact-ahead__title">
            The Event Ended.
            <br />
            The Purpose Continues.
          </h2>
          <p className="impact-ahead__sub">
            VYUGA went beyond bringing people together—it created lasting
            opportunities for inclusion, innovation, and recognition of
            specially-abled individuals.
          </p>

          <div className="impact-cards">
            {IMPACT_PILLARS.map((pillar) => (
              <article className="impact-card" key={pillar.id}>
                <div className="impact-card__head">
                  <span aria-hidden="true">✦</span>
                  <h3>{pillar.title}</h3>
                </div>
                <p className="impact-card__desc">{pillar.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
