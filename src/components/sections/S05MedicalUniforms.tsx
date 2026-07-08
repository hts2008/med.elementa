'use client';

import { useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import { gsap, ScrollTrigger } from '@/lib/gsap-config';
import { useCursorContext } from '@/lib/cursor-context';
import { MEDICAL_UNIFORMS } from '@/lib/constants';
import styles from './S05MedicalUniforms.module.css';

/* ============================================
   CONSTANTS
   ============================================ */

const UNIFORM_IMAGES: Record<string, string> = {
  '01': '/assets/uniform-doctors.png',
  '02': '/assets/uniform-nurses.png',
  '03': '/assets/uniform-technicians.png',
  '04': '/assets/uniform-care-assistants.png',
};

/* Slide directions: left or right */
const CARD_SLIDE_DIRS: Array<'left' | 'right'> = ['left', 'right', 'right', 'left'];

const VALUE_ITEMS = [
  { icon: 'staff', text: 'Standardized staff image' },
  { icon: 'color', text: 'Aligned with unit colors and identity' },
  { icon: 'manage', text: 'Easy to manage and reorder' },
];

/* ============================================
   VALUE STRIP ICONS
   ============================================ */

function StaffIcon() {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={styles.valueIcon}>
      <circle cx="16" cy="9" r="5" stroke="currentColor" strokeWidth="1.3" />
      <path d="M6 28c0-5.5 4.5-10 10-10s10 4.5 10 10" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

function ColorIcon() {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={styles.valueIcon}>
      <circle cx="12" cy="16" r="7" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="20" cy="16" r="7" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="16" cy="10" r="7" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

function ManageIcon() {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={styles.valueIcon}>
      <rect x="4" y="6" width="24" height="4" rx="1" stroke="currentColor" strokeWidth="1.3" />
      <rect x="4" y="14" width="24" height="4" rx="1" stroke="currentColor" strokeWidth="1.3" />
      <rect x="4" y="22" width="24" height="4" rx="1" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="10" cy="8" r="1.5" fill="currentColor" />
      <circle cx="16" cy="16" r="1.5" fill="currentColor" />
      <circle cx="22" cy="24" r="1.5" fill="currentColor" />
    </svg>
  );
}

const VALUE_ICON_MAP: Record<string, React.FC> = {
  staff: StaffIcon,
  color: ColorIcon,
  manage: ManageIcon,
};

/* ============================================
   COMPONENT
   ============================================ */

export default function S05MedicalUniforms() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const { setCursor, resetCursor } = useCursorContext();

  const setCardRef = useCallback((el: HTMLDivElement | null, i: number) => {
    cardsRef.current[i] = el;
  }, []);

  /* --- Magnetic hover --- */
  const handleCardMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>, i: number) => {
    const card = cardsRef.current[i];
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / (rect.width / 2);
    const dy = (e.clientY - cy) / (rect.height / 2);
    const moveX = dx * 7;
    const moveY = dy * 7;
    const tiltX = -dy * 2;
    const tiltY = dx * 2;
    gsap.to(card, {
      x: moveX,
      y: moveY,
      rotateX: tiltX,
      rotateY: tiltY,
      duration: 0.4,
      ease: 'power2.out',
    });
  }, []);

  const handleCardMouseLeave = useCallback((i: number) => {
    const card = cardsRef.current[i];
    if (!card) return;
    gsap.to(card, {
      x: 0,
      y: 0,
      rotateX: 0,
      rotateY: 0,
      duration: 0.6,
      ease: 'elastic.out(1, 0.4)',
    });
    resetCursor();
  }, [resetCursor]);

  const handleCardMouseEnter = useCallback(() => {
    setCursor('card');
  }, [setCursor]);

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

      /* === Phase 1: Fabric drape scales in from center (0.00 - 0.20) === */
      tl.fromTo(
        `.${styles.fabricDrape}`,
        { opacity: 0, scale: 1.3 },
        { opacity: 0.45, scale: 1, duration: 0.20, ease: 'power2.out' },
        0
      );

      /* === Phase 2: Title + headline + glass badges reveal (0.20 - 0.30) === */
      tl.fromTo(
        `.${styles.label}`,
        { clipPath: 'inset(100% 0 0 0)', opacity: 0 },
        { clipPath: 'inset(0% 0 0 0)', opacity: 1, duration: 0.06 },
        0.20
      );

      tl.fromTo(
        `.${styles.headline}`,
        { clipPath: 'inset(100% 0 0 0)', opacity: 0 },
        { clipPath: 'inset(0% 0 0 0)', opacity: 1, duration: 0.08 },
        0.22
      );

      tl.fromTo(
        `.${styles.glassBadge}`,
        { opacity: 0, y: -10 },
        { opacity: 1, y: 0, duration: 0.06, stagger: 0.03 },
        0.24
      );

      /* === Phase 3–6: Cards slide in alternating left/right (0.30 - 0.75) === */
      const cards = section.querySelectorAll(`.${styles.card}`);
      const cardTimings = [0.30, 0.45, 0.55, 0.65]; // stagger points

      cards.forEach((card, i) => {
        const dir = CARD_SLIDE_DIRS[i];
        const fromX = dir === 'left' ? -80 : 80;

        tl.fromTo(
          card,
          { opacity: 0, x: fromX, scale: 0.94 },
          { opacity: 1, x: 0, scale: 1, duration: 0.12, ease: 'power2.out' },
          cardTimings[i]
        );
      });

      /* === Phase 7: Subtle floating motion (0.75 - 0.85) === */
      cards.forEach((card, i) => {
        tl.to(
          card,
          { y: i % 2 === 0 ? -5 : 5, duration: 0.10, ease: 'sine.inOut' },
          0.75
        );
      });

      /* === Phase 8: Value strip rises from bottom (0.85 - 1.0) === */
      tl.fromTo(
        `.${styles.valueStrip}`,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.10 },
        0.85
      );

      tl.fromTo(
        `.${styles.valueItem}`,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.06, stagger: 0.03 },
        0.87
      );

      /* Footer */
      tl.fromTo(
        `.${styles.footer}`,
        { opacity: 0 },
        { opacity: 1, duration: 0.06 },
        0.90
      );

      /* Hold */
      tl.to({}, { duration: 0.08 }, 0.94);
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className={styles.section} id="scene-05-uniforms">
      <div className={styles.viewport}>
        {/* Central flowing fabric background */}
        <div className={styles.fabricDrape}>
          <Image
            src="/assets/fabric-drape-flowing.png"
            alt="Flowing fabric drape"
            width={800}
            height={1000}
            quality={85}
            priority={false}
          />
          <div className={styles.fabricDrapeOverlay} />
        </div>

        {/* Header row */}
        <div className={styles.headerRow}>
          <div className={styles.headerLeft}>
            <span className={styles.label}>APPLICATION SCENE</span>
            <h2 className={styles.headline}>Medical Uniforms</h2>
          </div>
          <div className={styles.headerRight}>
            <span className={styles.glassBadge}>Material Science</span>
            <span className={styles.glassBadge}>Better Health</span>
          </div>
        </div>

        {/* Floating product cards */}
        <div className={styles.cardsArea}>
          {MEDICAL_UNIFORMS.map((uniform, i) => (
            <div
              key={uniform.id}
              className={`${styles.card} ${styles[`cardPos${i}`]}`}
              ref={(el) => setCardRef(el, i)}
              onMouseMove={(e) => handleCardMouseMove(e, i)}
              onMouseLeave={() => handleCardMouseLeave(i)}
              onMouseEnter={handleCardMouseEnter}
              style={{ perspective: '800px' }}
            >
              <div className={styles.badge}>{uniform.id}</div>
              <div className={styles.cardImageWrap}>
                <Image
                  src={UNIFORM_IMAGES[uniform.id]}
                  alt={uniform.title}
                  width={200}
                  height={250}
                  quality={85}
                  className={styles.cardImage}
                />
              </div>
              <span className={styles.cardTitle}>{uniform.title}</span>
              <span className={styles.cardDesc}>{uniform.description}</span>
              <div className={styles.cardDivider} />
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
          <span className={styles.footerText}>04 / 08</span>
        </div>
      </div>
    </section>
  );
}
