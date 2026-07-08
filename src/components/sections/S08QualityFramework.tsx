'use client';

import { useEffect, useRef, useCallback } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap-config';
import { useCursorContext } from '@/lib/cursor-context';
import { QUALITY_TESTS, CLAIM_CONTROLS } from '@/lib/constants';
import styles from './S08QualityFramework.module.css';

const TEST_ICONS: React.ReactNode[] = [
  /* Material inspection */
  <svg key="t0" viewBox="0 0 28 28" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="7" />
    <line x1="16" y1="16" x2="24" y2="24" />
  </svg>,
  /* Dimensional stability */
  <svg key="t1" viewBox="0 0 28 28" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <rect x="4" y="4" width="20" height="20" rx="2" />
    <line x1="4" y1="14" x2="24" y2="14" />
    <line x1="14" y1="4" x2="14" y2="24" />
  </svg>,
  /* Colorfastness */
  <svg key="t2" viewBox="0 0 28 28" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="14" cy="14" r="10" />
    <circle cx="14" cy="14" r="5" />
    <circle cx="14" cy="14" r="1" />
  </svg>,
  /* Air permeability */
  <svg key="t3" viewBox="0 0 28 28" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 14c3-4 5-4 8 0s5 4 8 0" />
    <path d="M6 20c3-4 5-4 8 0s5 4 8 0" />
    <path d="M6 8c3-4 5-4 8 0s5 4 8 0" />
  </svg>,
  /* Absorbency */
  <svg key="t4" viewBox="0 0 28 28" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 4c-4 6-8 10-8 15a8 8 0 0016 0c0-5-4-9-8-15z" />
  </svg>,
  /* Wear and wash */
  <svg key="t5" viewBox="0 0 28 28" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="14" cy="14" r="10" />
    <path d="M10 11a4 4 0 018 0" />
    <path d="M10 17a4 4 0 008 0" />
  </svg>,
  /* Production consistency */
  <svg key="t6" viewBox="0 0 28 28" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="4 18 10 12 16 16 24 8" />
    <polyline points="20 8 24 8 24 12" />
  </svg>,
];

const SEAL_ICONS: React.ReactNode[] = [
  /* No unsupported claims */
  <svg key="s0" viewBox="0 0 32 32" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="16" cy="16" r="12" />
    <line x1="10" y1="10" x2="22" y2="22" />
  </svg>,
  /* No sterile claim */
  <svg key="s1" viewBox="0 0 32 32" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 4l3 6h7l-5.5 4.5L22 22l-6-4.5L10 22l1.5-7.5L6 10h7z" />
    <line x1="8" y1="8" x2="24" y2="24" />
  </svg>,
  /* No surgical claim */
  <svg key="s2" viewBox="0 0 32 32" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <rect x="8" y="6" width="16" height="20" rx="2" />
    <line x1="12" y1="12" x2="20" y2="12" />
    <line x1="12" y1="16" x2="20" y2="16" />
    <line x1="12" y1="20" x2="16" y2="20" />
    <line x1="8" y1="6" x2="24" y2="26" />
  </svg>,
  /* No PPE claim */
  <svg key="s3" viewBox="0 0 32 32" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 4C10 4 6 10 6 16v8a2 2 0 002 2h16a2 2 0 002-2v-8c0-6-4-12-10-12z" />
    <line x1="6" y1="6" x2="26" y2="26" />
  </svg>,
];

export default function S08QualityFramework() {
  const sectionRef = useRef<HTMLElement>(null);
  const nodesRef = useRef<(HTMLDivElement | null)[]>([]);
  const sealsRef = useRef<(HTMLDivElement | null)[]>([]);

  const { setCursor, resetCursor } = useCursorContext();

  const handleNodeEnter = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    setCursor('icon');
    const tooltip = e.currentTarget.querySelector(`.${styles.nodeTooltip}`) as HTMLElement | null;
    if (tooltip) tooltip.style.opacity = '1';
  }, [setCursor]);

  const handleNodeLeave = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    resetCursor();
    const tooltip = e.currentTarget.querySelector(`.${styles.nodeTooltip}`) as HTMLElement | null;
    if (tooltip) tooltip.style.opacity = '0';
  }, [resetCursor]);

  const handleSealEnter = useCallback(() => {
    setCursor('card');
  }, [setCursor]);

  const handleSealLeave = useCallback(() => {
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

      // 12–18%: Timeline line draws left → right
      tl.fromTo(
        `.${styles.timelineLine}`,
        { scaleX: 0 },
        { scaleX: 1, duration: 0.10, ease: 'power2.inOut' },
        0.12
      );

      // 20–55%: Nodes light up progressively
      const nodes = nodesRef.current.filter(Boolean);
      nodes.forEach((node, i) => {
        tl.fromTo(
          node!,
          { opacity: 0, y: 20, scale: 0.8 },
          { opacity: 1, y: 0, scale: 1, duration: 0.06, ease: 'power2.out' },
          0.20 + i * 0.05
        );
        // Icon stroke draw
        tl.call(
          () => { node?.classList.add(styles.nodeActive); },
          [],
          0.22 + i * 0.05
        );
      });

      // 60–68%: Claim container fades in
      tl.fromTo(
        `.${styles.claimContainer}`,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.10, ease: 'power2.out' },
        0.60
      );

      // 70–90%: Seal cards stamp in
      const seals = sealsRef.current.filter(Boolean);
      seals.forEach((seal, i) => {
        tl.fromTo(
          seal!,
          { opacity: 0, scale: 1.3, rotate: -8 },
          { opacity: 1, scale: 1, rotate: 0, duration: 0.06, ease: 'back.out(1.4)' },
          0.70 + i * 0.05
        );
      });

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="scene-08-quality"
      className={styles.section}
      aria-label="Quality Framework"
    >
      <div className={styles.viewport}>
        {/* Header */}
        <div className={styles.header}>
          <p className={styles.label}>Quality Framework</p>
          <h2 className={styles.title}>Verified before commercial release.</h2>
        </div>

        {/* Timeline */}
        <div className={styles.timelineContainer}>
          <div className={styles.timelineTrack}>
            <div className={styles.timelineLine} />
          </div>
          <div className={styles.nodesRow}>
            {QUALITY_TESTS.map((test, index) => (
              <div
                key={test}
                ref={(el) => { nodesRef.current[index] = el; }}
                className={styles.node}
                onMouseEnter={handleNodeEnter}
                onMouseLeave={handleNodeLeave}
              >
                <div className={styles.nodeDot} />
                <div className={styles.nodeIcon}>{TEST_ICONS[index]}</div>
                <span className={styles.nodeLabel}>{test}</span>
                <div className={styles.nodeTooltip}>
                  Verified before commercial claim.
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Claim Control */}
        <div className={styles.claimContainer}>
          <p className={styles.claimLabel}>Claim Control</p>
          <div className={styles.sealsGrid}>
            {CLAIM_CONTROLS.map((claim, index) => (
              <div
                key={claim}
                ref={(el) => { sealsRef.current[index] = el; }}
                className={styles.sealCard}
                onMouseEnter={handleSealEnter}
                onMouseLeave={handleSealLeave}
              >
                <div className={styles.sealIcon}>{SEAL_ICONS[index]}</div>
                <span className={styles.sealText}>{claim}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
