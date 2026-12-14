import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from './gsap_helpers';
import SmartImage from './smart_image';
import { ASSETS } from '../DATA/assets';
import { AWARDS } from '../DATA/journey_data';
import './awards_showcase.css';

const PATH_FRAMES = [
  '/images/path_1.png',
  '/images/path_2.png',
  '/images/path_3.png',
];

// Measured camera stops & card positions along all 8 winding road stones (top -> bottom)
const ROAD_STOPS = [
  { scale: 1.04, xPercent: 0, yPercent: 0, side: 'right', top: '42%', left: '52%', bg: PATH_FRAMES[0] },
  { scale: 1.04, xPercent: 0, yPercent: 0, side: 'left', top: '38%', left: '14%', bg: PATH_FRAMES[1] },
  { scale: 1.04, xPercent: 0, yPercent: 0, side: 'right', top: '42%', left: '50%', bg: PATH_FRAMES[2] },
  { scale: 1.12, xPercent: 2, yPercent: -2, side: 'left', top: '44%', left: '14%', bg: PATH_FRAMES[1] },
  { scale: 1.14, xPercent: -2, yPercent: -3, side: 'right', top: '45%', left: '50%', bg: PATH_FRAMES[2] },
  { scale: 1.10, xPercent: 2, yPercent: -4, side: 'left', top: '46%', left: '14%', bg: PATH_FRAMES[0] },
  { scale: 1.08, xPercent: -1, yPercent: -4, side: 'right', top: '44%', left: '48%', bg: PATH_FRAMES[1] },
  { scale: 1.04, xPercent: 0, yPercent: -3, side: 'left', top: '46%', left: '16%', bg: PATH_FRAMES[2] },
];

