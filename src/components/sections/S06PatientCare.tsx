'use client';

import { useEffect, useRef, useCallback } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap-config';
import { useCursorContext } from '@/lib/cursor-context';
import { PATIENT_APPAREL, HOSPITAL_BEDDING } from '@/lib/constants';
import styles from './S06PatientCare.module.css';

const VALUE_ITEMS = [
  {
    text: 'Coordinated design',
    icon: (
      <svg viewBox="0 0 36 36" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <rect x="6" y="6" width="24" height="24" rx="4" />
        <line x1="6" y1="18" x2="30" y2="18" />
        <line x1="18" y1="6" x2="18" y2="30" />
      </svg>
    ),
  },
  {
    text: 'Easy to use',
    icon: (
      <svg viewBox="0 0 36 36" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="18" cy="18" r="12" />
        <polyline points="14 18 17 21 22 15" />
      </svg>
    ),
  },
  {
    text: 'Suitable for operations',
    icon: (
      <svg viewBox="0 0 36 36" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 6v24" />
        <path d="M6 18h24" />
        <circle cx="18" cy="18" r="6" />
        <circle cx="18" cy="18" r="12" />
      </svg>
    ),
  },
  {
    text: 'Supports user experience',
    icon: (
      <svg viewBox="0 0 36 36" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 8C14 8 10 12 10 16c0 6 8 14 8 14s8-8 8-14c0-4-4-8-8-8z" />
        <circle cx="18" cy="16" r="3" />
      </svg>
    ),
  },
] as const;

export default function S06PatientCare() {
  const sectionRef = useRef<HTMLElement>(null);
  const valueIconsRef = useRef<(HTMLDivElement | null)[]>([]);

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

      // 15-45%: Patient Apparel items appear with stagger
      const apparelItems = section.querySelectorAll('[data-group="apparel"] .patientItem');
      apparelItems.forEach((item, i) => {
        tl.fromTo(
          item,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.1,
            ease: 'power2.out',
          },
          0.15 + i * 0.1
        );
      });

      // 55-65%: Bedding items slide in from right
      const beddingItems = section.querySelectorAll('[data-group="bedding"] .beddingItem');
      beddingItems.forEach((item, i) => {
        tl.fromTo(
          item,
          { opacity: 0, x: 60 },
          {
            opacity: 1,
            x: 0,
            duration: 0.08,
            ease: 'power2.out',
          },
          0.55 + i * 0.025
        );
      });

      // 80%: Value icons draw
      const icons = valueIconsRef.current.filter(Boolean);
      icons.forEach((icon, i) => {
        tl.call(
          () => {
            icon?.classList.add(styles.drawn);
          },
          [],
          0.8 + i * 0.03
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className={styles.section} aria-label="Patient Care">
      {/* Header */}
      <div className={styles.header}>
        <p className={styles.label}>Application 02</p>
        <h2 className={styles.title}>Patient Care</h2>
      </div>

      {/* Two Groups */}
      <div className={styles.groupsContainer}>
        {/* Patient Apparel */}
        <div className={styles.group} data-group="apparel">
          <p className={styles.groupLabel}>Patient Apparel</p>
          {PATIENT_APPAREL.map((item) => (
            <div
              key={item.title}
              className={`${styles.itemCard} patientItem`}
              onMouseEnter={handleCardEnter}
              onMouseLeave={handleCardLeave}
            >
              <h3 className={styles.itemTitle}>{item.title}</h3>
              <p className={styles.itemDesc}>{item.description}</p>
            </div>
          ))}
        </div>

        {/* Hospital Bedding */}
        <div className={styles.group} data-group="bedding">
          <p className={styles.groupLabel}>Hospital Bedding</p>
          {HOSPITAL_BEDDING.map((item) => (
            <div
              key={item.title}
              className={`${styles.itemCard} beddingItem`}
              onMouseEnter={handleCardEnter}
              onMouseLeave={handleCardLeave}
            >
              <h3 className={styles.itemTitle}>{item.title}</h3>
              <p className={styles.itemDesc}>{item.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Value Row */}
      <div className={styles.valueRow}>
        {VALUE_ITEMS.map((item, index) => (
          <div key={item.text} className={styles.valueItem}>
            <div
              ref={(el) => { valueIconsRef.current[index] = el; }}
              className={styles.valueIcon}
            >
              {item.icon}
            </div>
            <span className={styles.valueText}>{item.text}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
