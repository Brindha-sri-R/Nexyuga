import { useEffect, useRef, useState } from 'react';
import { gsap, prefersReducedMotion } from './gsap_helpers';
import SmartImage from './smart_image';
import { ASSETS } from '../DATA/assets';
import { AWARDS } from '../DATA/journey_data';
import './awards_showcase.css';

// Camera keyframes along the winding road stones in exact AWARDS sequence
const ROAD_STOPS = [
  { scale: 1.32, xPercent: -2, yPercent: 5, side: 'right', top: '42%', left: '53%' },
  { scale: 1.38, xPercent: 4, yPercent: 3, side: 'left', top: '38%', left: '16%' },
  { scale: 1.40, xPercent: -4, yPercent: 0, side: 'right', top: '44%', left: '52%' },
  { scale: 1.36, xPercent: 4, yPercent: -2, side: 'left', top: '46%', left: '17%' },
  { scale: 1.38, xPercent: -3, yPercent: -4, side: 'right', top: '47%', left: '52%' },
  { scale: 1.34, xPercent: 3, yPercent: -5, side: 'left', top: '48%', left: '18%' },
  { scale: 1.28, xPercent: -2, yPercent: -4, side: 'right', top: '46%', left: '50%' },
];

export default function AwardsShowcase() {
  const stageRef = useRef(null);
  const cameraRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(-1);

  useEffect(() => {
    const stage = stageRef.current;
    const camera = cameraRef.current;
    if (!stage || !camera) return undefined;

    if (prefersReducedMotion()) {
      setActiveIdx(0);
      return undefined;
    }

    const mm = gsap.matchMedia();

    mm.add('(min-width: 901px)', () => {
      gsap.set(camera, { scale: 1, xPercent: 0, yPercent: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stage,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.9,
          onUpdate: (self) => {
            const p = self.progress;
            if (p < 0.1 || p > 0.9) {
              setActiveIdx((prev) => (prev === -1 ? prev : -1));
              return;
            }
            const normalized = (p - 0.1) / 0.8;
            const next = Math.min(
              AWARDS.length - 1,
              Math.floor(normalized * AWARDS.length)
            );
            setActiveIdx((prev) => (prev === next ? prev : next));
          },
        },
      });

      // Intro hold at scale 1 showing the complete hill & road
      tl.to(camera, {
        scale: 1,
        xPercent: 0,
        yPercent: 0,
        duration: 0.8,
        ease: 'none',
      });

      // Smooth pan & zoom through each stepping stone
      ROAD_STOPS.forEach((stop) => {
        tl.to(camera, {
          scale: stop.scale,
          xPercent: stop.xPercent,
          yPercent: stop.yPercent,
          duration: 1,
          ease: 'power1.inOut',
        });
      });

      // Smooth zoom-out back to complete hill & road
      tl.to(camera, {
        scale: 1,
        xPercent: 0,
        yPercent: 0,
        duration: 0.8,
        ease: 'power1.out',
      });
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

  const activeAward = activeIdx >= 0 ? AWARDS[activeIdx] : null;
  const activeStop = activeIdx >= 0 ? ROAD_STOPS[activeIdx] : null;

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
        </div>

        {/* Desktop sharp award popup overlay */}
        <div className="journey-road__overlay" aria-live="polite">
          {activeAward && activeStop && (
            <article
              key={activeAward.id}
              className={`award-popup award-popup--${activeStop.side}`}
              style={{ top: activeStop.top, left: activeStop.left }}
            >
              <div className="award-popup__card">
                <div className="award-popup__body">
                  <div className="award-popup__logo-box">
                    <SmartImage
                      src={activeAward.image}
                      alt={activeAward.imageAlt}
                      fallbackLabel={activeAward.title}
                      className="award-popup__logo"
                    />
                  </div>

                  <div className="award-popup__info">
                    <div className="award-popup__title-row">
                      <span className="award-popup__medal" aria-hidden="true">
                        🏅
                      </span>
                      <h3 className="award-popup__title">{activeAward.title}</h3>
                    </div>
                    <div className="award-popup__hosts">
                      {activeAward.hosts.map((host) => (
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
          )}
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
