'use client';

import { useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import { gsap, ScrollTrigger } from '@/lib/gsap-config';
import { useCursorContext } from '@/lib/cursor-context';
import { PATIENT_APPAREL, HOSPITAL_BEDDING } from '@/lib/constants';
import styles from './S06PatientCare.module.css';

/* ============================================
   CONSTANTS
   ============================================ */

const APPAREL_IMAGES: string[] = [
  '/assets/patient-top.png',
  '/assets/patient-pants.png',
  '/assets/inpatient-set.png',
];

const BEDDING_IMAGES: string[] = [
  '/assets/bed-sheet.png',
  '/assets/pillowcase.png',
  '/assets/cover-sheet.png',
  '/assets/mattress-cover.png',
];

const VALUE_ITEMS = [
  { icon: 'design', text: 'Coordinated design' },
  { icon: 'easy', text: 'Easy to use' },
  { icon: 'ops', text: 'Suitable for operations' },
  { icon: 'ux', text: 'Supports user experience' },
];

/* ============================================
   VALUE STRIP ICONS
   ============================================ */

function DesignIcon() {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={styles.valueIcon}>
      <rect x="4" y="4" width="10" height="10" rx="2" stroke="currentColor" strokeWidth="1.3" />
      <rect x="18" y="4" width="10" height="10" rx="2" stroke="currentColor" strokeWidth="1.3" />
      <rect x="4" y="18" width="10" height="10" rx="2" stroke="currentColor" strokeWidth="1.3" />
      <rect x="18" y="18" width="10" height="10" rx="2" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

function EasyIcon() {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={styles.valueIcon}>
      <circle cx="16" cy="16" r="12" stroke="currentColor" strokeWidth="1.3" />
      <polyline points="10,16 14,20 22,12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function OpsIcon() {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={styles.valueIcon}>
      <circle cx="16" cy="16" r="6" stroke="currentColor" strokeWidth="1.3" />
      <path d="M16 4v4M16 24v4M4 16h4M24 16h4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M7.5 7.5l3 3M21.5 21.5l3 3M7.5 24.5l3-3M21.5 10.5l3-3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

function UxIcon() {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={styles.valueIcon}>
      <path d="M16 4l3 6h7l-5.5 4 2 7L16 17l-6.5 4 2-7L6 10h7l3-6z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
    </svg>
  );
}

const VALUE_ICON_MAP: Record<string, React.FC> = {
  design: DesignIcon,
  easy: EasyIcon,
  ops: OpsIcon,
  ux: UxIcon,
};

/* ============================================
   COMPONENT
   ============================================ */

export default function S06PatientCare() {
  const sectionRef = useRef<HTMLElement>(null);
  const { setCursor, resetCursor } = useCursorContext();

  const handleCardEnter = useCallback(() => {
    setCursor('card');
  }, [setCursor]);

  const handleCardLeave = useCallback(() => {
    resetCursor();
  }, [resetCursor]);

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

      /* --- Label reveal --- */
      tl.fromTo(
        `.${styles.label}`,
        { clipPath: 'inset(100% 0 0 0)', opacity: 0 },
        { clipPath: 'inset(0% 0 0 0)', opacity: 1, duration: 0.07 },
        0
      );

      /* --- Headline reveal --- */
      tl.fromTo(
        `.${styles.headline}`,
        { clipPath: 'inset(100% 0 0 0)', opacity: 0 },
        { clipPath: 'inset(0% 0 0 0)', opacity: 1, duration: 0.1 },
        0.05
      );

      /* --- Apparel container draw in (border + bg fade) --- */
      tl.fromTo(
        `.${styles.apparelBlock}`,
        { opacity: 0, x: -30 },
        { opacity: 1, x: 0, duration: 0.12 },
        0.14
      );

      /* --- Apparel block label --- */
      tl.fromTo(
        `.${styles.apparelBlockLabel}`,
        { clipPath: 'inset(100% 0 0 0)' },
        { clipPath: 'inset(0% 0 0 0)', duration: 0.08 },
        0.16
      );

      /* --- Apparel items stagger --- */
      const apparelCards = section.querySelectorAll(`.${styles.apparelCard}`);
      tl.fromTo(
        apparelCards,
        { opacity: 0, y: 30, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 0.1, stagger: 0.05 },
        0.20
      );

      /* --- Bedding container slides in --- */
      tl.fromTo(
        `.${styles.beddingBlock}`,
        { opacity: 0, x: 30 },
        { opacity: 1, x: 0, duration: 0.12 },
        0.30
      );

      /* --- Bedding block label --- */
      tl.fromTo(
        `.${styles.beddingBlockLabel}`,
        { clipPath: 'inset(100% 0 0 0)' },
        { clipPath: 'inset(0% 0 0 0)', duration: 0.08 },
        0.32
      );

      /* --- Bedding items stagger --- */
      const beddingCards = section.querySelectorAll(`.${styles.beddingCard}`);
      tl.fromTo(
        beddingCards,
        { opacity: 0, y: 30, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 0.1, stagger: 0.05 },
        0.36
      );

      /* --- Card texts --- */
      tl.fromTo(
        `.${styles.productName}`,
        { clipPath: 'inset(100% 0 0 0)' },
        { clipPath: 'inset(0% 0 0 0)', duration: 0.06, stagger: 0.03 },
        0.42
      );

      tl.fromTo(
        `.${styles.productDesc}`,
        { opacity: 0 },
        { opacity: 1, duration: 0.06, stagger: 0.03 },
        0.48
      );

      /* --- Value strip --- */
      tl.fromTo(
        `.${styles.valueStrip}`,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.12 },
        0.60
      );

      tl.fromTo(
        `.${styles.valueItem}`,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.08, stagger: 0.04 },
        0.64
      );

      /* --- Hold --- */
      tl.to({}, { duration: 0.2 }, 0.8);
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className={styles.section} id="scene-06-patient-care">
      <div className={styles.viewport}>
        {/* Header */}
        <div className={styles.header}>
          <span className={styles.label}>APPLICATION 02</span>
          <h2 className={styles.headline}>Patient Care</h2>
        </div>

        {/* Content: Two blocks side by side */}
        <div className={styles.contentRow}>
          {/* Left: Patient Apparel */}
          <div className={styles.apparelBlock}>
            <span className={`${styles.blockLabel} ${styles.apparelBlockLabel}`}>
              01 PATIENT APPAREL
            </span>
            <div className={styles.apparelGrid}>
              {PATIENT_APPAREL.map((item, i) => (
                <div
                  key={item.title}
                  className={styles.apparelCard}
                  onMouseEnter={handleCardEnter}
                  onMouseLeave={handleCardLeave}
                >
                  <div className={styles.productImageWrap}>
                    <Image
                      src={APPAREL_IMAGES[i]}
                      alt={item.title}
                      width={200}
                      height={200}
                      quality={85}
                      className={styles.productImage}
                    />
                  </div>
                  <span className={styles.productName}>{item.title}</span>
                  <span className={styles.productDesc}>{item.description}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Hospital Bedding */}
          <div className={styles.beddingBlock}>
            <span className={`${styles.blockLabel} ${styles.beddingBlockLabel}`}>
              02 HOSPITAL BEDDING
            </span>
            <div className={styles.beddingGrid}>
              {HOSPITAL_BEDDING.map((item, i) => (
                <div
                  key={item.title}
                  className={styles.beddingCard}
                  onMouseEnter={handleCardEnter}
                  onMouseLeave={handleCardLeave}
                >
                  <div className={styles.productImageWrap}>
                    <Image
                      src={BEDDING_IMAGES[i]}
                      alt={item.title}
                      width={180}
                      height={180}
                      quality={85}
                      className={styles.productImage}
                    />
                  </div>
                  <span className={styles.productName}>{item.title}</span>
                  <span className={styles.productDesc}>{item.description}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Value Strip */}
        <div className={styles.valueStrip}>
          {VALUE_ITEMS.map((item) => {
            const IconComp = VALUE_ICON_MAP[item.icon];
            return (
              <div key={item.icon} className={styles.valueItem}>
                <div className={styles.valueIconWrap}>
                  <IconComp />
                </div>
                <span className={styles.valueText}>{item.text}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
