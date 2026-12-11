import { useEffect, useMemo, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

interface Star {
  x: number;
  y: number;
  size: number;
  opacity: number;
  core: string;
  glow: string;
  flicker: number;
  spike: boolean;
}

const mulberry32 = (seed: number) => {
  let value = seed >>> 0;
  return () => {
    value |= 0;
    value = (value + 0x6d2b79f5) | 0;
    let t = Math.imul(value ^ (value >>> 15), 1 | value);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

const buildStars = (count: number): Star[] => {
  return Array.from({ length: count }, (_, index) => {
    const random = mulberry32(index * 2654435761 + 0x5f356495);
    const luminance = Math.pow(random(), 2.7);
    const size = 0.7 + luminance * 2.1;
    const opacity = Math.min(1, Math.max(0.1, 0.28 + luminance * 0.72 + (random() - 0.5) * 0.2));
    const hue = random();

    let core = '#ffffff';
    let glowRgb = '255,255,255';
    if (hue < 0.15) {
      core = '#bfd0ff';
      glowRgb = '173,196,255';
    } else if (hue < 0.23) {
      core = '#ffe7c4';
      glowRgb = '255,208,158';
    } else if (hue < 0.36) {
      core = '#e3e9ff';
      glowRgb = '210,222,255';
    }

    const glow = luminance > 0.35
      ? `0 0 ${size * 1.6}px rgba(${glowRgb},0.5), 0 0 ${size * 4}px rgba(${glowRgb},0.25), 0 0 ${size * 9}px rgba(${glowRgb},0.1)`
      : 'none';

    const flickerRoll = random();

    return {
      x: random() * 100,
      y: random() * 100,
      size,
      opacity,
      core,
      glow,
      flicker: flickerRoll < 0.3 ? 0 : flickerRoll < 0.6 ? 0.35 : 0.7 + random() * 0.3,
      spike: luminance > 0.9,
    };
  });
};

const ParticleBackground = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const stars = useMemo(() => buildStars(220), []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const container = containerRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timelines: gsap.core.Timeline[] = [];

    if (!reducedMotion) {
      const starElements = container.querySelectorAll<HTMLElement>('.portfolio-star');

      starElements.forEach((starElement, index) => {
        const star = stars[index];
        if (!star || star.flicker === 0) return;

        const timeline = gsap.timeline({ repeat: -1, repeatDelay: gsap.utils.random(0.4, 2.2) });
        const dip = star.flicker * (0.15 + star.opacity * 0.55);

        timeline
          .to(starElement, {
            opacity: Math.max(0.06, star.opacity - dip),
            duration: gsap.utils.random(0.18, 0.7),
            ease: 'sine.inOut',
          })
          .to(starElement, {
            opacity: star.opacity,
            duration: gsap.utils.random(0.35, 1.2),
            ease: 'sine.inOut',
          });

        timelines.push(timeline);
      });

      gsap.to(container.querySelectorAll('.particle-layer')[0], {
        y: -40,
        ease: 'none',
        scrollTrigger: {
          trigger: document.documentElement,
          start: 0,
          end: 'max',
          scrub: 0.8,
        },
      });

      gsap.to(container.querySelectorAll('.particle-layer')[1], {
        y: -90,
        ease: 'none',
        scrollTrigger: {
          trigger: document.documentElement,
          start: 0,
          end: 'max',
          scrub: 0.8,
        },
      });
    }

    return () => {
      timelines.forEach((timeline) => timeline.kill());
      ScrollTrigger.getAll().forEach((trigger) => {
        if (trigger.trigger === document.documentElement) trigger.kill();
      });
    };
  }, [stars]);

  const renderStars = (layerIndex: number) =>
    stars
      .filter((_, index) => index % 2 === layerIndex)
      .map((star, index) => (
        <div
          key={`${layerIndex}-${index}`}
          className="portfolio-star"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: star.size,
            height: star.size,
            background: star.core,
            boxShadow: star.glow,
            opacity: star.opacity,
          }}
        >
          {star.spike && (
            <>
              <span className="portfolio-star-spike" style={{ width: star.size * 7, background: `linear-gradient(90deg, transparent, ${star.core}, transparent)` }} />
              <span className="portfolio-star-spike portfolio-star-spike-v" style={{ width: star.size * 7, background: `linear-gradient(90deg, transparent, ${star.core}, transparent)` }} />
            </>
          )}
        </div>
      ));

  return (
    <div ref={containerRef} className="particle-background" aria-hidden="true">
      {[0, 1].map((layerIndex) => (
        <div className="particle-layer" key={layerIndex}>
          {renderStars(layerIndex)}
        </div>
      ))}
    </div>
  );
};

export default ParticleBackground;
