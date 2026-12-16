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

const MISSION_VISION_PILLARS = [
  {
    eyebrow: 'OUR MISSION',
    title: 'Better Opportunities Begin With Better Solutions',
    desc: 'Human-centred, affordable products for daily independence.',
  },
  {
    eyebrow: 'OUR VISION',
    title: 'Building Products for a More Inclusive World',
    desc: 'Making accessibility part of everyday learning and growth.',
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

function StarburstBadge({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 2V22M3.34 7L20.66 17M20.66 7L3.34 17"
        stroke="#7ED957"
        strokeWidth="3.4"
        strokeLinecap="round"
      />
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

const ECOSYSTEM_PARTNERS = [
  { name: 'IIMA Ventures', sub: 'IIM Ahmedabad', image: '/images/IIMA.png' },
  { name: 'Jubilant Bhartia', sub: 'Foundation', image: '/images/Jubilian.png' },
  { name: 'AIM', sub: 'Atal Innovation Mission', image: '/images/AIM.png' },
  { name: 'AssisTech', sub: 'Foundation', image: '/images/assis.png' },
  { name: 'UNDP', sub: 'India', image: '/images/UNDP.png' },
  { name: 'Citi Foundation', sub: 'Citi', image: '/images/CITI.png' },
  { name: 'NITI Aayog', sub: 'Govt. of India' },
  { name: 'Bharat Rising', sub: 'Impact Network', image: '/images/bharat rising.png' },
  { name: 'CII', sub: 'Confederation of Indian Industry', image: '/images/CII.png' },
  { name: 'Yi', sub: 'Young Indians', image: '/images/young indians.png' },
  { name: 'StartupTN', sub: 'Tamil Nadu', image: '/images/startupTN.png' },
  { name: 'DST NIDHI', sub: 'Dept. of Science & Tech', image: '/images/DST nindhi.png' },
  { name: 'TBI-KEC', sub: 'Incubating Success', image: '/images/TBI-KEC.png' },
  { name: 'IIT Madras', sub: 'Research Park', image: '/images/TM park.png' },
  { name: 'Tech4', sub: 'Innovation Partner', image: '/images/tech4.png' },
];

export default function HomePage({ onNavigate }) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [isCarouselPaused, setIsCarouselPaused] = useState(false);
  const pageRef = useRef(null);
  const heroRef = useRef(null);
  const statsRef = useRef(null);
  const currentSlide = WHAT_WE_DO_SLIDES[slideIdx];
  const supporterLoop = [...ECOSYSTEM_PARTNERS, ...ECOSYSTEM_PARTNERS];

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
        animateStatCounters(statsRef.current, '.home-about__stat-val');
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
          <ScrollReveal className="home-about__header" variant="up">
            <PillBadge
              label="About Us"
              icon={<LightningBadgeIcon />}
            />
            <h2 className="home-about__title">
              Empowering Inclusive Futures
              <br />
              with Accessible Innovation
            </h2>
          </ScrollReveal>

          <div className="home-about__grid">
            <ScrollReveal className="home-about__visuals" variant="left">
              <div className="home-about__top-photo-wrap">
                <div className="home-about__photo home-about__photo--top">
                  <SmartImage
                    src={ASSETS.home.aboutCards[0]}
                    alt="Accessible learning workshop"
                    fallbackLabel="About Photo 1"
                    className="home-about__img"
                  />
                </div>
                <div className="home-about__seal" aria-hidden="true">
                  <svg viewBox="0 0 100 100" className="home-about__seal-svg">
                    <defs>
                      <path
                        id="homeAboutSealPath"
                        d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                      />
                    </defs>
                    <circle cx="50" cy="50" r="46" fill="#173a25" />
                    <circle cx="50" cy="50" r="20" fill="#a3e635" />
                    <path
                      d="M44 50h12m-4-4 4 4-4 4"
                      stroke="#173a25"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      fill="none"
                    />
                    <text fill="#ffffff" fontSize="8.2" fontWeight="700" letterSpacing="1.6">
                      <textPath href="#homeAboutSealPath" startOffset="0%">
                        NEXYUGA • INCLUSION •
                      </textPath>
                    </text>
                  </svg>
                </div>
              </div>

              <div className="home-about__photo home-about__photo--bottom">
                <SmartImage
                  src={ASSETS.home.aboutCards[1]}
                  alt="Inclusive innovation showcase"
                  fallbackLabel="About Photo 2"
                  className="home-about__img"
                />
              </div>
            </ScrollReveal>

            <ScrollReveal className="home-about__content" variant="right">
              <p className="home-about__text">
                Nexyuga Innovations is driven by a clear mission and vision:
                everyone deserves equal opportunities to learn, grow, and live
                independently. We create inclusive products and accessible
                technologies that address real-world challenges faced by
                specially-abled individuals, turning everyday barriers into
                meaningful possibilities through innovation.
              </p>

              <div className="home-about__highlights">
                {[
                  {
                    title: 'Human-Centred Assistive Design',
                    desc: 'Built alongside educators and learners for real daily independence.',
                  },
                  {
                    title: 'Tactile, Braille & Audio Learning',
                    desc: 'Multi-sensory tools that make foundational education intuitive.',
                  },
                  {
                    title: 'Community-Driven Inclusion',
                    desc: 'Connecting specially-abled talent with meaningful opportunities.',
                  },
                ].map((item) => (
                  <div key={item.title} className="home-about__highlight-card">
                    <span className="home-about__highlight-dot" aria-hidden="true" />
                    <div>
                      <h3 className="home-about__highlight-title">{item.title}</h3>
                      <p className="home-about__highlight-desc">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <button
                type="button"
                className="home-about__cta"
                onClick={() => onNavigate('our-journey')}
              >
                Explore Our Story <span aria-hidden="true">→</span>
              </button>
            </ScrollReveal>
          </div>

          <div className="home-about__stats-row" ref={statsRef}>
            {[
              { value: '1.39Cr+', label: 'Persons with Disabilities (PWD)' },
              { value: '21.5 L+', label: 'Special Needs Students' },
              { value: '100%', label: 'Inclusivity' },
              { value: '15+', label: 'Partnership' },
            ].map((stat, idx) => (
              <div key={stat.label} className="home-about__stat">
                {idx > 0 && (
                  <span className="home-about__stat-divider" aria-hidden="true">
                    <span className="home-about__stat-dot" />
                  </span>
                )}
                <div className="home-about__stat-body">
                  <span className="home-about__stat-val">{stat.value}</span>
                  <span className="home-about__stat-lbl">{stat.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. What We Do */}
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

      {/* 7. Unified Our Mission & Vision */}
      <section className="home-mv">
        <div className="container home-mv__inner">
          <ScrollReveal className="home-mv__head" variant="up">
            <p className="home-mv__eyebrow">
              Empowering every ability{' '}
              <span className="home-mv__underline">with purpose</span> and innovation.
            </p>
            <h2 className="home-mv__title">Our Mission &amp; Vision</h2>
          </ScrollReveal>

          <ScrollReveal className="home-mv__stage" variant="scale" delay={80}>
            {/* Sweeping Lime Ribbon with Curved Text */}
            <svg
              className="home-mv__ribbon"
              viewBox="0 0 1000 220"
              fill="none"
              aria-hidden="true"
            >
              <defs>
                <path
                  id="mvRibbonCurve"
                  d="M40,178 C210,205 375,165 505,108 C635,52 795,28 960,68"
                />
              </defs>
              <path
                d="M40,178 C210,205 375,165 505,108 C635,52 795,28 960,68"
                stroke="#9FE870"
                strokeWidth="38"
                strokeLinecap="butt"
              />
              <text className="home-mv__ribbon-text" dy="6">
                <textPath href="#mvRibbonCurve" startOffset="4%">
                  Let&apos;s Make Change Together. &nbsp;•&nbsp; Inclusive Innovation For Every Ability. &nbsp;•&nbsp; Let&apos;s Make Change Together.
                </textPath>
              </text>
            </svg>

            {/* Top-left floating pill */}
            <div className="home-mv__pill">
              <span className="home-mv__pill-icon" aria-hidden="true">
                <StarburstBadge size={18} />
              </span>
              <span className="home-mv__pill-text">
                Equal opportunities to learn, grow, and live independently.
              </span>
            </div>

            {/* Mint Quote Mark */}
            <span className="home-mv__quote" aria-hidden="true">
              “
            </span>

            {/* Center 6-Arm Starburst Photo Mask */}
            <div className="home-mv__starburst">
              <svg
                viewBox="0 0 280 280"
                className="home-mv__starburst-svg"
                role="img"
                aria-label="Inclusive education at Nexyuga"
              >
                <defs>
                  <clipPath id="mvStarburstClip">
                    <rect x="108" y="8" width="64" height="264" rx="6" />
                    <rect
                      x="108"
                      y="8"
                      width="64"
                      height="264"
                      rx="6"
                      transform="rotate(60 140 140)"
                    />
                    <rect
                      x="108"
                      y="8"
                      width="64"
                      height="264"
                      rx="6"
                      transform="rotate(120 140 140)"
                    />
                  </clipPath>
                </defs>
                <rect
                  width="280"
                  height="280"
                  fill="#173826"
                  clipPath="url(#mvStarburstClip)"
                />
                <image
                  href={ASSETS.journey.heroStory}
                  x="0"
                  y="0"
                  width="280"
                  height="280"
                  preserveAspectRatio="xMidYMid slice"
                  clipPath="url(#mvStarburstClip)"
                />
              </svg>
            </div>

            {/* Right Floating White Vision Card */}
            <div className="home-mv__note">
              <span className="home-mv__note-icon" aria-hidden="true">
                <StarburstBadge size={24} />
              </span>
              <p className="home-mv__note-text">
                We envision an inclusive society where accessible technology
                empowers every ability without limitations.
              </p>
            </div>
          </ScrollReveal>

          {/* 2-Column Horizontal Timeline */}
          <div className="home-mv__timeline">
            <div className="home-mv__timeline-line" aria-hidden="true" />
            {MISSION_VISION_PILLARS.map((item, idx) => (
              <ScrollReveal
                key={item.eyebrow}
                className="home-mv__pillar"
                variant="up"
                delay={idx * 90}
              >
                <span className="home-mv__pillar-eyebrow">{item.eyebrow}</span>
                <span className="home-mv__pillar-dot" aria-hidden="true" />
                <h3 className="home-mv__pillar-title">{item.title}</h3>
                <p className="home-mv__pillar-desc">{item.desc}</p>
              </ScrollReveal>
            ))}
          </div>

          <div className="home-mv__cta-wrap">
            <ActionButton
              label="Join the Mission, Partner With Us"
              variant="white"
              onClick={() => onNavigate('careers')}
            />
          </div>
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
            {supporterLoop.map((partner, idx) => (
              <div
                key={`${partner.name}-${idx}`}
                className="home-supporters__logo-box home-supporters__partner-badge"
              >
                {partner.image ? (
                  <img
                    src={partner.image}
                    alt={`${partner.name} ${partner.sub}`}
                    style={{
                      maxHeight: '56px',
                      maxWidth: '150px',
                      width: 'auto',
                      height: 'auto',
                      objectFit: 'contain',
                    }}
                  />
                ) : (
                  <>
                    <span className="home-supporters__partner-name">
                      {partner.name}
                    </span>
                    <span className="home-supporters__partner-sub">
                      {partner.sub}
                    </span>
                  </>
                )}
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

          <ScrollReveal className="home-action-moments" variant="scale">
            <SmartImage
              src={ASSETS.home.moments}
              alt="Our Journey in Action moments"
              fallbackLabel="Our Journey in Action"
              className="home-action-moments__img"
            />
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
