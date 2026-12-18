import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AWARDS } from '../DATA/journey_data';
import './awards_showcase.css';

gsap.registerPlugin(ScrollTrigger);

// Uniform transition timings shared identically across all 8 milestones
const TRANSITION = {
  approach: 1.8,
  settle: 0.35,
  circleFade: 0.9,
  cardFade: 1.85,
  milestoneHold: 1.0,
};

// Exact stone centers (% of our_journey_full.svg 1080x1532) + winding road curve waypoints
const MILESTONES = [
  { id: 1, sx: 54.5, sy: 87.8, side: 'right', zoom: 1.38, stoneScale: 1.0, via: { sx: 58.0, sy: 92.0, zoom: 1.2 } },
  { id: 2, sx: 33.5, sy: 76.2, side: 'left', zoom: 1.42, stoneScale: 0.94, via: { sx: 42.0, sy: 82.0, zoom: 1.4 } },
  { id: 3, sx: 51.6, sy: 65.5, side: 'right', zoom: 1.44, stoneScale: 0.84, via: { sx: 36.5, sy: 70.5, zoom: 1.42 } },
  { id: 4, sx: 58.0, sy: 49.9, side: 'right', zoom: 1.45, stoneScale: 0.8, via: { sx: 64.0, sy: 58.0, zoom: 1.44 } },
  { id: 5, sx: 40.6, sy: 43.7, side: 'left', zoom: 1.45, stoneScale: 0.76, via: { sx: 49.0, sy: 46.5, zoom: 1.45 } },
  { id: 6, sx: 43.9, sy: 32.9, side: 'left', zoom: 1.46, stoneScale: 0.68, via: { sx: 34.5, sy: 38.5, zoom: 1.45 } },
  { id: 7, sx: 60.5, sy: 26.4, side: 'right', zoom: 1.46, stoneScale: 0.64, via: { sx: 57.5, sy: 29.5, zoom: 1.46 } },
  { id: 8, sx: 49.4, sy: 18.5, side: 'right', zoom: 1.42, stoneScale: 0.56, via: { sx: 56.0, sy: 22.0, zoom: 1.44 } },
];

