'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap-config';
import { useCursorContext } from '@/lib/cursor-context';
import styles from './S10FinalStatement.module.css';

const KEYWORDS = ['Comfort', 'Performance', 'Quality', 'Care'] as const;

export default function S10FinalStatement() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const developerRef = useRef<HTMLParagraphElement>(null);
  const keywordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const separatorRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const ctaRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [isMobile, setIsMobile] = useState(false);
  const { setCursor, resetCursor } = useCursorContext();

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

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

      // 20% — 'PLAIN 11092' scales in with mask reveal
      if (headlineRef.current) {
        tl.fromTo(
          headlineRef.current,
          { clipPath: 'inset(100% 0 0 0)', scale: 0.9 },
          { clipPath: 'inset(0% 0 0 0)', scale: 1, duration: 0.2, ease: 'power2.out' },
          0.2
        );
      }

      // 40% — Body copy appears
      if (bodyRef.current) {
        tl.fromTo(
          bodyRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.15, ease: 'power2.out' },
          0.4
        );
      }

      // 55% — 'Developed by ELEMENTA.' appears
      if (developerRef.current) {
        tl.fromTo(
          developerRef.current,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.12, ease: 'power2.out' },
          0.55
        );
      }

      // 70% — Keywords appear one by one with separators
      const keywordStartPos = 0.70;
      const keywordSlice = 0.12 / KEYWORDS.length;

      keywordRefs.current.forEach((kw, i) => {
        if (!kw) return;
        const pos = keywordStartPos + i * keywordSlice;
        tl.fromTo(
          kw,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: keywordSlice * 0.8, ease: 'power2.out' },
          pos
        );

        // Separator (dot) between keywords
        if (separatorRefs.current[i]) {
          tl.fromTo(
            separatorRefs.current[i]!,
            { opacity: 0 },
            { opacity: 1, duration: keywordSlice * 0.5, ease: 'power2.out' },
            pos + keywordSlice * 0.3
          );
        }
      });

      // 85% — CTA buttons fade in
      ctaRefs.current.forEach((btn, i) => {
        if (!btn) return;
        tl.fromTo(
          btn,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.06, ease: 'power2.out' },
          0.85 + i * 0.03
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const handleCtaEnter = (label: string) => {
    if (!isMobile) {
      setCursor('pill', label);
    }
  };

  const handleCtaLeave = () => {
    if (!isMobile) {
      resetCursor();
    }
  };

  return (
    <section ref={sectionRef} className={styles.section} aria-label="Final Statement">
      <div className={styles.container}>
        {/* Headline */}
        <h2 ref={headlineRef} className={styles.headline}>
          PLAIN 11092
        </h2>

        {/* Body */}
        <div ref={bodyRef} className={styles.body}>
          <p className={styles.bodyText}>
            Hospital textile base fabric for comfort, durability, and operational consistency.
          </p>
        </div>

        {/* Developer */}
        <p ref={developerRef} className={styles.developer}>
          Developed by <span className={styles.developerBrand}>ELEMENTA</span>.
        </p>

        {/* Keywords */}
        <div className={styles.keywords}>
          {KEYWORDS.map((keyword, index) => (
            <span key={keyword} style={{ display: 'contents' }}>
              <span
                ref={(el) => { keywordRefs.current[index] = el; }}
                className={styles.keyword}
              >
                {keyword}
              </span>
              {index < KEYWORDS.length - 1 && (
                <span
                  ref={(el) => { separatorRefs.current[index] = el; }}
                  className={styles.keywordSeparator}
                  aria-hidden="true"
                >
                  ·
                </span>
              )}
            </span>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className={styles.ctaGroup}>
          <button
            ref={(el) => { ctaRefs.current[0] = el; }}
            className={styles.ctaButton}
            onMouseEnter={() => handleCtaEnter('START')}
            onMouseLeave={handleCtaLeave}
            type="button"
          >
            Start a material discussion
          </button>
          <button
            ref={(el) => { ctaRefs.current[1] = el; }}
            className={styles.ctaButton}
            onMouseEnter={() => handleCtaEnter('SAMPLE')}
            onMouseLeave={handleCtaLeave}
            type="button"
          >
            Request material sample
          </button>
        </div>
      </div>
    </section>
  );
}
