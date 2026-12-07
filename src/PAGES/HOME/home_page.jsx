import { useEffect, useRef, useState } from 'react';
import ActionButton from '../../COMPONENTS/action_button';
import {
  animateStatCounters,
  gsap,
  prefersReducedMotion,
} from '../../COMPONENTS/gsap_helpers';
import { LightningBadgeIcon } from '../../COMPONENTS/icons';
import Marquee from '../../COMPONENTS/marquee';
import PillBadge from '../../COMPONENTS/pill_badge';
import ScrollReveal from '../../COMPONENTS/scroll_reveal';
import SmartImage from '../../COMPONENTS/smart_image';
import { ASSETS } from '../../DATA/assets';
import './home_page.css';

const IMPACT_STATS = [
  { value: '1.39Cr+', label: 'PERSONS WITH DISABILITIES (PWD)' },
  { value: '21.5 L+', label: 'SPECIAL NEEDS STUDENTS' },
  { value: '100%', label: 'INCLUSIVITY' },
];

const VISION_POINTS = [
  {
    id: 'needs',
    text: "It's about understanding people's needs, rethinking everyday challenges, and turning ideas into solutions that make a meaningful difference.",
  },
  {
    id: 'solutions',
    text: "From Vithara's tactile and audio-supported learning experiences to Knotnex's community platform, we aim to create practical solutions that open up more possibilities.",
  },
];

const WHAT_WE_DO_SLIDES = [
  {
    id: 'vithara',
    heading: 'Our products are created to make everyday life more accessible.',
    desc: 'From tactile and Braille-based learning resources to inclusive community connections, each solution is designed to support greater access, participation and opportunity.',
    ctaLabel: 'Explore Vithara',
    ctaRoute: 'products',
    image: ASSETS.home.whatWeDoSlides[0],
    imageLabel: 'Vithara tactile & Braille learning device',
  },
  {
    id: 'knotnex',
    heading: 'Connecting communities through inclusive digital experiences.',
    desc: 'Knotnex brings learners, educators, and assistive innovators together on one accessible platform built for collaboration and shared growth.',
    ctaLabel: 'Explore Product 2',
    ctaRoute: 'product-2',
    image: ASSETS.home.whatWeDoSlides[1],
    imageLabel: 'Knotnex community platform preview',
  },
];