export default function AwardsShowcase() {
  const stageRef = useRef(null);
  const viewportRef = useRef(null);
  const cameraRef = useRef(null);
  const path0Ref = useRef(null);
  const glowRefs = useRef([]);
  const cardRefs = useRef([]);
  const mobileCardRefs = useRef([]);

  useLayoutEffect(() => {
    const stage = stageRef.current;
    const viewport = viewportRef.current;
    const camera = cameraRef.current;
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!stage || !viewport || !camera || reducedMotion) return undefined;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 901px)', () => {
      const glows = glowRefs.current.filter(Boolean);
      const cards = cardRefs.current.filter(Boolean);
      const path0 = path0Ref.current;

      gsap.set(glows, { autoAlpha: 0, scale: 0.9 });
      gsap.set(cards, { autoAlpha: 0, scale: 0.96 });
      if (path0) gsap.set(path0, { autoAlpha: 1 });
      gsap.set(camera, {
        x: 0,
        y: 0,
        scale: 1,
        transformOrigin: '0% 0%',
      });

      const getPointTransform = (sx, sy, zoom, side = 'right') => {
        const vw = viewport.clientWidth || window.innerWidth;
        const vh = viewport.clientHeight || window.innerHeight;
        const camW = camera.offsetWidth || vw;
        const camH = camera.offsetHeight || (camW * 1532) / 1080;

        const targetVx = side === 'right' ? 0.42 : 0.58;
        const targetVy = 0.70;

        let tx = vw * targetVx - (sx / 100) * camW * zoom;
        let ty = vh * targetVy - (sy / 100) * camH * zoom;

        const minTx = Math.min(0, vw - camW * zoom);
        const minTy = Math.min(0, vh - camH * zoom);
        const maxTy = sy <= 22 ? 0 : -Math.round(camH * zoom * 0.12);
        tx = Math.max(minTx, Math.min(0, tx));
        ty = Math.max(minTy, Math.min(maxTy, ty));

        return { x: tx, y: ty, scale: zoom };
      };

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stage,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 2.0,
          snap: {
            snapTo: 'labelsDirectional',
            duration: { min: 0.75, max: 1.45 },
            delay: 0.14,
            ease: 'power2.inOut',
          },
          invalidateOnRefresh: true,
        },
      });

      // Resting label 0: Initial wide road composition
      tl.addLabel('intro');

      const addMilestoneStep = (m, glow, card) => {
        // 1. Camera approaches stone along winding road curve
        if (m.via) {
          tl.to(camera, {
            x: () => getPointTransform(m.via.sx, m.via.sy, m.via.zoom, m.side).x,
            y: () => getPointTransform(m.via.sx, m.via.sy, m.via.zoom, m.side).y,
            scale: m.via.zoom,
            duration: TRANSITION.approach,
            ease: 'sine.inOut',
          });
        }

        // 2. Camera smoothly settles at stone
        tl.to(camera, {
          x: () => getPointTransform(m.sx, m.sy, m.zoom, m.side).x,
          y: () => getPointTransform(m.sx, m.sy, m.zoom, m.side).y,
          scale: m.zoom,
          duration: TRANSITION.approach,
          ease: 'power2.out',
        });
        tl.to({}, { duration: TRANSITION.settle });

        // 3. Green glow fades in
        tl.to(glow, {
          autoAlpha: 1,
          scale: 1,
          duration: TRANSITION.circleFade,
          ease: 'power1.inOut',
        });

        // 4. Award card fades in with subtle scale transition
        tl.to(
          card,
          {
            autoAlpha: 1,
            scale: 1,
            duration: TRANSITION.cardFade,
            ease: 'power1.inOut',
          },
          '-=0.35'
        );

        // 5. Milestone hold with subtle glow pulse
        tl.addLabel(`milestone-${m.id}`);
        tl.to(glow, {
          scale: 1.08,
          duration: TRANSITION.milestoneHold * 0.5,
          ease: 'sine.inOut',
        });
        tl.to(glow, {
          scale: 1,
          duration: TRANSITION.milestoneHold * 0.5,
          ease: 'sine.inOut',
        });

        // 6. Card fades out smoothly before next camera movement
        tl.to(card, {
          autoAlpha: 0,
          scale: 0.96,
          duration: TRANSITION.cardFade,
          ease: 'power1.inOut',
        });

        // 7. Green glow fades out
        tl.to(
          glow,
          {
            autoAlpha: 0,
            scale: 0.9,
            duration: TRANSITION.circleFade,
            ease: 'power1.inOut',
          },
          '-=0.35'
        );
      };

      // Fade out our_journey_path_0.svg as camera leaves starting stage
      if (path0) {
        tl.to(path0, {
          autoAlpha: 0,
          duration: 0.45,
          ease: 'power1.inOut',
        });
      }

      MILESTONES.forEach((m, idx) => {
        const glow = glows[idx];
        const card = cards[idx];
        if (!glow || !card) return;
        addMilestoneStep(m, glow, card);
      });

      // Return camera to starting stage (path_0) after 8th milestone completes
      tl.to(camera, {
        x: 0,
        y: 0,
        scale: 1,
        duration: 1.0,
        ease: 'power2.inOut',
      });
      if (path0) {
        tl.to(
          path0,
          {
            autoAlpha: 1,
            duration: 0.5,
            ease: 'power1.inOut',
          },
          '-=0.4'
        );
      }
      tl.addLabel('outro');

      const handleExitAnimation = () => {
    const stage = stageRef.current;
    if (!stage) return;
    const nextSection = stage.closest('.journey-slide--path')?.nextElementSibling;
    const targetTop = nextSection
      ? nextSection.getBoundingClientRect().top + window.scrollY
      : stage.getBoundingClientRect().top + window.scrollY + stage.offsetHeight;
    window.scrollTo({ top: targetTop, behavior: 'smooth' });
  };

  return () => {
        tl.kill();
      };
    });

    mm.add('(max-width: 900px)', () => {
      const mCards = mobileCardRefs.current.filter(Boolean);
      const triggers = [];

      mCards.forEach((el) => {
        gsap.set(el, { autoAlpha: 0.3, y: 18 });
        const tween = gsap.to(el, {
          autoAlpha: 1,
          y: 0,
          duration: 0.55,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            end: 'top 45%',
            scrub: 0.6,
          },
        });
        if (tween.scrollTrigger) triggers.push(tween.scrollTrigger);
      });

      return () => {
        triggers.forEach((st) => st.kill());
      };
    });

    return () => {
      mm.revert();
    };
  }, []);

  const handleExitAnimation = () => {
    const stage = stageRef.current;
    if (!stage) return;
    const st = ScrollTrigger.getAll().find((trigger) => trigger.trigger === stage);
    const stageTop = st
      ? st.start
      : Math.max(0, stage.getBoundingClientRect().top + window.scrollY);
    window.scrollTo({ top: stageTop, behavior: 'smooth' });
  };

  return (
    <section
      id="awards"
      ref={stageRef}
      className="journey-path-stage"
      aria-label="Our Journey milestones and awards"
    >
      <div ref={viewportRef} className="journey-road__viewport">
        <div ref={cameraRef} className="journey-road__camera">
          <img
            src="/images/our_journey_full.svg"
            alt="Our journey winding road across the hills"
            className="journey-road__bg"
            loading="eager"
            onLoad={() => ScrollTrigger.refresh()}
          />

          {/* Layer 2: Clean #124E36 Elliptical Shadow Beneath Stone */}
          <div className="journey-road__glows" aria-hidden="true">
            {MILESTONES.map((m, idx) => (
              <div
                key={`stone-${m.id}`}
                className="journey-stone-anchor"
                style={{
                  left: `${m.sx}%`,
                  top: `${m.sy}%`,
                  transform: `translate(-50%, -50%) scale(${m.stoneScale})`,
                }}
              >
                <span
                  ref={(el) => {
                    glowRefs.current[idx] = el;
                  }}
                  className="journey-stone-glow"
                />
                <img
                  src="/images/our_journey_stone.svg"
                  alt=""
                  className="journey-stone-svg"
                />
              </div>
            ))}
          </div>

          {/* Layer 3: Extracted Transparent Award Cards */}
          <div className="journey-road__cards">
            {MILESTONES.map((m, idx) => (
              <div
                key={`card-${m.id}`}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                className={`journey-card-slot journey-card-slot--${m.side}`}
                style={{ left: `${m.sx}%`, top: `${m.sy}%` }}
              >
                <img
                  src={`/images/journey_card_${m.id}.svg`}
                  alt={AWARDS[idx]?.title || `Milestone ${m.id} award`}
                  className="journey-card-svg"
                />
              </div>
            ))}
          </div>
        </div>

        <img
          ref={path0Ref}
          src="/images/our_journey_path_0.svg"
          alt="Our journey wide hill and winding road"
          className="journey-road__path0"
          loading="eager"
        />

        <button
          type="button"
          className="journey-exit-btn"
          onClick={handleExitAnimation}
          aria-label="Exit journey animation and continue scrolling"
          title="Exit animation and continue scrolling"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M19 12H5M11 6l-6 6 6 6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>Back</span>
        </button>
      </div>

      {/* Mobile & Reduced-Motion Vertical Milestone Sequence */}
      <div className="journey-awards-mobile">
        {MILESTONES.map((m, idx) => (
          <article
            key={`mobile-card-${m.id}`}
            ref={(el) => {
              mobileCardRefs.current[idx] = el;
            }}
            className="journey-award-mobile-card"
          >
            <div className="journey-award-mobile-head">
              <span className="journey-award-mobile-step">
                Milestone {String(m.id).padStart(2, '0')}
              </span>
              <span className="journey-award-mobile-stone" aria-hidden="true">
                <img
                  src="/images/our_jouney_stone_fade.svg"
                  alt=""
                  className="journey-award-mobile-fade"
                />
              </span>
            </div>
            <img
              src={`/images/journey_card_${m.id}.svg`}
              alt={AWARDS[idx]?.title || `Milestone ${m.id} award`}
              className="journey-award-mobile-svg"
              loading="lazy"
            />
          </article>
        ))}
      </div>
    </section>
  );
}
