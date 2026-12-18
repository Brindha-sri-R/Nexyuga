import { useEffect, useRef } from 'react';
import ActionButton from '../../COMPONENTS/action_button';
import AwardsShowcase from '../../COMPONENTS/awards_showcase';
import { gsap, prefersReducedMotion } from '../../COMPONENTS/gsap_helpers';
import Marquee from '../../COMPONENTS/marquee';
import PillBadge from '../../COMPONENTS/pill_badge';
import ScrollReveal from '../../COMPONENTS/scroll_reveal';
import SectionHeader from '../../COMPONENTS/section_header';
import SmartImage from '../../COMPONENTS/smart_image';
import { ASSETS } from '../../DATA/assets';
import { TIMELINE_STEPS } from '../../DATA/journey_data';
import './our_journey_page.css';

export default function OurJourneyPage({ onNavigate }) {
  const timelineRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion() || !timelineRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.timeline-line', {
        scaleX: 0,
        transformOrigin: 'left center',
        ease: 'none',
        scrollTrigger: {
          trigger: timelineRef.current,
          start: 'top 82%',
          end: 'center 55%',
          scrub: 1.4,
        },
      });

      gsap.from('.timeline-item', {
        opacity: 0,
        y: 26,
        duration: 1.0,
        stagger: 0.18,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: timelineRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    }, timelineRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="reveal our-journey-page">
      {/* Slide 1: Hero */}
      <section className="journey-hero journey-slide">
        <svg
          className="journey-hero__backdrop"
          viewBox="0 0 1440 800"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          aria-hidden="true"
        >
          {/* Abstract translucent layered forms concentrated toward the right visual */}
          <path
            d="M620,820 C780,620 920,420 1160,260 C1300,165 1410,120 1500,110 L1500,820 Z"
            fill="rgba(46, 94, 59, 0.032)"
          />
          <path
            d="M780,820 C910,640 1030,520 1220,410 C1340,340 1430,305 1500,295 L1500,820 Z"
            fill="rgba(159, 232, 112, 0.055)"
          />

          {/* Continuous flowing pathways converging toward the right-side photograph */}
          <g className="journey-hero__contours">
            <path
              d="M-60,670 C190,630 410,665 650,555 C875,452 1035,280 1265,245 C1355,232 1425,240 1495,260"
              stroke="rgba(23, 58, 37, 0.11)"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <path
              d="M-40,715 C230,685 455,695 690,585 C910,482 1070,320 1295,288 C1380,276 1440,285 1500,302"
              stroke="rgba(159, 232, 112, 0.34)"
              strokeWidth="1.35"
              strokeLinecap="round"
            />
            <path
              d="M120,810 C380,720 570,670 780,555 C975,448 1135,365 1350,355 C1415,352 1465,360 1505,372"
              stroke="rgba(13, 148, 136, 0.13)"
              strokeWidth="1.25"
              strokeLinecap="round"
            />
            <path
              className="journey-hero__detail-extra"
              d="M720,-30 C835,95 965,155 1145,175 C1285,190 1390,170 1500,130"
              stroke="rgba(46, 94, 59, 0.09)"
              strokeWidth="1.35"
              strokeLinecap="round"
            />
            <path
              className="journey-hero__detail-extra"
              d="M650,-30 C775,120 925,195 1120,218 C1275,236 1395,212 1500,175"
              stroke="rgba(159, 232, 112, 0.24)"
              strokeWidth="1.1"
              strokeLinecap="round"
            />

            {/* Minimal connected nodes along the pathways */}
            <g className="journey-hero__node">
              <circle cx="650" cy="555" r="8.5" stroke="rgba(13, 148, 136, 0.26)" strokeWidth="1" />
              <circle cx="650" cy="555" r="3.2" fill="#0D9488" fillOpacity="0.58" />
            </g>
            <g className="journey-hero__node">
              <circle cx="985" cy="402" r="9.5" stroke="rgba(159, 232, 112, 0.55)" strokeWidth="1.1" />
              <circle cx="985" cy="402" r="3.6" fill="#2E5E3B" fillOpacity="0.72" />
            </g>
            <g className="journey-hero__node">
              <circle cx="1265" cy="245" r="8.5" stroke="rgba(13, 148, 136, 0.28)" strokeWidth="1" />
              <circle cx="1265" cy="245" r="3.4" fill="#9FE870" fillOpacity="0.9" />
            </g>
            <g className="journey-hero__node journey-hero__detail-extra">
              <circle cx="1145" cy="175" r="7.5" stroke="rgba(46, 94, 59, 0.22)" strokeWidth="1" />
              <circle cx="1145" cy="175" r="2.8" fill="#0D9488" fillOpacity="0.55" />
            </g>
            <g className="journey-hero__node journey-hero__detail-extra">
              <circle cx="1350" cy="355" r="8" stroke="rgba(159, 232, 112, 0.48)" strokeWidth="1" />
              <circle cx="1350" cy="355" r="3" fill="#2E5E3B" fillOpacity="0.65" />
            </g>
          </g>
        </svg>
        <div className="container journey-hero__grid">
          <div className="journey-hero__content">
            <PillBadge label="Our Story" />
            <h1 className="journey-hero__title">
              It Started With a Need, It Grew Into a Purpose.
            </h1>
            <p className="journey-hero__desc">
              Nexyuga began with a belief that every child deserves equal access
              to education. We build affordable, accessible learning solutions
              that encourage independence.
              <br />
              <br />
              Our story continues...
            </p>
            <ActionButton
              label="Explore Our Journey"
              variant="green"
              href="#journey-timeline"
            />
          </div>

          <div className="journey-hero__visual">
            <img
              src={ASSETS.journey.heroCurve}
              alt=""
              className="journey-hero__ribbon-img"
              aria-hidden="true"
            />
            <div className="journey-hero__card">
              <SmartImage
                src={ASSETS.journey.heroStory}
                alt="Nexyuga story showcase"
                loading="eager"
                fallbackLabel="Add /images/journey-hero.jpg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Slide 2: 4-Column Timeline + Marquee + Recognised for Our Innovation Title */}
      <section className="journey-slide journey-slide--timeline">
        <div className="timeline-band-group">
          <div className="timeline-band" id="journey-timeline" ref={timelineRef}>
            <svg
              className="timeline-band__curve"
              viewBox="0 0 1080 357"
              preserveAspectRatio="xMidYMid slice"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M-30,115 C70,45 145,-10 185,20 C235,58 175,380 235,385 C295,390 285,35 355,28 C425,22 415,380 495,385 C565,390 555,25 620,25 C685,25 690,380 785,385 C875,390 895,20 970,15 C1025,12 1065,110 1110,220"
                stroke="rgba(0, 15, 4, 0.38)"
                strokeWidth="94"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <div className="container timeline-band__inner">
              <div className="timeline-grid">
                <div className="timeline-line" aria-hidden="true" />
                {TIMELINE_STEPS.map((step) => (
                  <div className="timeline-item" key={step.number}>
                    <span className="timeline-item__num">{step.number}</span>
                    <article className="timeline-card">
                      <div className="timeline-card__media" aria-hidden="true" />
                      <h2 className="timeline-card__title">{step.title}</h2>
                      <p className="timeline-card__desc">{step.description}</p>
                      <div className="timeline-card__tag">{step.tag}</div>
                    </article>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <Marquee />
        </div>

        <div className="journey-recognised-head">
          <div className="container">
            <ScrollReveal variant="up">
              <SectionHeader
                align="split"
                eyebrow="Recognised for Our Innovation"
                title="Achievements That Inspire Inclusive Change Everywhere"
                description="Every milestone celebrates our commitment to inclusive innovation, accessibility, and empowering diverse abilities through technology."
              />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Slide 3: Our Journey Path Full-Screen Image */}
      <section className="journey-slide journey-slide--path">
        <AwardsShowcase />
      </section>

      {/* Slide 4: Beyond the Recognition + The Journey Continues */}
      <section className="journey-slide journey-slide--beyond">
        <div className="container beyond-grid">
          <ScrollReveal className="beyond-grid__content" variant="left">
            <PillBadge label="Beyond the Recognition" />
            <h2 className="beyond-grid__title">
              Creating Impact Beyond Possibilities
            </h2>
            <p className="beyond-grid__desc">
              Bringing inclusive innovation to life through accessible products,
              meaningful experiences, and community-driven initiatives.
            </p>
          </ScrollReveal>
          <ScrollReveal
            className="beyond-grid__card"
            variant="right"
            delay={100}
            aria-label="Community impact visual"
          >
            <img
              src="/images/beyond_recognition.jpg"
              alt="Creating Impact Beyond Possibilities"
              className="beyond-grid__img"
            />
          </ScrollReveal>
        </div>

        <div className="journey-cta-wrap">
          <div className="container">
            <ScrollReveal className="journey-cta" variant="scale">
              <div className="journey-cta__text">
                <h2 className="journey-cta__title">The Journey Continues...</h2>
                <p className="journey-cta__sub">
                  Together, we are building a world where every ability has the
                  opportunity to thrive.
                </p>
              </div>
              <div className="journey-cta__action">
                <ActionButton
                  label="Be Part of Our Mission"
                  variant="white"
                  onClick={() => onNavigate('events')}
                />
              </div>
              <svg
                className="journey-cta__cloud"
                viewBox="0 0 800 60"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M0,60 L0,46 C22,38 42,36 62,42 C88,20 116,10 150,14 C178,17 196,28 214,34 C244,18 272,16 300,22 C326,27 344,35 362,38 C394,26 424,22 456,28 C482,33 502,41 522,46 C554,24 584,18 614,22 C638,25 654,35 670,42 C698,24 726,20 752,26 C774,31 788,42 800,52 L800,60 Z"
                  fill="var(--bg-page, #fdfdfd)"
                />
              </svg>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
