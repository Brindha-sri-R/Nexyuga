import { useEffect, useRef, useState } from 'react';
import ActionButton from '../../COMPONENTS/action_button';
import { gsap, prefersReducedMotion } from '../../COMPONENTS/gsap_helpers';
import {
  BookOpenIcon,
  CompassIcon,
  HeadphonesIcon,
} from '../../COMPONENTS/icons';
import Marquee from '../../COMPONENTS/marquee';
import PillBadge from '../../COMPONENTS/pill_badge';
import ScrollReveal from '../../COMPONENTS/scroll_reveal';
import SmartImage from '../../COMPONENTS/smart_image';
import { ASSETS } from '../../DATA/assets';
import './products_page.css';

const BRAILLE_LETTERS = [
  { letter: 'A', dots: [1], label: 'A is Dots 1' },
  { letter: 'B', dots: [1, 2], label: 'B is Dots 1, 2' },
  { letter: 'C', dots: [1, 4], label: 'C is Dots 1, 4' },
];

const ENV_SLIDES = [
  {
    id: 'audio-study',
    title: 'Flexible Audio Study',
    desc: 'Includes a headphone jack for private concentration.',
  },
  {
    id: 'tactile',
    title: 'Intuitive Tactile Navigation',
    desc: 'Dedicated physical buttons.',
  },
  {
    id: 'multi-subject',
    title: 'Multi-Subject Learning',
    desc: 'Book-based audio modules support.',
  },
];

function renderEnvSlideIcon(id) {
  if (id === 'audio-study') {
    return (
      <svg width="46" height="46" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <g transform="rotate(-38 24 24)">
          <rect x="20" y="6" width="8" height="10" rx="1.5" fill="#7B6A5B" />
          <rect x="22" y="2" width="4" height="5" rx="1" fill="#A69788" />
          <rect x="17" y="16" width="14" height="18" rx="3" fill="#6D5C4E" />
          <rect x="21" y="34" width="6" height="10" rx="2" fill="#8C7B6B" />
        </g>
      </svg>
    );
  }
  if (id === 'tactile') {
    return (
      <svg width="54" height="46" viewBox="0 0 56 46" fill="none" aria-hidden="true">
        <rect x="2" y="13" width="14" height="20" rx="3" fill="#7B6A5B" />
        <path d="M12 18L6.5 23L12 28V18Z" fill="#EFE7DE" />
        <path d="M22 13L34 23L22 33V13Z" fill="#7B6A5B" />
        <rect x="40" y="13" width="14" height="20" rx="3" fill="#7B6A5B" />
        <path d="M44 18L49.5 23L44 28V18Z" fill="#EFE7DE" />
      </svg>
    );
  }
  return <BookOpenIcon size={46} color="#7B6A5B" />;
}

// Standard 6-dot Braille grid order: left column (1,2,3), right column (4,5,6)
const BRAILLE_GRID_DOTS = [1, 4, 2, 5, 3, 6];

