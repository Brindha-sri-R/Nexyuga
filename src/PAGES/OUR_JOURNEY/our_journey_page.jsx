import ActionButton from '../../COMPONENTS/action_button';
import AwardsShowcase from '../../COMPONENTS/awards_showcase';
import Marquee from '../../COMPONENTS/marquee';
import PillBadge from '../../COMPONENTS/pill_badge';
import SmartImage from '../../COMPONENTS/smart_image';
import { ASSETS } from '../../DATA/assets';
import { TIMELINE_STEPS } from '../../DATA/journey_data';
import './our_journey_page.css';

export default function OurJourneyPage({ onNavigate }) {
  return (
    <div className="reveal">
      {/* Hero */}
      <section className="journey-hero">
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
              [Our story continues...]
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

      {/* Timeline */}
      <section className="timeline-band" id="journey-timeline">
        <img
          src={ASSETS.journey.heroCurve}
          alt=""
          className="timeline-band__curve"
          aria-hidden="true"
        />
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
      </section>

      {/* Marquee */}
      <Marquee />

      {/* Recognised for Our Innovation */}
      <section className="journey-section">
        <div className="container">
          <PillBadge label="Recognised for Our Innovation" />
          <div className="section-split">
            <h2 className="section-split__title">
              Achievements That Inspire Inclusive Change Everywhere
            </h2>
            <p className="section-split__desc">
              Every milestone celebrates our commitment to inclusive innovation,
              accessibility, and empowering diverse abilities through technology.
            </p>
          </div>

          <AwardsShowcase />
        </div>
      </section>

      {/* Beyond the Recognition */}
      <section className="journey-section">
        <div className="container beyond-grid">
          <div className="beyond-grid__content">
            <PillBadge label="Beyond the Recognition" />
            <h2 className="beyond-grid__title">
              Creating Impact Beyond Possibilities
            </h2>
            <p className="beyond-grid__desc">
              Bringing inclusive innovation to life through accessible products,
              meaningful experiences, and community-driven initiatives.
            </p>
          </div>
          <div className="beyond-grid__card" aria-label="Community impact visual" />
        </div>
      </section>

      {/* The Journey Continues Banner */}
      <section className="journey-cta-wrap">
        <div className="container">
          <div className="journey-cta">
            <div className="journey-cta__text">
              <h2 className="journey-cta__title">The Journey Continues…</h2>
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
            <img
              src={ASSETS.shared.cloudWave}
              alt=""
              className="journey-cta__wave"
              aria-hidden="true"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
