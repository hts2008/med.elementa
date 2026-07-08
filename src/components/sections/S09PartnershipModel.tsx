'use client';

import { useEffect, useRef, useCallback } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap-config';
import { useCursorContext } from '@/lib/cursor-context';
import { PARTNERSHIP_STEPS } from '@/lib/constants';
import styles from './S09PartnershipModel.module.css';

const STEP_ICONS: React.ReactNode[] = [
  /* 01 — Document icon */
  <svg key="p0" viewBox="0 0 32 32" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <rect x="7" y="4" width="18" height="24" rx="2" />
    <line x1="11" y1="10" x2="21" y2="10" />
    <line x1="11" y1="14" x2="21" y2="14" />
    <line x1="11" y1="18" x2="17" y2="18" />
  </svg>,
  /* 02 — Swatch icon */
  <svg key="p1" viewBox="0 0 32 32" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <rect x="4" y="8" width="12" height="16" rx="2" />
    <rect x="16" y="8" width="12" height="16" rx="2" />
    <path d="M10 20v2" />
    <path d="M22 20v2" />
  </svg>,
  /* 03 — Box icon */
  <svg key="p2" viewBox="0 0 32 32" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 10l12-6 12 6-12 6-12-6z" />
    <path d="M4 10v12l12 6V16" />
    <path d="M28 10v12l-12 6V16" />
  </svg>,
  /* 04 — Checklist icon */
  <svg key="p3" viewBox="0 0 32 32" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <rect x="6" y="4" width="20" height="24" rx="2" />
    <polyline points="11 12 13 14 17 10" />
    <line x1="19" y1="12" x2="24" y2="12" />
    <polyline points="11 18 13 20 17 16" />
    <line x1="19" y1="18" x2="24" y2="18" />
    <polyline points="11 24 13 26 17 22" />
    <line x1="19" y1="24" x2="24" y2="24" />
  </svg>,
];

export default function S09PartnershipModel() {
  const sectionRef = useRef<HTMLElement>(null);
  const stepsRef = useRef<(HTMLDivElement | null)[]>([]);
  const statementRef = useRef<HTMLDivElement>(null);

  const { setCursor, resetCursor } = useCursorContext();

  const handleStepEnter = useCallback((index: number) => {
    setCursor('icon');
    const step = stepsRef.current[index];
    if (step) step.classList.add(styles.stepExpanded);
  }, [setCursor]);

  const handleStepLeave = useCallback((index: number) => {
    resetCursor();
    const step = stepsRef.current[index];
    if (step) step.classList.remove(styles.stepExpanded);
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

      // 0–10%: Title mask reveal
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

      // 12–18%: Timeline base line draws
      tl.fromTo(
        `.${styles.progressLine}`,
        { scaleX: 0 },
        { scaleX: 1, duration: 0.10, ease: 'power2.inOut' },
        0.12
      );

      // 20–65%: Steps appear sequentially with line extending
      const steps = stepsRef.current.filter(Boolean);
      steps.forEach((step, i) => {
        const progress = 0.20 + i * 0.12;

        // Step fades in
        tl.fromTo(
          step!,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.08, ease: 'power2.out' },
          progress
        );

        // Icon stroke draw
        tl.call(
          () => { step?.classList.add(styles.stepActive); },
          [],
          progress + 0.02
        );

        // Arrow segment extends
        if (i < steps.length - 1) {
          const segment = section.querySelector(`.${styles.arrowSegment}[data-index="${i}"]`);
          if (segment) {
            tl.fromTo(
              segment,
              { scaleX: 0, opacity: 0 },
              { scaleX: 1, opacity: 1, duration: 0.06, ease: 'power2.out' },
              progress + 0.06
            );
          }
        }
      });

      // 75–90%: Statement card mask reveal
      tl.fromTo(
        statementRef.current,
        { clipPath: 'inset(100% 0 0 0)', opacity: 0 },
        { clipPath: 'inset(0% 0 0 0)', opacity: 1, duration: 0.12, ease: 'power2.out' },
        0.75
      );

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="scene-09-partnership"
      className={styles.section}
      aria-label="Partnership Model"
    >
      <div className={styles.viewport}>
        {/* Header */}
        <div className={styles.header}>
          <p className={styles.label}>Partnership Model</p>
          <h2 className={styles.title}>From material to product deployment.</h2>
        </div>

        {/* Timeline */}
        <div className={styles.timelineContainer}>
          {/* Base line */}
          <div className={styles.timelineBase}>
            <div className={styles.progressLine} />
          </div>

          {/* Steps */}
          <div className={styles.stepsRow}>
            {PARTNERSHIP_STEPS.map((step, index) => (
              <div key={step.step} className={styles.stepWrapper}>
                <div
                  ref={(el) => { stepsRef.current[index] = el; }}
                  className={styles.step}
                  onMouseEnter={() => handleStepEnter(index)}
                  onMouseLeave={() => handleStepLeave(index)}
                >
                  <div className={styles.stepNumber}>{step.step}</div>
                  <div className={styles.stepIcon}>{STEP_ICONS[index]}</div>
                  <h3 className={styles.stepTitle}>{step.title}</h3>
                  <p className={styles.stepDesc}>{step.description}</p>
                </div>

                {/* Arrow segment between steps */}
                {index < PARTNERSHIP_STEPS.length - 1 && (
                  <div className={styles.arrowSegment} data-index={index}>
                    <svg viewBox="0 0 40 12" fill="none" preserveAspectRatio="none">
                      <line x1="0" y1="6" x2="34" y2="6" stroke="currentColor" strokeWidth="1.5" />
                      <polyline points="30,2 36,6 30,10" stroke="currentColor" strokeWidth="1.5" fill="none" />
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Final Statement */}
        <div ref={statementRef} className={styles.statementCard}>
          <p className={styles.statementText}>
            ELEMENTA is a{' '}
            <span className={styles.amberHighlight}>
              material and product development partner
            </span>
            , not only a fabric supplier.
          </p>
        </div>
      </div>
    </section>
  );
}
