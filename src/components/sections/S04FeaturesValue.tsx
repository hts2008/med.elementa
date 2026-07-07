'use client';

import { useEffect, useRef, useCallback } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap-config';
import { useCursorContext } from '@/lib/cursor-context';
import { FEATURES, VALUES } from '@/lib/constants';
import styles from './S04FeaturesValue.module.css';

/* ============================================
   SVG ICONS — Inline with stroke animation
   ============================================ */

function IconSoft({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Wavy lines representing softness */}
      <path
        d="M8 16 C14 12, 18 20, 24 16 C30 12, 34 20, 40 16"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M8 24 C14 20, 18 28, 24 24 C30 20, 34 28, 40 24"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M8 32 C14 28, 18 36, 24 32 C30 28, 34 36, 40 32"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconSmooth({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Flat horizontal lines representing smooth surface */}
      <line x1="6" y1="16" x2="42" y2="16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <line x1="6" y1="24" x2="42" y2="24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <line x1="6" y1="32" x2="42" y2="32" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      {/* Subtle smoothness indicator */}
      <circle cx="24" cy="24" r="1.5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function IconBreathable({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Dots with arrows — airflow */}
      <circle cx="14" cy="20" r="3" stroke="currentColor" strokeWidth="2" />
      <circle cx="24" cy="14" r="3" stroke="currentColor" strokeWidth="2" />
      <circle cx="34" cy="20" r="3" stroke="currentColor" strokeWidth="2" />
      {/* Upward arrows (airflow) */}
      <path d="M14 28 L14 36" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M11 33 L14 36 L17 33" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M24 22 L24 30" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M21 27 L24 30 L27 27" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M34 28 L34 36" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M31 33 L34 36 L37 33" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IconAbsorbency({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Droplet */}
      <path
        d="M24 8 C24 8, 14 22, 14 28 C14 33.5 18.5 38 24 38 C29.5 38 34 33.5 34 28 C34 22, 24 8, 24 8Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Downward arrow inside */}
      <path d="M24 22 L24 32" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M20 28 L24 32 L28 28" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const ICON_MAP: Record<string, React.FC<{ className?: string }>> = {
  soft: IconSoft,
  smooth: IconSmooth,
  breathable: IconBreathable,
  absorbency: IconAbsorbency,
};

/* ============================================
   COMPONENT
   ============================================ */

export default function S04FeaturesValue() {
  const sectionRef = useRef<HTMLElement>(null);
  const featuresBlockRef = useRef<HTMLDivElement>(null);
  const valuesBlockRef = useRef<HTMLDivElement>(null);
  const iconRefs = useRef<(HTMLDivElement | null)[]>([]);
  const featureCardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const valueCardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const { setCursor, resetCursor } = useCursorContext();

  /* --- Ref setters --- */
  const setIconRef = useCallback((index: number) => (el: HTMLDivElement | null) => {
    iconRefs.current[index] = el;
  }, []);

  const setFeatureCardRef = useCallback((index: number) => (el: HTMLDivElement | null) => {
    featureCardRefs.current[index] = el;
  }, []);

  const setValueCardRef = useCallback((index: number) => (el: HTMLDivElement | null) => {
    valueCardRefs.current[index] = el;
  }, []);

  /* --- Hover handlers --- */
  const handleFeatureEnter = useCallback(() => {
    setCursor('card', '');
  }, [setCursor]);

  const handleFeatureLeave = useCallback(() => {
    resetCursor();
  }, [resetCursor]);

  const handleValueEnter = useCallback(() => {
    setCursor('card', '');
  }, [setCursor]);

  const handleValueLeave = useCallback(() => {
    resetCursor();
  }, [resetCursor]);

  /* --- GSAP Timeline --- */
  useEffect(() => {
    const ctx = gsap.context(() => {
      const section = sectionRef.current;
      if (!section) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
          pin: true,
        },
      });

      // 0%: Title mask reveal
      tl.fromTo(
        `.${styles.label}`,
        { clipPath: 'inset(100% 0 0 0)' },
        { clipPath: 'inset(0% 0 0 0)', duration: 0.08 },
        0,
      );
      tl.fromTo(
        `.${styles.title}`,
        { clipPath: 'inset(100% 0 0 0)' },
        { clipPath: 'inset(0% 0 0 0)', duration: 0.12 },
        0.04,
      );

      // 20%: Features block appears
      tl.fromTo(
        featuresBlockRef.current,
        { opacity: 0, y: 60 },
        { opacity: 1, y: 0, duration: 0.1, ease: 'power2.out' },
        0.2,
      );

      // 30-60%: Each icon draws one by one (stroke-dashoffset)
      const iconEls = iconRefs.current.filter(Boolean);
      iconEls.forEach((iconEl, i) => {
        if (!iconEl) return;
        const paths = iconEl.querySelectorAll('path, line, circle, polyline, polygon');
        paths.forEach((path) => {
          const pathEl = path as SVGGeometryElement;
          const length = pathEl.getTotalLength ? pathEl.getTotalLength() : 200;
          gsap.set(pathEl, {
            strokeDasharray: length,
            strokeDashoffset: length,
          });
          tl.to(
            pathEl,
            {
              strokeDashoffset: 0,
              duration: 0.075,
              ease: 'power2.inOut',
            },
            0.3 + i * 0.075,
          );
        });
      });

      // 70%: Features slides up, values appear
      tl.to(
        featuresBlockRef.current,
        { y: -80, duration: 0.1, ease: 'power2.in' },
        0.65,
      );

      // 80%: Value cards appear with stagger
      const valueEls = valueCardRefs.current.filter(Boolean);
      tl.fromTo(
        valueEls,
        { opacity: 0, y: 50, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.12,
          stagger: 0.03,
          ease: 'power2.out',
        },
        0.78,
      );

      // 100%: Cards scale to 0.98
      tl.to(
        valueEls,
        { scale: 0.98, duration: 0.05 },
        0.95,
      );

      // Feature card hover CSS effects are handled via CSS
      // Add hover animations for feature cards
      featureCardRefs.current.forEach((card) => {
        if (!card) return;
        const iconWrapper = card.querySelector(`.${styles.featureIcon}`);
        card.addEventListener('mouseenter', () => {
          gsap.to(card, {
            borderColor: 'rgba(184, 134, 11, 0.5)',
            boxShadow: '0 0 20px rgba(184, 134, 11, 0.15)',
            duration: 0.3,
            ease: 'power2.out',
          });
          if (iconWrapper) {
            gsap.to(iconWrapper, { scale: 1.06, duration: 0.3, ease: 'power2.out' });
          }
        });
        card.addEventListener('mouseleave', () => {
          gsap.to(card, {
            borderColor: 'rgba(184, 134, 11, 0.2)',
            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.04)',
            duration: 0.3,
            ease: 'power2.out',
          });
          if (iconWrapper) {
            gsap.to(iconWrapper, { scale: 1, duration: 0.3, ease: 'power2.out' });
          }
        });
      });

      // Value card hover animations
      valueCardRefs.current.forEach((card) => {
        if (!card) return;
        card.addEventListener('mouseenter', () => {
          gsap.to(card, {
            y: -8,
            boxShadow: '0 12px 32px rgba(0, 0, 0, 0.12)',
            duration: 0.3,
            ease: 'power2.out',
          });
        });
        card.addEventListener('mouseleave', () => {
          gsap.to(card, {
            y: 0,
            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.04)',
            duration: 0.3,
            ease: 'power2.out',
          });
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className={styles.section} id="features-value">
      {/* Header */}
      <div className={styles.header}>
        <span className={styles.label}>CORE VALUE</span>
        <h2 className={styles.title}>Plain 11092</h2>
      </div>

      {/* Features block */}
      <div ref={featuresBlockRef} className={styles.featuresBlock}>
        <div className={styles.featuresGrid}>
          {FEATURES.map((feature, index) => {
            const IconComponent = ICON_MAP[feature.icon];
            return (
              <div
                key={feature.title}
                ref={setFeatureCardRef(index)}
                className={styles.featureCard}
                onMouseEnter={handleFeatureEnter}
                onMouseLeave={handleFeatureLeave}
              >
                <div
                  ref={setIconRef(index)}
                  className={styles.featureIcon}
                >
                  {IconComponent && <IconComponent className={styles.iconSvg} />}
                </div>
                <h3 className={styles.featureTitle}>{feature.title}</h3>
                <p className={styles.featureDescription}>{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Values block */}
      <div ref={valuesBlockRef} className={styles.valuesBlock}>
        <div className={styles.valuesGrid}>
          {VALUES.map((value, index) => (
            <div
              key={value.title}
              ref={setValueCardRef(index)}
              className={styles.valueCard}
              onMouseEnter={handleValueEnter}
              onMouseLeave={handleValueLeave}
            >
              <span className={styles.valueIndex}>
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className={styles.valueTitle}>{value.title}</h3>
              <p className={styles.valueDescription}>{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
