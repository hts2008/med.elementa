'use client';

import { useEffect, useRef, useCallback } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap-config';
import { useCursorContext } from '@/lib/cursor-context';
import { OPERATIONAL_PRODUCTS } from '@/lib/constants';
import styles from './S07OperationalSupport.module.css';

const CHECKLIST_ITEMS = [
  'Supports linen sorting and circulation',
  'Easy to standardize across the system',
  'Can be customized for intended use',
  'Expands the range from a unified material platform',
] as const;

/** Inline SVG icon for each operational product — simple abstract shapes */
function ProductIcon({ name }: { name: string }) {
  switch (name) {
    case 'Light Wipe Towel':
      return (
        <svg viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
          <rect x="4" y="4" width="16" height="16" rx="2" />
          <path d="M4 10h16" />
        </svg>
      );
    case 'Cover Towel':
      return (
        <svg viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="6" width="18" height="12" rx="2" />
          <path d="M3 10h18" />
          <path d="M9 6v12" />
        </svg>
      );
    case 'Multi-purpose Towel':
      return (
        <svg viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
          <rect x="4" y="3" width="16" height="18" rx="2" />
          <line x1="8" y1="8" x2="16" y2="8" />
          <line x1="8" y1="12" x2="16" y2="12" />
          <line x1="8" y1="16" x2="13" y2="16" />
        </svg>
      );
    case 'Linen Bag':
      return (
        <svg viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 8v12a2 2 0 002 2h8a2 2 0 002-2V8" />
          <path d="M4 8h16" />
          <path d="M9 4h6v4H9z" />
        </svg>
      );
    case 'Laundry Bag':
      return (
        <svg viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 6v14a2 2 0 002 2h8a2 2 0 002-2V6" />
          <path d="M9 2v4" />
          <path d="M15 2v4" />
          <circle cx="12" cy="14" r="3" />
        </svg>
      );
    case 'Equipment Cover':
      return (
        <svg viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 12a8 8 0 0116 0v6a2 2 0 01-2 2H6a2 2 0 01-2-2v-6z" />
          <path d="M8 12v4" />
          <path d="M16 12v4" />
        </svg>
      );
    case 'Trolley Cover':
      return (
        <svg viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
          <rect x="4" y="4" width="16" height="12" rx="2" />
          <line x1="4" y1="20" x2="20" y2="20" />
          <line x1="8" y1="16" x2="8" y2="20" />
          <line x1="16" y1="16" x2="16" y2="20" />
        </svg>
      );
    case 'Bedside Curtain':
      return (
        <svg viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 4h16" />
          <path d="M6 4v16" />
          <path d="M10 4c0 4-2 8 0 12s-2 4 0 4" />
          <path d="M14 4c0 4-2 8 0 12s-2 4 0 4" />
          <path d="M18 4v16" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="8" />
        </svg>
      );
  }
}

export default function S07OperationalSupport() {
  const sectionRef = useRef<HTMLElement>(null);
  const checkIconsRef = useRef<(HTMLDivElement | null)[]>([]);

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
          start: 'top 80%',
          end: 'bottom 20%',
          scrub: 1,
        },
      });

      // 0%: Title reveal
      tl.fromTo(
        `.${styles.label}`,
        { clipPath: 'inset(100% 0 0 0)' },
        { clipPath: 'inset(0% 0 0 0)', duration: 0.08, ease: 'power2.out' },
        0
      ).fromTo(
        `.${styles.title}`,
        { clipPath: 'inset(100% 0 0 0)' },
        { clipPath: 'inset(0% 0 0 0)', duration: 0.1, ease: 'power2.out' },
        0.02
      );

      // 15%: Cards wave 1 (cards 1-4) rise
      const cards = gsap.utils.toArray<HTMLElement>(`.${styles.card}`);
      const wave1 = cards.slice(0, 4);
      const wave2 = cards.slice(4, 8);

      wave1.forEach((card, i) => {
        tl.fromTo(
          card,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 0.08,
            ease: 'power2.out',
          },
          0.15 + i * 0.03
        );
      });

      // 30%: Cards wave 2 (cards 5-8) rise
      wave2.forEach((card, i) => {
        tl.fromTo(
          card,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 0.08,
            ease: 'power2.out',
          },
          0.3 + i * 0.03
        );
      });

      // 55%: Bedside Curtain wave animation
      const curtainCard = section.querySelector(`.${styles.curtainCard}`);
      if (curtainCard) {
        tl.call(
          () => {
            curtainCard.classList.add(styles.waveActive);
          },
          [],
          0.55
        );
      }

      // 70%: Checklist items appear
      const checkItems = gsap.utils.toArray<HTMLElement>(`.${styles.checkItem}`);
      checkItems.forEach((item, i) => {
        tl.to(
          item,
          {
            opacity: 1,
            y: 0,
            duration: 0.06,
            ease: 'power2.out',
          },
          0.7 + i * 0.03
        );
      });

      // 80-90%: Check icons draw one by one
      const checkIcons = checkIconsRef.current.filter(Boolean);
      checkIcons.forEach((icon, i) => {
        tl.call(
          () => {
            icon?.classList.add(styles.drawn);
          },
          [],
          0.8 + i * 0.025
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className={styles.section} aria-label="Operational Support">
      {/* Header */}
      <div className={styles.header}>
        <p className={styles.label}>Application 03</p>
        <h2 className={styles.title}>Operational Support</h2>
      </div>

      {/* 4x2 Cards Grid */}
      <div className={styles.cardsGrid}>
        {OPERATIONAL_PRODUCTS.map((product, index) => {
          const isCurtain = product === 'Bedside Curtain';
          return (
            <div
              key={product}
              className={`${styles.card}${isCurtain ? ` ${styles.curtainCard}` : ''}`}
              onMouseEnter={handleCardEnter}
              onMouseLeave={handleCardLeave}
            >
              <div className={styles.cardIcon}>
                <ProductIcon name={product} />
              </div>
              <span className={styles.cardTitle}>{product}</span>
            </div>
          );
        })}
      </div>

      {/* Operational Value Checklist */}
      <div className={styles.checklist}>
        {CHECKLIST_ITEMS.map((text, index) => (
          <div
            key={text}
            className={styles.checkItem}
            style={{ transform: 'translateY(20px)' }}
          >
            <div
              ref={(el) => { checkIconsRef.current[index] = el; }}
              className={styles.checkIcon}
            >
              <svg viewBox="0 0 28 28" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="14" cy="14" r="11" />
                <polyline points="9 14 12.5 17.5 19 11" />
              </svg>
            </div>
            <span className={styles.checkText}>{text}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
