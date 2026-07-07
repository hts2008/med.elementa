'use client';

import { useEffect, useRef, useCallback } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap-config';
import { useCursorContext } from '@/lib/cursor-context';
import { MEDICAL_UNIFORMS } from '@/lib/constants';
import styles from './S05MedicalUniforms.module.css';

const VALUE_ITEMS = [
  'Standardized staff image',
  'Aligned with unit colors and identity',
  'Easy to manage and reorder',
] as const;

const FABRIC_CLASSES = [styles.fabric01, styles.fabric02, styles.fabric03, styles.fabric04];

export default function S05MedicalUniforms() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const cardInnersRef = useRef<(HTMLDivElement | null)[]>([]);

  const { setCursor, resetCursor } = useCursorContext();

  // Card tilt handler — rotateX/rotateY based on mouse position within card
  const handleCardMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>, index: number) => {
      const card = cardsRef.current[index];
      const inner = cardInnersRef.current[index];
      if (!card || !inner) return;

      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      // Map mouse position to rotation: -3° to +3°
      const rotateY = ((x - centerX) / centerX) * 3;
      const rotateX = ((centerY - y) / centerY) * 2.5;

      inner.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    },
    []
  );

  const handleCardMouseLeave = useCallback(
    (index: number) => {
      const inner = cardInnersRef.current[index];
      if (inner) {
        inner.style.transform = 'rotateX(0deg) rotateY(0deg)';
      }
      resetCursor();
    },
    [resetCursor]
  );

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
          scrub: 1,
          pin: true,
          anticipatePin: 1,
        },
      });

      // 0%: Title reveals (mask-up)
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

      // 15%: Cards visible but muted
      const cards = gsap.utils.toArray<HTMLElement>(`.${styles.card}`);
      tl.set(cards, { opacity: 0.3, scale: 0.94, y: 60 }, 0.15);

      // 25-55%: Cards slide up one by one with stagger
      cards.forEach((card, i) => {
        const startPos = 0.25 + i * 0.075;
        tl.to(
          card,
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.12,
            ease: 'power2.out',
          },
          startPos
        );
      });

      // 65%: Floating motion — subtle oscillation
      cards.forEach((card, i) => {
        const floatOffset = i % 2 === 0 ? -6 : 6;
        tl.to(
          card,
          {
            y: floatOffset,
            duration: 0.08,
            ease: 'sine.inOut',
          },
          0.65
        ).to(
          card,
          {
            y: 0,
            duration: 0.08,
            ease: 'sine.inOut',
          },
          0.73
        );
      });

      // 80%: Value row rises
      tl.fromTo(
        `.${styles.valueRow}`,
        { clipPath: 'inset(100% 0 0 0)' },
        {
          clipPath: 'inset(0% 0 0 0)',
          duration: 0.12,
          ease: 'power2.out',
        },
        0.8
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className={styles.section} aria-label="Medical Uniforms">
      <div className={styles.pinContainer}>
        {/* Header */}
        <div className={styles.header}>
          <p className={styles.label}>Application 01</p>
          <h2 className={styles.title}>Medical Uniforms</h2>
        </div>

        {/* Cards Grid */}
        <div className={styles.cardsGrid}>
          {MEDICAL_UNIFORMS.map((item, index) => (
            <div
              key={item.id}
              ref={(el) => { cardsRef.current[index] = el; }}
              className={styles.card}
              onMouseMove={(e) => handleCardMouseMove(e, index)}
              onMouseLeave={() => handleCardMouseLeave(index)}
              onMouseEnter={handleCardMouseEnter}
            >
              <div
                ref={(el) => { cardInnersRef.current[index] = el; }}
                className={styles.cardInner}
              >
                {/* Fabric Visual */}
                <div className={`${styles.fabricVisual} ${FABRIC_CLASSES[index]}`}>
                  <span className={styles.badge}>{item.id}</span>
                </div>

                {/* Card Text */}
                <h3 className={styles.cardTitle}>{item.title}</h3>
                <p className={styles.cardDesc}>{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Value Row */}
        <div className={styles.valueRow}>
          {VALUE_ITEMS.map((text) => (
            <div key={text} className={styles.valueItem}>
              <div className={styles.valueIcon}>
                <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 2L14 26" opacity="0.3" />
                  <circle cx="14" cy="14" r="10" />
                  <polyline points="10 14 13 17 18 11" />
                </svg>
              </div>
              <span className={styles.valueText}>{text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
