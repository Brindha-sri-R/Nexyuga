import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AWARDS } from '../DATA/journey_data';
import './awards_showcase.css';

gsap.registerPlugin(ScrollTrigger);

// Exact stone centers (% of our_journey_full.svg 1080x1532) from Stone 1 (bottom) to Stone 8 (top)
const MILESTONES = [
  { id: 1, sx: 54.5, sy: 87.8, side: 'right', zoom: 1.38 },
  { id: 2, sx: 33.5, sy: 76.2, side: 'left', zoom: 1.42 },
  { id: 3, sx: 51.6, sy: 65.5, side: 'right', zoom: 1.44 },
  { id: 4, sx: 58.0, sy: 49.9, side: 'right', zoom: 1.45 },
  { id: 5, sx: 40.6, sy: 43.7, side: 'left', zoom: 1.45 },
  { id: 6, sx: 43.9, sy: 32.9, side: 'left', zoom: 1.46 },
  { id: 7, sx: 60.5, sy: 26.4, side: 'right', zoom: 1.46 },
  { id: 8, sx: 49.4, sy: 18.5, side: 'right', zoom: 1.42 },
];

export default function AwardsShowcase() {
  const stageRef = useRef(null);
  const viewportRef = useRef(null);
  const cameraRef = useRef(null);
  const glowRefs = useRef([]);
  const cardRefs = useRef([]);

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

      gsap.set(glows, { autoAlpha: 0, scale: 0.8 });
      gsap.set(cards, { autoAlpha: 0 });
      gsap.set(camera, {
        x: 0,
        y: 0,
        scale: 1,
        transformOrigin: '0% 0%',
      });

      const getStoneTransform = (m) => {
        const vw = viewport.clientWidth || window.innerWidth;
        const vh = viewport.clientHeight || window.innerHeight;
        const camW = camera.offsetWidth || vw;
        const camH = camera.offsetHeight || (camW * 1532) / 1080;
        const s = m.zoom;

        // Keep stone in lower-middle so larger card above/beside stays inside viewport below navbar
        const targetVx = m.side === 'right' ? 0.42 : 0.58;
        const targetVy = 0.70;

        let tx = vw * targetVx - (m.sx / 100) * camW * s;
        let ty = vh * targetVy - (m.sy / 100) * camH * s;

        // Clamp strictly so road/hill covers 100% of viewport and skips top 13% empty sky
        const minTx = Math.min(0, vw - camW * s);
        const minTy = Math.min(0, vh - camH * s);
        const maxTy = -Math.round(camH * s * 0.12);
        tx = Math.max(minTx, Math.min(0, tx));
        ty = Math.max(minTy, Math.min(maxTy, ty));

        return { x: tx, y: ty, scale: s };
      };

      const getScrollDistance = () => {
        const bodyZoom = parseFloat(window.getComputedStyle(document.body).zoom) || 1;
        return Math.round(viewport.clientHeight * 11 * bodyZoom);
      };

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stage,
          start: 'top top',
          end: () => `+=${getScrollDistance()}`,
          pin: true,
          pinType: 'fixed',
          pinSpacing: true,
          anticipatePin: 1,
          scrub: 1.5,
          invalidateOnRefresh: true,
        },
      });

      // Initial wide composition hold
      tl.to({}, { duration: 0.6 });

      MILESTONES.forEach((m, idx) => {
        const glow = glows[idx];
        const card = cards[idx];
        if (!glow || !card) return;

        // 1. Camera slowly approaches stone
        tl.to(camera, {
          x: () => getStoneTransform(m).x,
          y: () => getStoneTransform(m).y,
          scale: m.zoom,
          duration: 1.25,
          ease: 'power2.inOut',
        });

        // 2. Camera settles briefly
        tl.to({}, { duration: 0.2 });

        // 3. Green glow fades in
        tl.to(glow, {
          autoAlpha: 1,
          scale: 1,
          duration: 0.45,
          ease: 'power1.out',
        });

        // 4. Award card slowly fades in
        tl.to(
          card,
          {
            autoAlpha: 1,
            duration: 0.75,
            ease: 'power1.inOut',
          },
          '-=0.1'
        );

        // 5. Hold phase with gentle scroll-driven glow pulse
        tl.to(glow, {
          scale: 1.15,
          duration: 0.55,
          ease: 'sine.inOut',
        });
        tl.to(glow, {
          scale: 1.0,
          duration: 0.55,
          ease: 'sine.inOut',
        });

        // 6. Card slowly fades out
        tl.to(card, {
          autoAlpha: 0,
          duration: 0.7,
          ease: 'power1.inOut',
        });

        // 7. Green glow fades out before moving to next stone
        tl.to(
          glow,
          {
            autoAlpha: 0,
            scale: 0.8,
            duration: 0.45,
            ease: 'power1.in',
          },
          '-=0.25'
        );
      });

      // 8. Final smooth zoom-out
      tl.to(camera, {
        x: 0,
        y: 0,
        scale: 1,
        duration: 1.2,
        ease: 'power2.inOut',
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

          {/* Layer 2: Independent Green Stone Highlights */}
          <div className="journey-road__glows" aria-hidden="true">
            {MILESTONES.map((m, idx) => (
              <span
                key={`glow-${m.id}`}
                ref={(el) => {
                  glowRefs.current[idx] = el;
                }}
                className="journey-stone-glow"
                style={{ left: `${m.sx}%`, top: `${m.sy}%` }}
              />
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
      </div>

      {/* Mobile & Reduced-Motion Fallback */}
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