export default function AwardsShowcase() {
  const stageRef = useRef(null);
  const cameraRef = useRef(null);

  useEffect(() => {
    const stage = stageRef.current;
    const camera = cameraRef.current;
    if (!stage || !camera) return undefined;

    if (prefersReducedMotion()) {
      gsap.set('.award-popup--step', { opacity: 0 });
      gsap.set('.award-popup--step:first-child', { opacity: 1 });
      return undefined;
    }

    const mm = gsap.matchMedia();

    mm.add('(min-width: 901px)', () => {
      const cards = gsap.utils.toArray('.award-popup--step', stage);
      const frames = gsap.utils.toArray('.journey-road__frame', stage);

      gsap.set(camera, { scale: 1, xPercent: 0, yPercent: 0 });
      gsap.set(frames, { opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' });
      gsap.set(cards, { opacity: 0, scale: 0.92, y: 16 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stage,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1.0,
        },
      });

      // 1. Initial stable hold on complete hill & winding road (no card visible)
      tl.to(camera, {
        scale: 1,
        xPercent: 0,
        yPercent: 0,
        duration: 0.9,
        ease: 'none',
      });

      // 2. Sequential stone-by-stone camera pan/zoom + path_1/2/3 frame & card crossfades
      ROAD_STOPS.forEach((stop, idx) => {
        const card = cards[idx];
        const prevCard = idx > 0 ? cards[idx - 1] : null;
        const frameIdx = PATH_FRAMES.indexOf(stop.bg);

        if (prevCard) {
          tl.to(
            prevCard,
            {
              opacity: 0,
              scale: 0.94,
              y: 10,
              duration: 0.35,
              ease: 'power2.in',
            },
            '>-0.1'
          );
        }

        frames.forEach((f, fIdx) => {
          tl.to(
            f,
            {
              opacity: fIdx === frameIdx ? 1 : 0,
              clipPath: fIdx === frameIdx ? 'inset(0% 0% 0% 0%)' : 'inset(0% 0% 100% 0%)',
              duration: 0.55,
              ease: 'power1.inOut',
            },
            prevCard ? '<' : '>'
          );
        });

        tl.to(
          camera,
          {
            scale: stop.scale,
            xPercent: stop.xPercent,
            yPercent: stop.yPercent,
            duration: 0.85,
            ease: 'power1.inOut',
          },
          '<'
        );

        if (card) {
          tl.to(
            card,
            {
              opacity: 1,
              scale: 1,
              y: 0,
              duration: 0.45,
              ease: 'power2.out',
            },
            '<0.35'
          );
        }

        // Brief hold on active milestone
        tl.to(camera, { duration: 0.55 });
      });

      // 3. Fade out final card & smooth zoom-out back to complete hill & road
      const lastCard = cards[cards.length - 1];
      if (lastCard) {
        tl.to(lastCard, {
          opacity: 0,
          scale: 0.94,
          y: 10,
          duration: 0.35,
          ease: 'power2.in',
        });
      }

      tl.to(
        frames,
        {
          opacity: 0,
          clipPath: 'inset(0% 0% 100% 0%)',
          duration: 0.5,
          ease: 'power1.out',
        },
        '<0.1'
      );

      tl.to(
        camera,
        {
          scale: 1,
          xPercent: 0,
          yPercent: 0,
          duration: 0.9,
          ease: 'power1.out',
        },
        '<'
      );
    });

    mm.add('(max-width: 900px)', () => {
      gsap.from('.award-popup--mobile', {
        opacity: 0,
        y: 22,
        duration: 0.6,
        stagger: 0.12,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.journey-road__mobile-list',
          start: 'top 82%',
          once: true,
        },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <div className="journey-path-stage" ref={stageRef}>
      <div className="journey-road__viewport">
        <div className="journey-road__camera" ref={cameraRef}>
          <SmartImage
            src={ASSETS.journey.pathBg}
            alt="Nexyuga achievements hill and winding road"
            fallbackLabel="Our Journey Path"
            className="journey-path-stage__bg"
          />
          {PATH_FRAMES.map((src, idx) => (
            <img
              key={src}
              src={src}
              alt=""
              aria-hidden="true"
              className="journey-road__frame"
              style={{ zIndex: idx + 1 }}
            />
          ))}
        </div>

        {/* Desktop sharp award cards synchronized with master timeline */}
        <div className="journey-road__overlay" aria-live="polite">
          {AWARDS.map((award, idx) => {
            const stop = ROAD_STOPS[idx] || ROAD_STOPS[0];
            return (
              <article
                key={award.id}
                className={`award-popup award-popup--step award-popup--${stop.side}`}
                style={{ top: stop.top, left: stop.left }}
              >
                <div className="award-popup__card">
                  <div className="award-popup__body">
                    <div className="award-popup__logo-box">
                      <SmartImage
                        src={award.image}
                        alt={award.imageAlt}
                        fallbackLabel={award.title}
                        className="award-popup__logo"
                      />
                    </div>

                    <div className="award-popup__info">
                      <div className="award-popup__title-row">
                        <span className="award-popup__medal" aria-hidden="true">
                          🏅
                        </span>
                        <h3 className="award-popup__title">{award.title}</h3>
                      </div>
                      <div className="award-popup__hosts">
                        {award.hosts.map((host) => (
                          <span className="award-popup__host" key={host}>
                            {host}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <svg
                    className="award-popup__wave"
                    viewBox="0 0 360 18"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M0,18 L0,8 Q15,0 30,8 T60,8 T90,8 T120,8 T150,8 T180,8 T210,8 T240,8 T270,8 T300,8 T330,8 T360,8 L360,18 Z"
                      fill="#ffffff"
                    />
                  </svg>
                </div>
                <span className="award-popup__pointer" aria-hidden="true" />
              </article>
            );
          })}
        </div>
      </div>

      {/* Mobile natural vertical list */}
      <div className="journey-road__mobile-list">
        {AWARDS.map((award) => (
          <article
            key={award.id}
            className="award-popup award-popup--mobile"
          >
            <div className="award-popup__card">
              <div className="award-popup__body">
                <div className="award-popup__logo-box">
                  <SmartImage
                    src={award.image}
                    alt={award.imageAlt}
                    fallbackLabel={award.title}
                    className="award-popup__logo"
                  />
                </div>
                <div className="award-popup__info">
                  <div className="award-popup__title-row">
                    <span className="award-popup__medal" aria-hidden="true">
                      🏅
                    </span>
                    <h3 className="award-popup__title">{award.title}</h3>
                  </div>
                  <div className="award-popup__hosts">
                    {award.hosts.map((host) => (
                      <span className="award-popup__host" key={host}>
                        {host}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
