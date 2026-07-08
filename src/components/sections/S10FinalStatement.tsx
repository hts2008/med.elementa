'use client';

import { useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import { gsap, ScrollTrigger } from '@/lib/gsap-config';
import { useCursorContext } from '@/lib/cursor-context';
import styles from './S10FinalStatement.module.css';

const KEYWORDS = [
  {
    label: 'Comfort',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 6C12 6 8 10 8 14c0 6 8 14 8 14s8-8 8-14c0-4-4-8-8-8z" />
        <circle cx="16" cy="14" r="3" />
      </svg>
    ),
  },
  {
    label: 'Performance',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="4 24 10 16 16 20 22 10 28 6" />
        <polyline points="24 6 28 6 28 10" />
      </svg>
    ),
  },
  {
    label: 'Quality',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 4l3 6h7l-5.5 4.5L22 22l-6-4.5L10 22l1.5-7.5L6 10h7z" />
      </svg>
    ),
  },
  {
    label: 'Care',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="16" cy="16" r="10" />
        <path d="M16 12v4l3 3" />
        <polyline points="12 16 15 19 20 13" />
      </svg>
    ),
  },
] as const;

export default function S10FinalStatement() {
  const sectionRef = useRef<HTMLElement>(null);
  const keywordsRef = useRef<(HTMLDivElement | null)[]>([]);

  const { setCursor, resetCursor } = useCursorContext();

  const handleCtaEnter = useCallback((text: string) => {
    setCursor('pill', text);
  }, [setCursor]);

  const handleCtaLeave = useCallback(() => {
    resetCursor();
  }, [resetCursor]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // NOT pinned — normal scroll with trigger-based animations

      // Headline reveal
      gsap.fromTo(
        `.${styles.headline}`,
        { clipPath: 'inset(100% 0 0 0)' },
        {
          clipPath: 'inset(0% 0 0 0)',
          duration: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 75%',
            end: 'top 40%',
            scrub: 1,
          },
        }
      );

      // Statement text
      gsap.fromTo(
        `.${styles.statement}`,
        { clipPath: 'inset(100% 0 0 0)' },
        {
          clipPath: 'inset(0% 0 0 0)',
          duration: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 60%',
            end: 'top 30%',
            scrub: 1,
          },
        }
      );

      // Developed by
      gsap.fromTo(
        `.${styles.developedBy}`,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 50%',
            end: 'top 25%',
            scrub: 1,
          },
        }
      );

      // Keywords one by one
      const keywords = keywordsRef.current.filter(Boolean);
      keywords.forEach((kw, i) => {
        gsap.fromTo(
          kw!,
          { opacity: 0, y: 30, scale: 0.9 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.6,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: section,
              start: `top ${45 - i * 5}%`,
              end: `top ${25 - i * 5}%`,
              scrub: 1,
            },
          }
        );

        // Icon stroke draw on scroll
        gsap.fromTo(
          kw!.querySelector('svg'),
          { strokeDashoffset: 120 },
          {
            strokeDashoffset: 0,
            duration: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: section,
              start: `top ${42 - i * 5}%`,
              end: `top ${22 - i * 5}%`,
              scrub: 1,
            },
          }
        );
      });

      // CTA buttons
      gsap.fromTo(
        `.${styles.ctaRow}`,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 30%',
            end: 'top 10%',
            scrub: 1,
          },
        }
      );

      // Footer line
      gsap.fromTo(
        `.${styles.footer}`,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 20%',
            end: 'top 5%',
            scrub: 1,
          },
        }
      );

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="scene-10-final"
      className={styles.section}
      aria-label="Final Statement"
    >
      {/* Fabric Background */}
      <div className={styles.bgWrap}>
        <Image
          src="/assets/fabric-macro-02.png"
          alt=""
          fill
          className={styles.bgImage}
          sizes="100vw"
          priority={false}
          aria-hidden="true"
        />
        <div className={styles.bgOverlay} />
      </div>

      <div className={styles.content}>
        {/* Headline */}
        <h2 className={styles.headline}>PLAIN 11092</h2>

        {/* Statement */}
        <p className={styles.statement}>
          Hospital textile base fabric for comfort, durability, and operational consistency.
        </p>

        {/* Developed by */}
        <p className={styles.developedBy}>
          Developed by <span className={styles.amberBrand}>ELEMENTA.</span>
        </p>

        {/* Keywords */}
        <div className={styles.keywordsRow}>
          {KEYWORDS.map((kw, index) => (
            <div
              key={kw.label}
              ref={(el) => { keywordsRef.current[index] = el; }}
              className={styles.keyword}
            >
              <div className={styles.keywordIcon}>{kw.icon}</div>
              <span className={styles.keywordLabel}>{kw.label}</span>
            </div>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className={styles.ctaRow}>
          <button
            className={styles.ctaPrimary}
            onMouseEnter={() => handleCtaEnter('START')}
            onMouseLeave={handleCtaLeave}
            aria-label="Start a material discussion"
          >
            Start a material discussion
          </button>
          <button
            className={styles.ctaOutline}
            onMouseEnter={() => handleCtaEnter('SAMPLE')}
            onMouseLeave={handleCtaLeave}
            aria-label="Request material sample"
          >
            Request material sample
          </button>
        </div>

        {/* Footer */}
        <p className={styles.footer}>
          Project ATLAS &nbsp;|&nbsp; Material Intelligence Series
        </p>
      </div>
    </section>
  );
}