export default function ProductsPage({ onNavigate }) {
  const [letterIdx, setLetterIdx] = useState(0);
  const [slideIdx, setSlideIdx] = useState(0);
  const envSectionRef = useRef(null);

  const currentLetter = BRAILLE_LETTERS[letterIdx];

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;

    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % ENV_SLIDES.length);
    }, 4200);

    let ctx;
    if (envSectionRef.current) {
      ctx = gsap.context(() => {
        gsap.to({}, {
          scrollTrigger: {
            trigger: envSectionRef.current,
            start: 'top 70%',
            end: 'bottom 30%',
            scrub: true,
            onUpdate: (self) => {
              const nextIdx = Math.floor(self.progress * 3) % ENV_SLIDES.length;
              setSlideIdx((prev) => (prev === nextIdx ? prev : nextIdx));
            },
          },
        });
      }, envSectionRef);
    }

    return () => {
      window.clearInterval(timer);
      if (ctx) ctx.revert();
    };
  }, []);

  return (
    <div className="reveal">
      {/* Hero */}
      <section className="vithara-hero">
        <div className="container">
          <div className="vithara-hero__grid">
            <div className="vithara-hero__content">
              <PillBadge label="NEXYUGA PRODUCT · VITHARA" />
              <h1 className="vithara-hero__title">
                Learning Beyond Sight.
                <span className="vithara-hero__italic">
                  Exploring Through Touch.
                </span>
              </h1>
              <p className="vithara-hero__desc">
                Vithara combines tactile Braille and synchronized audio to make
                learning more accessible for visually impaired learners.
              </p>
              <div className="vithara-hero__actions">
                <ActionButton
                  label="Explore Vithara"
                  variant="green"
                  href="#vithara-book-demo"
                />
                <a href="#footer-cta" className="btn-outline-pill">
                  Enquire About Vithara
                </a>
              </div>
              <span className="vithara-hero__caption">
                Touch · Listen · Learn
              </span>
            </div>

            <div className="vithara-hero__media-wrap">
              <div className="vithara-hero__media">
                <SmartImage
                  src={ASSETS.products.vitharaHero}
                  alt="Braille Learning Book and Audio Device"
                  loading="eager"
                  fallbackLabel="Add /images/products_vithara_hero.svg"
                />
              </div>
              <div className="vithara-hero__media-meta">
                <span>Tactile + Audio Learning</span>
                <span>01 / 04</span>
              </div>
            </div>
          </div>

          <div className="vithara-pillars">
            <div className="vithara-pillar">
              <span className="vithara-pillar__icon" aria-hidden="true">
                <CompassIcon size={20} color="#2E5E3B" />
              </span>
              <h2 className="vithara-pillar__title">Touch</h2>
              <p className="vithara-pillar__desc">Explore tactile content</p>
            </div>
            <div className="vithara-pillar">
              <span className="vithara-pillar__icon" aria-hidden="true">
                <HeadphonesIcon size={20} color="#2E5E3B" />
              </span>
              <h2 className="vithara-pillar__title">Listen</h2>
              <p className="vithara-pillar__desc">Hear synchronized audio</p>
            </div>
            <div className="vithara-pillar">
              <span className="vithara-pillar__icon" aria-hidden="true">
                <BookOpenIcon size={20} color="#2E5E3B" />
              </span>
              <h2 className="vithara-pillar__title">Learn</h2>
              <p className="vithara-pillar__desc">Build understanding</p>
            </div>
          </div>
        </div>
      </section>

      <Marquee />

      {/* Interactive Braille Book Demo */}
      <section className="vithara-section" id="vithara-book-demo">
        <div className="container">
          <div className="vithara-demo-head">
            <div className="vithara-demo-head__left">
              <h2 className="vithara-demo-head__title">
                Turning Every Touch Into a Learning Experience.
              </h2>
              <p className="vithara-demo-head__sub">
                Explore innovative products designed to empower abilities and
                make everyday experiences more accessible.
              </p>
            </div>

            <div className="vithara-demo-head__right">
              <ActionButton
                label="Explore KnotKnex"
                variant="green"
                onClick={() => onNavigate('product-2')}
              />
              <div className="letter-switcher" aria-label="Select Braille letter">
                <button
                  type="button"
                  className="letter-switcher__btn"
                  aria-label="Previous letter"
                  onClick={() =>
                    setLetterIdx(
                      (i) => (i - 1 + BRAILLE_LETTERS.length) % BRAILLE_LETTERS.length
                    )
                  }
                >
                  ‹
                </button>
                {BRAILLE_LETTERS.map((item, idx) => (
                  <button
                    key={item.letter}
                    type="button"
                    className={`letter-switcher__btn ${
                      idx === letterIdx ? 'letter-switcher__btn--active' : ''
                    }`}
                    onClick={() => setLetterIdx(idx)}
                  >
                    {item.letter}
                  </button>
                ))}
                <button
                  type="button"
                  className="letter-switcher__btn"
                  aria-label="Next letter"
                  onClick={() =>
                    setLetterIdx((i) => (i + 1) % BRAILLE_LETTERS.length)
                  }
                >
                  ›
                </button>
              </div>
            </div>
          </div>

          <ScrollReveal className="braille-book" variant="scale">
            <SmartImage
              src={ASSETS.products.vitharaBook}
              alt="Vithara open Braille learning book"
              className="braille-book__bg"
              fallbackLabel="Vithara Book"
            />
            <div className="braille-book__overlay">
              <div className="braille-book__letter-slot" aria-live="polite">
                <span className="braille-book__letter">
                  {currentLetter.letter}
                </span>
              </div>

              <div
                className="braille-cell"
                aria-label={`Braille pattern for ${currentLetter.letter}`}
              >
                {BRAILLE_GRID_DOTS.map((dotNum) => (
                  <span
                    key={dotNum}
                    className={`braille-dot ${
                      currentLetter.dots.includes(dotNum)
                        ? 'braille-dot--active'
                        : ''
                    }`}
                  />
                ))}
              </div>

              <div className="braille-audio-pill" aria-live="polite">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M11 5L6 9H2v6h4l5 4V5z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M15.54 8.46a5 5 0 0 1 0 7.07M19.07 4.93a10 10 0 0 1 0 14.14"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
                <span>{currentLetter.label}</span>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Adaptive Learning */}
      <section className="vithara-section" id="vithara-env" ref={envSectionRef}>
        <div className="container">
          <ScrollReveal className="adaptive-header" variant="up">
            <div className="adaptive-header__eyebrow">
              HOW VITHARA TRANSFORMS LEARNING
            </div>
            <h2 className="adaptive-header__title">
              Adaptive learning in every environment.
            </h2>
          </ScrollReveal>

          <ScrollReveal className="adaptive-card" variant="up" delay={100}>
            <div className="adaptive-card__bg">
              <SmartImage
                src={ASSETS.products.vitharaEnv}
                alt="Vithara adaptive learning environment"
                fallbackLabel="Add /images/products_vithara_env.svg"
              />
            </div>

            <div
              className="adaptive-card__stage"
              aria-live="polite"
              style={{ '--slide-idx': slideIdx }}
            >
              <div className="adaptive-card__track">
                {ENV_SLIDES.map((slide, idx) => {
                  const isActive = idx === slideIdx;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setSlideIdx(idx)}
                      className={`adaptive-card__slide ${
                        isActive
                          ? 'adaptive-card__slide--active'
                          : 'adaptive-card__slide--ghost'
                      }`}
                    >
                      <div className="adaptive-card__icon-box">
                        {renderEnvSlideIcon(slide.id)}
                      </div>
                      <div className="adaptive-card__slide-text">
                        <h3>{slide.title}</h3>
                        <p>{slide.desc}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="adaptive-card__dots">
              {ENV_SLIDES.map((slide, idx) => (
                <button
                  key={slide.title}
                  type="button"
                  className={`adaptive-card__dot ${
                    idx === slideIdx ? 'adaptive-card__dot--active' : ''
                  }`}
                  aria-label={`Show ${slide.title}`}
                  onClick={() => setSlideIdx(idx)}
                />
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
