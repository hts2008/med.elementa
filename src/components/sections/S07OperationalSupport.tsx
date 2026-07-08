'use client';

import { useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import { gsap, ScrollTrigger } from '@/lib/gsap-config';
import { useCursorContext } from '@/lib/cursor-context';
import styles from './S07OperationalSupport.module.css';

const PRODUCTS = [
  {
    name: 'Light Wipe Towel',
    image: '/assets/towel-light.png',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <rect x="6" y="8" width="20" height="16" rx="2" />
        <line x1="10" y1="14" x2="22" y2="14" />
        <line x1="10" y1="18" x2="18" y2="18" />
      </svg>
    ),
  },
  {
    name: 'Cover Towel',
    image: '/assets/towel-cover.png',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 10h20v14H6z" />
        <path d="M6 10c0-2 4-4 10-4s10 2 10 4" />
      </svg>
    ),
  },
  {
    name: 'Multi-purpose Towel',
    image: '/assets/towel-multipurpose.png',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="8" width="24" height="16" rx="3" />
        <path d="M4 16h24" />
        <circle cx="16" cy="12" r="2" />
        <circle cx="16" cy="20" r="2" />
      </svg>
    ),
  },
  {
    name: 'Linen Bag',
    image: '/assets/linen-bag.png',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8 12v14a2 2 0 002 2h12a2 2 0 002-2V12" />
        <path d="M6 12h20" />
        <path d="M12 12V8a4 4 0 018 0v4" />
      </svg>
    ),
  },
  {
    name: 'Laundry Bag',
    image: '/assets/laundry-bag.png',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8 10v16a2 2 0 002 2h12a2 2 0 002-2V10" />
        <path d="M6 10h20" />
        <path d="M12 10V6h8v4" />
        <circle cx="16" cy="20" r="3" />
      </svg>
    ),
  },
  {
    name: 'Equipment Cover',
    image: '/assets/equipment-cover.png',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 26h20" />
        <path d="M8 26V14a8 8 0 0116 0v12" />
        <line x1="16" y1="14" x2="16" y2="22" />
        <line x1="12" y1="18" x2="20" y2="18" />
      </svg>
    ),
  },
  {
    name: 'Trolley Cover',
    image: '/assets/trolley-cover.png',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <rect x="6" y="8" width="20" height="14" rx="2" />
        <line x1="6" y1="15" x2="26" y2="15" />
        <circle cx="10" cy="26" r="2" />
        <circle cx="22" cy="26" r="2" />
        <line x1="10" y1="22" x2="10" y2="24" />
        <line x1="22" y1="22" x2="22" y2="24" />
      </svg>
    ),
  },
  {
    name: 'Bedside Curtain',
    image: '/assets/bedside-curtain.png',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <line x1="4" y1="6" x2="28" y2="6" />
        <path d="M8 6v20" />
        <path d="M14 6v20" />
        <path d="M20 6v20" />
        <path d="M26 6v20" />
        <path d="M8 16c2-2 4-2 6 0" />
        <path d="M20 16c2-2 4-2 6 0" />
      </svg>
    ),
  },
] as const;

const CHECKLIST_ITEMS = [
  'Supports linen sorting and circulation',
  'Easy to standardize across the system',
  'Can be customized for intended use',
  'Expands the range from a unified material platform',
] as const;

export default function S07OperationalSupport() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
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
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
          pin: true,
        },
      });

      // 0–8%: Label + title mask reveal
      tl.fromTo(
        `.${styles.label}`,
        { clipPath: 'inset(100% 0 0 0)' },
        { clipPath: 'inset(0% 0 0 0)', duration: 0.06, ease: 'power2.out' },
        0
      ).fromTo(
        `.${styles.title}`,
        { clipPath: 'inset(100% 0 0 0)' },
        { clipPath: 'inset(0% 0 0 0)', duration: 0.08, ease: 'power2.out' },
        0.02
      );

      // 10–35%: Row 1 cards (0-3) wave stagger
      const row1 = cardsRef.current.slice(0, 4).filter(Boolean);
      row1.forEach((card, i) => {
        tl.fromTo(
          card!,
          { opacity: 0, y: 50, scale: 0.95 },
          { opacity: 1, y: 0, scale: 1, duration: 0.08, ease: 'power2.out' },
          0.10 + i * 0.04
        );
      });

      // 35–55%: Row 2 cards (4-7) wave stagger
      const row2 = cardsRef.current.slice(4, 8).filter(Boolean);
      row2.forEach((card, i) => {
        tl.fromTo(
          card!,
          { opacity: 0, y: 50, scale: 0.95 },
          { opacity: 1, y: 0, scale: 1, duration: 0.08, ease: 'power2.out' },
          0.35 + i * 0.04
        );
      });

      // 50–65%: Cards parallax (subtle drift up)
      const allCards = cardsRef.current.filter(Boolean);
      allCards.forEach((card, i) => {
        tl.to(
          card!,
          { y: -(8 + (i % 4) * 3), duration: 0.2, ease: 'none' },
          0.50
        );
      });

      // 65–78%: Value container rises
      tl.fromTo(
        `.${styles.valueContainer}`,
        { opacity: 0, y: 60 },
        { opacity: 1, y: 0, duration: 0.12, ease: 'power2.out' },
        0.65
      );

      // 78–95%: Checklist items draw one by one
      const checkItems = section.querySelectorAll(`.${styles.checkItem}`);
      checkItems.forEach((item, i) => {
        tl.fromTo(
          item,
          { opacity: 0, x: -20 },
          { opacity: 1, x: 0, duration: 0.06, ease: 'power2.out' },
          0.78 + i * 0.04
        );
      });

      // Checklist icon stroke draw
      const icons = checkIconsRef.current.filter(Boolean);
      icons.forEach((icon, i) => {
        tl.call(
          () => { icon?.classList.add(styles.drawn); },
          [],
          0.80 + i * 0.04
        );
      });

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="scene-07-operations"
      className={styles.section}
      aria-label="Operational Support"
    >
      <div className={styles.viewport}>
        {/* Header */}
        <div className={styles.header}>
          <p className={styles.label}>Application 03</p>
          <h2 className={styles.title}>Operational Support</h2>
        </div>

        {/* Product Grid 4×2 */}
        <div className={styles.grid}>
          {PRODUCTS.map((product, index) => (
            <div
              key={product.name}
              ref={(el) => { cardsRef.current[index] = el; }}
              className={styles.card}
              onMouseEnter={handleCardEnter}
              onMouseLeave={handleCardLeave}
            >
              <div className={styles.cardImageWrap}>
                <Image
                  src={product.image}
                  alt={product.name}
                  width={280}
                  height={200}
                  className={styles.cardImage}
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
              </div>
              <div className={styles.cardBody}>
                <div className={styles.cardIcon}>
                  {product.icon}
                </div>
                <h3 className={styles.cardName}>{product.name}</h3>
              </div>
            </div>
          ))}
        </div>

        {/* Operational Value */}
        <div className={styles.valueContainer}>
          <p className={styles.valueLabel}>Operational Value</p>
          <ul className={styles.checklist}>
            {CHECKLIST_ITEMS.map((item, index) => (
              <li key={item} className={styles.checkItem}>
                <div
                  ref={(el) => { checkIconsRef.current[index] = el; }}
                  className={styles.checkIcon}
                >
                  <svg viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="8 12 11 15 16 9" />
                  </svg>
                </div>
                <span className={styles.checkText}>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
