import { useState } from 'react';
import { AWARDS } from '../DATA/journey_data';
import { HostPinIcon, MedalIcon } from './icons';
import SmartImage from './smart_image';
import './awards_showcase.css';

export default function AwardsShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = AWARDS.length;

  const goPrev = () => setActiveIndex((i) => (i - 1 + total) % total);
  const goNext = () => setActiveIndex((i) => (i + 1) % total);

  const getPositionClass = (idx) => {
    if (idx === activeIndex) return 'award-card--active';
    if (idx === (activeIndex - 1 + total) % total) return 'award-card--prev';
    if (idx === (activeIndex + 1) % total) return 'award-card--next';
    return 'award-card--hidden';
  };

  return (
    <div className="awards-stage">
      {/* Scenic Green-to-Teal Hill & Winding S-Curve Pathway */}
      <svg
        className="awards-stage__scenery"
        viewBox="0 0 1080 640"
        preserveAspectRatio="xMidYMax slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="hillGrad" x1="0%" y1="30%" x2="100%" y2="85%">
            <stop offset="0%" stopColor="#0C4428" />
            <stop offset="35%" stopColor="#1E7B4F" />
            <stop offset="70%" stopColor="#0491A3" />
            <stop offset="100%" stopColor="#42B9B7" />
          </linearGradient>
          <linearGradient id="pathGrad" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#EBFAEF" />
            <stop offset="40%" stopColor="#D4FADE" />
            <stop offset="100%" stopColor="#C8E8D1" />
          </linearGradient>
          <filter id="pathShadow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow
              dx="14"
              dy="18"
              stdDeviation="12"
              floodColor="#06291B"
              floodOpacity="0.35"
            />
          </filter>
        </defs>

        {/* Curved Hill Dome */}
        <path
          d="M-60,640 Q540,120 1140,640 Z"
          fill="url(#hillGrad)"
        />

        {/* Winding Mint Pathway */}
        <path
          d="M578,300 C540,320 510,338 548,364 C598,398 595,432 510,468 C425,504 420,552 465,640 L330,640 C275,545 315,488 430,442 C515,408 535,380 500,350 C470,324 515,305 568,295 Z"
          fill="url(#pathGrad)"
          filter="url(#pathShadow)"
        />

        {/* Stepping Stones */}
        <ellipse cx="478" cy="542" rx="30" ry="12" fill="#838B8D" />
        <ellipse cx="478" cy="536" rx="28" ry="10" fill="#B8B8B8" />

        <ellipse cx="410" cy="482" rx="24" ry="9" fill="#838B8D" />
        <ellipse cx="410" cy="477" rx="22" ry="8" fill="#B8B8B8" />

        <ellipse cx="540" cy="404" rx="20" ry="8" fill="#838B8D" />
        <ellipse cx="540" cy="400" rx="18" ry="7" fill="#B8B8B8" />

        <ellipse cx="520" cy="340" rx="14" ry="6" fill="#838B8D" />
        <ellipse cx="520" cy="337" rx="13" ry="5" fill="#B8B8B8" />
      </svg>

      <div
        className="awards-stage__stack"
        role="region"
        aria-roledescription="carousel"
        aria-label="Awards and recognitions"
      >
        {AWARDS.map((award, idx) => {
          const posClass = getPositionClass(idx);
          const isActive = idx === activeIndex;

          return (
            <article
              key={award.id}
              className={`award-card ${posClass}`}
              aria-hidden={!isActive}
              onClick={() => {
                if (!isActive) setActiveIndex(idx);
              }}
            >
              <div className="award-card__grid">
                <div className="award-card__media">
                  <SmartImage
                    src={award.image}
                    alt={award.imageAlt}
                    fallbackLabel={award.title}
                  />
                </div>

                <div className="award-card__content">
                  <div className="award-card__header">
                    <MedalIcon size={26} />
                    <h3 className="award-card__title">{award.title}</h3>
                  </div>

                  <div className="award-card__hosts">
                    {award.hosts.map((host) => (
                      <div className="award-card__host-pill" key={host}>
                        <span>{host}</span>
                      </div>
                    ))}
                  </div>

                  <div className="award-card__hosted-by">
                    <span className="award-card__hosted-dot" aria-hidden="true">
                      <HostPinIcon size={10} />
                    </span>
                    <span>Hosted by</span>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="awards-stage__controls">
        <button
          type="button"
          className="awards-stage__btn"
          onClick={goPrev}
          aria-label="Previous recognition"
        >
          ‹
        </button>

        <div className="awards-stage__dots">
          {AWARDS.map((award, idx) => (
            <button
              key={award.id}
              type="button"
              className={`awards-stage__dot ${
                idx === activeIndex ? 'awards-stage__dot--active' : ''
              }`}
              aria-label={`Show ${award.title}`}
              aria-current={idx === activeIndex ? 'true' : undefined}
              onClick={() => setActiveIndex(idx)}
            />
          ))}
        </div>

        <button
          type="button"
          className="awards-stage__btn"
          onClick={goNext}
          aria-label="Next recognition"
        >
          ›
        </button>
      </div>
    </div>
  );
}