function VisionIcon({ type }) {
  if (type === 'needs') {
    return (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path
          d="M8 2.2C5.7 2.2 3.8 4.1 3.8 6.4C3.8 7.9 4.6 9.2 5.7 9.9V11.3C5.7 11.7 6 12 6.4 12H9.6C10 12 10.3 11.7 10.3 11.3V9.9C11.4 9.2 12.2 7.9 12.2 6.4C12.2 4.1 10.3 2.2 8 2.2Z"
          stroke="#111111"
          strokeWidth="2.1"
        />
        <path d="M6.5 13.8H9.5" stroke="#111111" strokeWidth="2.1" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect x="2.2" y="2.8" width="11.6" height="8.4" rx="1.6" stroke="#111111" strokeWidth="2.1" />
      <path d="M5.5 13.6H10.5M8 11.2V13.6" stroke="#111111" strokeWidth="2.1" strokeLinecap="round" />
    </svg>
  );
}

function PlayBadge() {
  return (
    <span className="home-action-card__play" aria-label="Video highlight">
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="M5 3.5L12.5 8L5 12.5V3.5Z" fill="#27272A" />
      </svg>
    </span>
  );
}

export default function HomePage({ onNavigate }) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [isCarouselPaused, setIsCarouselPaused] = useState(false);
  const pageRef = useRef(null);
  const heroRef = useRef(null);
  const statsRef = useRef(null);
  const currentSlide = WHAT_WE_DO_SLIDES[slideIdx];
  const supporterLoop = [...ASSETS.home.supporters, ...ASSETS.home.supporters];

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      if (heroRef.current) {
        gsap.to('.home-hero__ring--sm', {
          scale: 1.12,
          y: -24,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 1.4,
          },
        });
        gsap.to('.home-hero__ring--md', {
          scale: 1.08,
          y: -36,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 1.4,
          },
        });
        gsap.to('.home-hero__ring--lg', {
          scale: 1.04,
          y: -48,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 1.4,
          },
        });
        gsap.to('.home-hero__visual', {
          y: -32,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 1.4,
          },
        });
      }

      if (statsRef.current) {
        animateStatCounters(statsRef.current, '.home-stats__value');
      }
    }, pageRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (isCarouselPaused) return undefined;
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % WHAT_WE_DO_SLIDES.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [isCarouselPaused]);

  return (
    <div className="reveal" ref={pageRef}>
      {/* 1. Hero Section */}
      <section className="home-hero" ref={heroRef}>
        <div className="home-hero__rings" aria-hidden="true">
          <span className="home-hero__ring home-hero__ring--sm" />
          <span className="home-hero__ring home-hero__ring--md" />
          <span className="home-hero__ring home-hero__ring--lg" />
        </div>

        <div className="container home-hero__inner">
          <h1 className="home-hero__title">
            Inclusive Innovation Creates New Possibilities
          </h1>
          <p className="home-hero__desc">
            Nexyuga builds inclusive products through meaningful innovation,
            empowering specially-abled individuals with accessible technology,
            independence, and opportunities to achieve their potential.
          </p>
          <button
            type="button"
            className="home-hero__cta"
            onClick={() => onNavigate('careers')}
          >
            Partner with us
          </button>

          <div className="home-hero__visual">
            <SmartImage
              src={ASSETS.home.heroVisual}
              alt="Nexyuga inclusive learning device showcase"
              fallbackLabel="Home Hero Visual (400×290)"
              className="home-hero__img"
            />
          </div>
        </div>
      </section>

      {/* 2. Marquee Strip */}
      <Marquee />

      {/* 3. About Nexyuga Innovations */}
      <section className="section home-about-section">
        <div className="container home-about">
          <ScrollReveal className="home-about__content" variant="up">
            <PillBadge
              label="About Nexyuga Innovations"
              icon={<LightningBadgeIcon />}
            />
            <p className="home-about__text">
              Nexyuga Innovations is driven by a simple belief: everyone deserves
              equal opportunities to learn, grow, and live independently. We
              create inclusive products and accessible technologies that address
              real-world challenges faced by specially-abled individuals, turning
              everyday barriers into meaningful possibilities through innovation.
            </p>
          </ScrollReveal>

          <div className="home-about__mosaic">
            <ScrollReveal className="home-about__col home-about__col--side" delay={0}>
              <SmartImage
                src={ASSETS.home.aboutCards[0]}
                alt="Accessible learning workshop"
                fallbackLabel="About Photo 1"
                className="home-about__img"
              />
            </ScrollReveal>
            <ScrollReveal className="home-about__col home-about__col--tall" delay={100}>
              <SmartImage
                src={ASSETS.home.aboutCards[1]}
                alt="Inclusive innovation showcase"
                fallbackLabel="About Photo 2"
                className="home-about__img"
              />
            </ScrollReveal>
            <ScrollReveal className="home-about__col home-about__col--side" delay={200}>
              <SmartImage
                src={ASSETS.home.aboutCards[2]}
                alt="Student using assistive technology"
                fallbackLabel="About Photo 3"
                className="home-about__img"
              />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 4. Impact Stats Strip */}
      <section className="home-stats-wrap">
        <div className="container">
          <div className="home-stats" ref={statsRef}>
            {IMPACT_STATS.map((stat) => (
              <div key={stat.label} className="home-stats__item">
                <span className="home-stats__value">{stat.value}</span>
                <span className="home-stats__label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Our Mission */}
      <section className="home-mission">
        <ScrollReveal className="container home-mission__inner" variant="up">
          <PillBadge label="Our mission" icon={<LightningBadgeIcon rotated />} />
          <h2 className="home-mission__title">
            Better Opportunities Begin with Better Solutions
          </h2>
          <p className="home-mission__desc">
            Our mission is to develop accessible, affordable, and meaningful
            products that address everyday challenges faced by specially-abled
            individuals. Through human-centred design and innovative technology,
            we strive to promote independence, improve accessibility, and create
            equal opportunities for everyone.
          </p>
        </ScrollReveal>
      </section>

      {/* 6. Our Vision */}
      <section className="section">
        <div className="container home-vision">
          <ScrollReveal className="home-vision__header" variant="up">
            <PillBadge label="Our vision" icon={<LightningBadgeIcon rotated />} />
            <h2 className="home-vision__title">
              Building Products for a More Inclusive World
            </h2>
            <p className="home-vision__desc">
              We envision a future where accessibility is a part of everyday life,
              and every individual has the freedom to learn, explore, and grow
              without limitations. Through continuous innovation, we aspire to
              build a more inclusive society where technology creates opportunities
              and empowers every ability.
            </p>
          </ScrollReveal>

          <div className="home-vision__points">
            {VISION_POINTS.map((point, idx) => (
              <ScrollReveal
                key={point.id}
                className="home-vision__point"
                variant="left"
                delay={idx * 120}
              >
                <span className="home-vision__icon" aria-hidden="true">
                  <VisionIcon type={point.id} />
                </span>
                <p className="home-vision__point-text">{point.text}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. What We Do */}
      <section className="section home-what-we-do-wrap">
        <div
          className="container home-what-we-do"
          onMouseEnter={() => setIsCarouselPaused(true)}
          onMouseLeave={() => setIsCarouselPaused(false)}
          onFocus={() => setIsCarouselPaused(true)}
          onBlur={() => setIsCarouselPaused(false)}
        >
          <ScrollReveal className="home-what-we-do__card" variant="left">
            <PillBadge label="What we do" icon={<LightningBadgeIcon />} />
            <div key={currentSlide.id} className="home-what-we-do__slide-body">
              <h2 className="home-what-we-do__title">{currentSlide.heading}</h2>
              <p className="home-what-we-do__desc">{currentSlide.desc}</p>
              <div className="home-what-we-do__actions">
                <ActionButton
                  label={currentSlide.ctaLabel}
                  variant="green"
                  onClick={() => onNavigate(currentSlide.ctaRoute)}
                />
                <button
                  type="button"
                  className="home-what-we-do__secondary"
                  onClick={() => onNavigate('careers')}
                >
                  Partner With Us
                </button>
              </div>
            </div>
            <div className="home-what-we-do__dots" role="tablist" aria-label="Product highlights">
              {WHAT_WE_DO_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === slideIdx}
                  aria-label={`Show ${slide.id}`}
                  className={`home-what-we-do__dot ${
                    idx === slideIdx ? 'home-what-we-do__dot--active' : ''
                  }`}
                  onClick={() => setSlideIdx(idx)}
                />
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal className="home-what-we-do__media" variant="right" delay={100}>
            <div className="home-what-we-do__media-zoom">
              <SmartImage
                key={currentSlide.id}
                src={currentSlide.image}
                alt={currentSlide.imageLabel}
                fallbackLabel={currentSlide.imageLabel}
                className="home-what-we-do__img"
              />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 8. Our Supporters / Ecosystem */}
      <section className="home-supporters">
        <div className="container home-supporters__header">
          <PillBadge label="Our Ecosystem" icon={<LightningBadgeIcon />} />
          <h2 className="home-supporters__title">Our Supporters</h2>
          <p className="home-supporters__desc">
            Creating meaningful partnerships with leading institutions to
            empower abilities, inspire innovation, and build inclusive
            opportunities for everyone.
          </p>
        </div>

        <div className="home-supporters__marquee">
          <div className="home-supporters__track">
            {supporterLoop.map((logoSrc, idx) => (
              <div key={`${logoSrc}-${idx}`} className="home-supporters__logo-box">
                <SmartImage
                  src={logoSrc}
                  alt={`Supporter ${(idx % ASSETS.home.supporters.length) + 1}`}
                  fallbackLabel={`Partner ${(idx % ASSETS.home.supporters.length) + 1}`}
                  className="home-supporters__logo"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Our Journey in Action */}
      <section className="section home-action-section">
        <div className="container">
          <ScrollReveal className="home-action-header" variant="up">
            <h2 className="home-action-header__title">Our Journey in Action</h2>
            <p className="home-action-header__desc">
              Explore the moments, milestones, and collaborations that define
              what we do.
            </p>
          </ScrollReveal>

          <div className="home-action-grid">
            {/* Row 1 */}
            <ScrollReveal className="home-action-card" delay={0}>
              <SmartImage
                src={ASSETS.home.actionGallery[0]}
                alt="Journey highlight 1"
                fallbackLabel="Moment 1"
                className="home-action-card__img"
              />
              <div className="home-action-card__fade" aria-hidden="true" />
            </ScrollReveal>

            <ScrollReveal className="home-action-card" delay={80}>
              <SmartImage
                src={ASSETS.home.actionGallery[1]}
                alt="Journey video highlight 1"
                fallbackLabel="Moment 2 (Video)"
                className="home-action-card__img"
              />
              <div className="home-action-card__fade" aria-hidden="true" />
              <PlayBadge />
            </ScrollReveal>

            <ScrollReveal className="home-action-card" delay={160}>
              <SmartImage
                src={ASSETS.home.actionGallery[2]}
                alt="Journey highlight 3"
                fallbackLabel="Moment 3"
                className="home-action-card__img"
              />
              <div className="home-action-card__fade" aria-hidden="true" />
            </ScrollReveal>

            {/* Row 2 */}
            <ScrollReveal className="home-action-card" delay={0}>
              <SmartImage
                src={ASSETS.home.actionGallery[3]}
                alt="Journey video highlight 2"
                fallbackLabel="Moment 4 (Video)"
                className="home-action-card__img"
              />
              <div className="home-action-card__fade" aria-hidden="true" />
              <PlayBadge />
            </ScrollReveal>

            <ScrollReveal className="home-action-stack" delay={80}>
              <div className="home-action-card home-action-card--half">
                <SmartImage
                  src={ASSETS.home.actionGallery[4]}
                  alt="Journey highlight 5"
                  fallbackLabel="Moment 5"
                  className="home-action-card__img"
                />
                <div className="home-action-card__fade" aria-hidden="true" />
              </div>
              <div className="home-action-card home-action-card--half">
                <SmartImage
                  src={ASSETS.home.actionGallery[5]}
                  alt="Journey highlight 6"
                  fallbackLabel="Moment 6"
                  className="home-action-card__img"
                />
                <div className="home-action-card__fade" aria-hidden="true" />
              </div>
            </ScrollReveal>

            <ScrollReveal className="home-action-card" delay={160}>
              <SmartImage
                src={ASSETS.home.actionGallery[6]}
                alt="Journey highlight 7"
                fallbackLabel="Moment 7"
                className="home-action-card__img"
              />
              <div className="home-action-card__fade" aria-hidden="true" />
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
