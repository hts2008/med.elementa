'use client';

import { useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import { gsap, ScrollTrigger } from '@/lib/gsap-config';
import { useCursorContext } from '@/lib/cursor-context';
import { PATIENT_APPAREL, HOSPITAL_BEDDING } from '@/lib/constants';
import styles from './S06PatientCare.module.css';

/* ============================================
   CONSTANTS — 7 products merged with images
   ============================================ */

interface ProductItem {
  id: string;
  title: string;
  description: string;
  image: string;
  slideDir: 'left' | 'right';
}

const ALL_PRODUCTS: ProductItem[] = [
  // Patient Apparel
  { id: '01', title: 'Patient Top', description: 'Easy to wear, easy to remove.', image: '/assets/patient-top.png', slideDir: 'right' },
  { id: '02', title: 'Patient Pants', description: 'Comfortable for movement, easy to use.', image: '/assets/patient-pants.png', slideDir: 'left' },
  { id: '03', title: 'Inpatient Set', description: 'Coordinated, presentable, suitable for daily use.', image: '/assets/inpatient-set.png', slideDir: 'right' },
  // Hospital Bedding
  { id: '04', title: 'Bed Sheet', description: 'Secure fit, low wrinkling, colorfast.', image: '/assets/bed-sheet.png', slideDir: 'left' },
  { id: '05', title: 'Pillowcase', description: 'Soft, breathable, supports absorbency.', image: '/assets/pillowcase.png', slideDir: 'right' },
  { id: '06', title: 'Cover Sheet', description: 'Lightweight, durable, easy to fold.', image: '/assets/cover-sheet.png', slideDir: 'left' },
  { id: '07', title: 'Mattress Cover', description: 'Protects the mattress, durable, easy to clean.', image: '/assets/mattress-cover.png', slideDir: 'right' },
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

      /* === Phase 1: Central fabric column appears (0.00 - 0.15) === */
      tl.fromTo(
        `.${styles.fabricColumn}`,
        { opacity: 0, scale: 1.1 },
        { opacity: 0.35, scale: 1, duration: 0.15, ease: 'power2.out' },
        0
      );

      /* === Phase 2: Title reveals (0.15 - 0.25) === */
      tl.fromTo(
        `.${styles.label}`,
        { clipPath: 'inset(100% 0 0 0)', opacity: 0 },
        { clipPath: 'inset(0% 0 0 0)', opacity: 1, duration: 0.06 },
        0.15
      );

      tl.fromTo(
        `.${styles.headline}`,
        { clipPath: 'inset(100% 0 0 0)', opacity: 0 },
        { clipPath: 'inset(0% 0 0 0)', opacity: 1, duration: 0.08 },
        0.17
      );

      tl.fromTo(
        `.${styles.glassBadge}`,
        { opacity: 0, y: -10 },
        { opacity: 1, y: 0, duration: 0.06, stagger: 0.03 },
        0.20
      );

      /* === Phase 3-7: Cards stagger alternating left/right (0.25 - 0.80) === */
      const cards = section.querySelectorAll(`.${styles.card}`);
      const slideDirections = ALL_PRODUCTS.map(p => p.slideDir);

      /* Each card gets ~0.08 of timeline, spread across 0.25 - 0.80 */
      const cardStartTime = 0.25;
      const cardInterval = 0.075;

      cards.forEach((card, i) => {
        const dir = slideDirections[i];
        const fromX = dir === 'left' ? -70 : 70;
        const t = cardStartTime + i * cardInterval;

        tl.fromTo(
          card,
          { opacity: 0, x: fromX, scale: 0.95 },
          { opacity: 1, x: 0, scale: 1, duration: 0.10, ease: 'power2.out' },
          t
        );
      });

      /* === Phase 8: Value strip (0.85 - 1.0) === */
      tl.fromTo(
        `.${styles.valueStrip}`,
        { opacity: 0, y: 25 },
        { opacity: 1, y: 0, duration: 0.10 },
        0.85
      );

      tl.fromTo(
        `.${styles.valueItem}`,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.06, stagger: 0.03 },
        0.87
      );

      /* Footer */
      tl.fromTo(
        `.${styles.footer}`,
        { opacity: 0 },
        { opacity: 1, duration: 0.06 },
        0.92
      );

      /* Hold */
      tl.to({}, { duration: 0.06 }, 0.96);
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className={styles.section} id="scene-06-patient-care">
      <div className={styles.viewport}>
        {/* Central fabric column */}
        <div className={styles.fabricColumn}>
          <Image
            src="/assets/fabric-drape-flowing.png"
            alt="Fabric column"
            width={420}
            height={900}
            quality={85}
            priority={false}
          />
          <div className={styles.fabricColumnOverlay} />
          <div className={styles.fabricColumnFade} />
        </div>

        {/* Header row */}
        <div className={styles.headerRow}>
          <div className={styles.headerLeft}>
            <span className={styles.label}>SCENE 05</span>
            <h2 className={styles.headline}>Patient Care &<br />Hospital Bedding</h2>
          </div>
          <div className={styles.headerRight}>
            <span className={styles.glassBadge}>Material Science</span>
            <span className={styles.glassBadge}>For Sustainable Health</span>
          </div>
        </div>

        {/* 7 floating product cards */}
        <div className={styles.cardsArea}>
          {ALL_PRODUCTS.map((product, i) => (
            <div
              key={product.id}
              className={`${styles.card} ${styles[`cardPos${i}`]}`}
              onMouseEnter={handleCardEnter}
              onMouseLeave={handleCardLeave}
            >
              <div className={styles.badge}>{product.id}</div>
              <div className={styles.productImageWrap}>
                <Image
                  src={product.image}
                  alt={product.title}
                  width={150}
                  height={180}
                  quality={85}
                  className={styles.productImage}
                />
              </div>
              <span className={styles.productName}>{product.title}</span>
              <span className={styles.productDesc}>{product.description}</span>
            </div>
          ))}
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

        {/* Footer */}
        <div className={styles.footer}>
          <span className={styles.footerText}>Project ATLAS | Material Intelligence Series</span>
          <span className={styles.footerText}>05 / 08</span>
        </div>
      </div>
    </section>
  );
}
