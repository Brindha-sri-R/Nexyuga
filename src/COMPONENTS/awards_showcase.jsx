import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AWARDS } from '../DATA/journey_data';
import './awards_showcase.css';

gsap.registerPlugin(ScrollTrigger);

// Stone positions (% of our_journey_full.png) from bottom (Stone 1 / path_1) to top
const STONE_ANCHORS = [
  { x: 54, y: 87, side: 'right' },
  { x: 33, y: 76, side: 'left' },
  { x: 52, y: 65, side: 'right' },
  { x: 58, y: 50, side: 'left' },
  { x: 41, y: 43, side: 'right' },
  { x: 44, y: 33, side: 'left' },
  { x: 60, y: 26, side: 'right' },
];

export default function AwardsShowcase() {
  const stageRef = useRef(null);
  const cameraRef = useRef(null);
  const cardRefs = useRef([]);

  useLayoutEffect(() => {
    const stage = stageRef.current;
    const camera = cameraRef.current;
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!stage || !camera || reducedMotion) return undefined;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 901px)', () => {
      const cards = cardRefs.current.filter(Boolean);
      gsap.set(cards, { autoAlpha: 0, scale: 0.94, y: 12 });

      const viewport = stage.querySelector('.journey-road__viewport');
      const getMaxPanDistance = () => {
        if (!viewport) return 0;
        return Math.max(0, camera.offsetHeight - viewport.offsetHeight);
      };

      gsap.set(camera, {
        y: 0,
        scale: 1,
        transformOrigin: 'center top',
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stage,
          start: 'top top',
          end: () => `+=${Math.max(window.innerHeight, getMaxPanDistance())}`,
          pin: true,
          pinSpacing: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      });

      // Continuous top-to-bottom camera pan ending at the bottom (path_1 framing)
      tl.to(
        camera,
        {
          y: () => -getMaxPanDistance(),
          ease: 'none',
          duration: AWARDS.length + 1,
        },
        0
      );

      // Reveal one award card per stone sequentially (no overlap, max 1 visible)
      AWARDS.forEach((_, idx) => {
        const card = cards[idx];
        if (!card) return;
        const startAt = 0.7 + idx * 1.0;

        tl.to(
          card,
          {
            autoAlpha: 1,
            scale: 1,
            y: 0,
            duration: 0.35,
            ease: 'power2.out',
          },
          startAt
        );

        if (idx < AWARDS.length - 1) {
          tl.to(
            card,
            {
              autoAlpha: 0,
              scale: 0.95,
              y: -8,
              duration: 0.28,
              ease: 'power2.in',
            },
            startAt + 0.65
          );
        }
      });

      return () => {
        tl.kill();
      };
    });

    return () => {
      mm.revert();
    };
  }, []);

  return (
    <section
      id="awards"
      ref={stageRef}
      className="journey-path-stage"
      aria-label="Our Journey path and awards"
    >
      <div className="journey-road__viewport">
        <div ref={cameraRef} className="journey-road__camera">
          <img
            src="/images/our_journey_full.png"
            alt="Our journey winding path"
            className="journey-road__bg"
            loading="eager"
            onLoad={() => ScrollTrigger.refresh()}
          />

          <div className="journey-road__cards" aria-hidden="false">
            {AWARDS.map((award, idx) => {
              const anchor = STONE_ANCHORS[idx] || STONE_ANCHORS[0];
              return (
                <article
                  key={award.id}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  className={`journey-award-card journey-award-card--${anchor.side}`}
                  style={{
                    left: `${anchor.x}%`,
                    top: `${anchor.y}%`,
                  }}
                >
                  <div className="journey-award-card__logo-wrap">
                    <img
                      src={award.image}
                      alt={award.imageAlt}
                      className="journey-award-card__logo"
                    />
                  </div>
                  <div className="journey-award-card__body">
                    <span className="journey-award-card__medal" aria-hidden="true">
                      🏅
                    </span>
                    <h3 className="journey-award-card__title">{award.title}</h3>
                    <div className="journey-award-card__hosts">
                      {award.hosts.map((host) => (
                        <span key={host} className="journey-award-card__host-pill">
                          {host}
                        </span>
                      ))}
                    </div>
                  </div>
                  <span className="journey-award-card__pointer" aria-hidden="true" />
                </article>
              );
            })}
          </div>
        </div>
      </div>

      <div className="journey-awards-mobile">
        {AWARDS.map((award) => (
          <article key={award.id} className="journey-award-mobile-card">
            <div className="journey-award-card__logo-wrap">
              <img
                src={award.image}
                alt={award.imageAlt}
                className="journey-award-card__logo"
              />
            </div>
            <div className="journey-award-card__body">
              <h3 className="journey-award-card__title">{award.title}</h3>
              <div className="journey-award-card__hosts">
                {award.hosts.map((host) => (
                  <span key={host} className="journey-award-card__host-pill">
                    {host}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
