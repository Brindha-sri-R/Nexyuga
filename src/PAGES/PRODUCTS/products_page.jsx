import { useState } from 'react';
import ActionButton from '../../COMPONENTS/action_button';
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
  { letter: 'A', dots: [1], label: 'A is Dot 1' },
  { letter: 'B', dots: [1, 2], label: 'B is Dots 1, 2' },
  { letter: 'C', dots: [1, 4], label: 'C is Dots 1, 4' },
];

const ENV_SLIDES = [
  {
    title: 'Intuitive Tactile Navigation',
    desc: 'Dedicated physical buttons and raised tactile cues allow learners to navigate lessons independently.',
  },
  {
    title: 'Audio-First Guidance',
    desc: 'Synchronized voice prompts reinforce every Braille dot and word at the learner’s own pace.',
  },
  {
    title: 'Self-Paced Exploration',
    desc: 'Designed for classrooms, libraries, and home learning environments alike.',
  },
];

// Standard 6-dot Braille grid order: left column (1,2,3), right column (4,5,6)
const BRAILLE_GRID_DOTS = [1, 4, 2, 5, 3, 6];

export default function ProductsPage({ onNavigate }) {
  const [letterIdx, setLetterIdx] = useState(0);
  const [slideIdx, setSlideIdx] = useState(0);

  const currentLetter = BRAILLE_LETTERS[letterIdx];
  const currentSlide = ENV_SLIDES[slideIdx];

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
                  fallbackLabel="Add /images/products_vithara_hero.jpg"
                />
                <div className="vithara-hero__media-pill">
                  Braille Learning Book + Audio Device
                </div>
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
                label="Explore Vithara"
                variant="green"
                href="#vithara-env"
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
            <div className="braille-book__pages">
              <div className="braille-book__left">
                <span className="braille-book__letter">
                  {currentLetter.letter}
                </span>
              </div>

              <div className="braille-book__right">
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
                <div className="braille-audio-pill">
                  🔊 {currentLetter.label}
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Adaptive Learning */}
      <section className="vithara-section" id="vithara-env">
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
                fallbackLabel="Add /images/products_vithara_env.jpg"
              />
            </div>

            <div className="adaptive-card__panel">
              <h3 className="adaptive-card__panel-title">
                {currentSlide.title}
              </h3>
              <p className="adaptive-card__panel-desc">{currentSlide.desc}</p>
              <div>
                <ActionButton
                  label="See Product 2"
                  variant="green"
                  onClick={() => onNavigate('product-2')}
                />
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
