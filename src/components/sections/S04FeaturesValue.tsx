'use client';

import { useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import { gsap, ScrollTrigger } from '@/lib/gsap-config';
import { useCursorContext } from '@/lib/cursor-context';
import { FEATURES, VALUES } from '@/lib/constants';
import styles from './S04FeaturesValue.module.css';

/* ============================================
   INLINE SVG ICONS — Amber stroke, no fill
   ============================================ */

function SoftIcon() {
  return (
    <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className={styles.iconSvg}>
      <circle cx="24" cy="24" r="22" stroke="currentColor" strokeWidth="1.2" />
      <path
        d="M24 36c-6 0-10-3-10-7s4-5 4-9c0-3 2-6 6-6s6 3 6 6c0 4 4 5 4 9s-4 7-10 7z"
        stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"
      />
      <path d="M20 18c-2 1-3 3-3 5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M30 14c2 2 3 4 3 5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M17 12c-1-2 0-4 2-5" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      <path d="M31 12c1-2 0-4-2-5" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
    </svg>
  );
}

function SmoothIcon() {
  return (
    <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className={styles.iconSvg}>
      <circle cx="24" cy="24" r="22" stroke="currentColor" strokeWidth="1.2" />
      <line x1="14" y1="14" x2="14" y2="34" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="20" y1="14" x2="20" y2="34" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="26" y1="14" x2="26" y2="34" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="32" y1="14" x2="32" y2="34" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="10" y1="18" x2="38" y2="18" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="10" y1="24" x2="38" y2="24" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="10" y1="30" x2="38" y2="30" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

function BreathableIcon() {
  return (
    <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className={styles.iconSvg}>
      <circle cx="24" cy="24" r="22" stroke="currentColor" strokeWidth="1.2" />
      <path d="M18 32l6-8 6 8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M20 28l4-5.5 4 5.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M24 12v6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M20 14l4 4 4-4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M16 16l2 2" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      <path d="M32 16l-2 2" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
    </svg>
  );
}

function AbsorbencyIcon() {
  return (
    <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className={styles.iconSvg}>
      <circle cx="24" cy="24" r="22" stroke="currentColor" strokeWidth="1.2" />
      <path
        d="M24 12c0 0-8 8-8 14a8 8 0 0016 0c0-6-8-14-8-14z"
        stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"
      />
      <path d="M20 28a4 4 0 004 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

function ComfortIcon() {
  return (
    <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={styles.valueIconSvg}>
      <circle cx="20" cy="10" r="5" stroke="currentColor" strokeWidth="1.3" />
      <path d="M10 32c0-5.5 4.5-10 10-10s10 4.5 10 10" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M16 22l-2 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M24 22l2 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="20" cy="10" r="2" stroke="currentColor" strokeWidth="0.8" />
    </svg>
  );
}

function HospitalIcon() {
  return (
    <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={styles.valueIconSvg}>
      <rect x="8" y="12" width="24" height="22" rx="2" stroke="currentColor" strokeWidth="1.3" />
      <rect x="14" y="6" width="12" height="8" rx="1" stroke="currentColor" strokeWidth="1.3" />
      <line x1="20" y1="8" x2="20" y2="12" stroke="currentColor" strokeWidth="1.3" />
      <line x1="17" y1="10" x2="23" y2="10" stroke="currentColor" strokeWidth="1.3" />
      <rect x="16" y="26" width="8" height="8" stroke="currentColor" strokeWidth="1.2" />
      <rect x="12" y="18" width="4" height="4" stroke="currentColor" strokeWidth="1" />
      <rect x="24" y="18" width="4" height="4" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={styles.valueIconSvg}>
      <path
        d="M20 4L6 10v10c0 9 6 15 14 18 8-3 14-9 14-18V10L20 4z"
        stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"
      />
      <polyline points="14,20 18,24 26,16" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ScalableIcon() {
  return (
    <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={styles.valueIconSvg}>
      <rect x="4" y="20" width="12" height="12" rx="2" stroke="currentColor" strokeWidth="1.3" />
      <rect x="20" y="20" width="12" height="12" rx="2" stroke="currentColor" strokeWidth="1.3" />
      <rect x="12" y="8" width="12" height="12" rx="2" stroke="currentColor" strokeWidth="1.3" />
      <line x1="18" y1="20" x2="14" y2="20" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      <line x1="24" y1="20" x2="22" y2="20" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
    </svg>
  );
}

const FEATURE_ICONS = [SoftIcon, SmoothIcon, BreathableIcon, AbsorbencyIcon];
const VALUE_ICONS = [ComfortIcon, HospitalIcon, ShieldIcon, ScalableIcon];

/* ============================================
   COMPONENT
   ============================================ */

export default function S04FeaturesValue() {
  const sectionRef = useRef<HTMLElement>(null);
  const featureCardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const valueCardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const { setCursor, resetCursor } = useCursorContext();

  const setFeatureRef = useCallback((el: HTMLDivElement | null, i: number) => {
    featureCardsRef.current[i] = el;
  }, []);

  const setValueRef = useCallback((el: HTMLDivElement | null, i: number) => {
    valueCardsRef.current[i] = el;
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          pin: true,
          scrub: 1,
        },
      });

      /* --- Phase 1: Fabric image appears FIRST (0.00 - 0.15) --- */
      tl.fromTo(
        `.${styles.fabricDecor}`,
        { opacity: 0, scale: 1.15 },
        { opacity: 0.4, scale: 1, duration: 0.15, ease: 'power2.out' },
        0
      );

      /* --- Phase 2: Logo, label, headline (0.10 - 0.25) --- */
      tl.fromTo(
        `.${styles.logoSmall}`,
        { opacity: 0 },
        { opacity: 1, duration: 0.06 },
        0.10
      );

      tl.fromTo(
        `.${styles.label}`,
        { clipPath: 'inset(100% 0 0 0)', opacity: 0 },
        { clipPath: 'inset(0% 0 0 0)', opacity: 1, duration: 0.08 },
        0.12
      );

      tl.fromTo(
        `.${styles.headline}`,
        { clipPath: 'inset(100% 0 0 0)', opacity: 0 },
        { clipPath: 'inset(0% 0 0 0)', opacity: 1, duration: 0.1 },
        0.16
      );

      /* --- Phase 3: Features container + icons stagger (0.25 - 0.50) --- */
      tl.fromTo(
        `.${styles.featuresContainer}`,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.12 },
        0.25
      );

      /* Feature icons stroke draw one by one */
      const featureIcons = section.querySelectorAll(`.${styles.featureCard} .${styles.iconSvg}`);
      featureIcons.forEach((icon, i) => {
        const paths = icon.querySelectorAll('path, line, circle, rect, polyline, polygon');
        paths.forEach((path) => {
          const el = path as SVGGeometryElement;
          const length = el.getTotalLength ? el.getTotalLength() : 200;
          gsap.set(el, { strokeDasharray: length, strokeDashoffset: length });
        });

        tl.to(
          paths,
          { strokeDashoffset: 0, duration: 0.08, stagger: 0.01 },
          0.30 + i * 0.05
        );
      });

      /* Feature titles stagger */
      tl.fromTo(
        `.${styles.featureTitle}`,
        { clipPath: 'inset(100% 0 0 0)', opacity: 0 },
        { clipPath: 'inset(0% 0 0 0)', opacity: 1, duration: 0.06, stagger: 0.04 },
        0.34
      );

      tl.fromTo(
        `.${styles.featureDesc}`,
        { opacity: 0 },
        { opacity: 1, duration: 0.06, stagger: 0.04 },
        0.40
      );

      /* --- Phase 4: Value container + cards stagger (0.50 - 0.75) --- */
      tl.fromTo(
        `.${styles.valuesContainer}`,
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.12 },
        0.50
      );

      /* Value cards stagger */
      const valueCards = section.querySelectorAll(`.${styles.valueCard}`);
      const valueIcons = section.querySelectorAll(`.${styles.valueCard} .${styles.valueIconSvg}`);

      tl.fromTo(
        valueCards,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.1, stagger: 0.05 },
        0.54
      );

      /* Value icons stroke draw */
      valueIcons.forEach((icon, i) => {
        const paths = icon.querySelectorAll('path, line, circle, rect, polyline, polygon');
        paths.forEach((path) => {
          const el = path as SVGGeometryElement;
          const length = el.getTotalLength ? el.getTotalLength() : 150;
          gsap.set(el, { strokeDasharray: length, strokeDashoffset: length });
        });

        tl.to(
          paths,
          { strokeDashoffset: 0, duration: 0.08, stagger: 0.01 },
          0.56 + i * 0.04
        );
      });

      /* Value text stagger */
      tl.fromTo(
        `.${styles.valueTitle}`,
        { clipPath: 'inset(100% 0 0 0)', opacity: 0 },
        { clipPath: 'inset(0% 0 0 0)', opacity: 1, duration: 0.06, stagger: 0.04 },
        0.60
      );

      tl.fromTo(
        `.${styles.valueDesc}`,
        { opacity: 0 },
        { opacity: 1, duration: 0.06, stagger: 0.04 },
        0.66
      );

      /* --- Hold final state --- */
      tl.to({}, { duration: 0.2 }, 0.8);
    }, section);

    return () => ctx.revert();
  }, []);

  /* --- Hover handlers --- */
  const handleFeatureEnter = useCallback(() => {
    setCursor('card');
  }, [setCursor]);

  const handleValueEnter = useCallback(() => {
    setCursor('card');
  }, [setCursor]);

  const handleLeave = useCallback(() => {
    resetCursor();
  }, [resetCursor]);

  return (
    <section ref={sectionRef} className={styles.section} id="scene-04-core-value">
      <div className={styles.viewport}>
        {/* Decorative fabric image — center-right, extends beyond edge */}
        <div className={styles.fabricDecor}>
          <Image
            src="/assets/fabric-macro-02.png"
            alt="Fabric texture detail"
            width={680}
            height={780}
            quality={85}
            priority={false}
          />
          <div className={styles.fabricOverlay} />
        </div>

        {/* Header row */}
        <div className={styles.headerRow}>
          <div className={styles.headerLeft}>
            <span className={styles.logoSmall}>ELEMENTA MED</span>
            <span className={styles.label}>CORE VALUE</span>
            <h2 className={styles.headline}>Plain 11092</h2>
          </div>
        </div>

        {/* FEATURES section — warm beige container card, 4 columns */}
        <div className={styles.featuresContainer}>
          <h3 className={styles.blockLabel}>FEATURES</h3>
          <div className={styles.featuresGrid}>
            {FEATURES.map((feature, i) => {
              const IconComp = FEATURE_ICONS[i];
              return (
                <div
                  key={feature.title}
                  className={styles.featureCard}
                  ref={(el) => setFeatureRef(el, i)}
                  onMouseEnter={handleFeatureEnter}
                  onMouseLeave={handleLeave}
                >
                  <div className={styles.iconWrapper}>
                    <IconComp />
                  </div>
                  <span className={styles.featureTitle}>{feature.title}</span>
                  <span className={styles.featureDesc}>{feature.description}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* VALUE section — warm beige container card, 2x2 grid */}
        <div className={styles.valuesContainer}>
          <h3 className={styles.blockLabel}>VALUE</h3>
          <div className={styles.valuesGrid}>
            {VALUES.map((value, i) => {
              const IconComp = VALUE_ICONS[i];
              return (
                <div
                  key={value.title}
                  className={styles.valueCard}
                  ref={(el) => setValueRef(el, i)}
                  onMouseEnter={handleValueEnter}
                  onMouseLeave={handleLeave}
                >
                  <div className={styles.valueIconWrapper}>
                    <IconComp />
                  </div>
                  <div className={styles.valueTextGroup}>
                    <span className={styles.valueTitle}>{value.title}</span>
                    <span className={styles.valueDesc}>{value.description}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
