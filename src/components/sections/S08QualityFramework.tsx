'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap-config';
import { useCursorContext } from '@/lib/cursor-context';
import { QUALITY_TESTS, CLAIM_CONTROLS } from '@/lib/constants';
import styles from './S08QualityFramework.module.css';

export default function S08QualityFramework() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const claimRef = useRef<HTMLDivElement>(null);
  const sealRefs = useRef<(HTMLDivElement | null)[]>([]);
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

      // 0% — Title mask reveal
      if (titleRef.current) {
        tl.fromTo(
          titleRef.current,
          { clipPath: 'inset(100% 0 0 0)' },
          { clipPath: 'inset(0% 0 0 0)', duration: 0.15, ease: 'power2.out' },
          0
        );
      }

      // 15% — Timeline line draws left→right
      if (lineRef.current) {
        tl.fromTo(
          lineRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.7, ease: 'power1.inOut' },
          0.15
        );
      }

      // 25%–85% — Each node lights up progressively
      const nodeCount = QUALITY_TESTS.length;
      const nodeWindow = 0.6; // 85% - 25% = 60% of timeline
      const nodeSlice = nodeWindow / nodeCount;

      nodeRefs.current.forEach((node, i) => {
        if (!node) return;
        const circle = node.querySelector(`.${styles.nodeCircleOuter}`);
        const label = node.querySelector(`.${styles.nodeLabel}`);
        const startPos = 0.25 + i * nodeSlice;

        // Circle appears
        if (circle) {
          tl.fromTo(
            circle,
            { opacity: 0, scale: 0.5 },
            { opacity: 1, scale: 1, duration: nodeSlice * 0.7, ease: 'back.out(1.7)' },
            startPos
          );
        }

        // Label appears
        if (label) {
          tl.fromTo(
            label,
            { opacity: 0, y: 10 },
            { opacity: 1, y: 0, duration: nodeSlice * 0.7, ease: 'power2.out' },
            startPos + nodeSlice * 0.2
          );
        }

        // Add active class at activation point
        tl.call(
          () => node.classList.add(styles.nodeActive),
          [],
          startPos + nodeSlice * 0.3
        );
      });

      // 92% — Claim Control block appears
      if (claimRef.current) {
        tl.fromTo(
          claimRef.current,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.08, ease: 'power2.out' },
          0.92
        );
      }

      // 100% — Seals appear with stamp animation
      sealRefs.current.forEach((seal, i) => {
        if (!seal) return;
        const stagger = i * 0.015;
        tl.fromTo(
          seal,
          { opacity: 0, scale: 1.3, rotation: 5 },
          {
            opacity: 1,
            scale: 1,
            rotation: 0,
            duration: 0.03,
            ease: 'back.out(2)',
          },
          0.95 + stagger
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const handleNodeEnter = () => {
    if (!isMobile) {
      setCursor('magnifier', 'INSPECT');
    }
  };

  const handleNodeLeave = () => {
    if (!isMobile) {
      resetCursor();
    }
  };

  const handleSealEnter = () => {
    if (!isMobile) {
      setCursor('icon', '');
    }
  };

  const handleSealLeave = () => {
    if (!isMobile) {
      resetCursor();
    }
  };

  return (
    <section ref={sectionRef} className={styles.section} aria-label="Quality Framework">
      {/* Header */}
      <div className={styles.header}>
        <p className={styles.label}>Quality Framework</p>
        <h2 ref={titleRef} className={styles.title}>
          Verified before commercial release.
        </h2>
      </div>

      {/* Timeline */}
      <div className={styles.timelineContainer}>
        <div className={styles.timelineTrack}>
          {/* Background line */}
          <div className={styles.timelineLine}>
            <div ref={lineRef} className={styles.timelineLineFill} />
          </div>

          {/* Test nodes */}
          {QUALITY_TESTS.map((test, index) => (
            <div
              key={test}
              ref={(el) => { nodeRefs.current[index] = el; }}
              className={styles.node}
              onMouseEnter={handleNodeEnter}
              onMouseLeave={handleNodeLeave}
            >
              {/* Tooltip (desktop only) */}
              <div className={styles.tooltip} aria-hidden="true">
                Measured before commercial claim.
              </div>

              <div className={styles.nodeCircleOuter}>
                <div className={styles.nodeCircleInner} />
              </div>
              <span className={styles.nodeLabel}>{test}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Claim Controls */}
      <div ref={claimRef} className={styles.claimSection}>
        <p className={styles.claimLabel}>Claim Controls</p>
        <div className={styles.claimGrid}>
          {CLAIM_CONTROLS.map((claim, index) => (
            <div
              key={claim}
              ref={(el) => { sealRefs.current[index] = el; }}
              className={styles.seal}
              onMouseEnter={handleSealEnter}
              onMouseLeave={handleSealLeave}
              role="img"
              aria-label={claim}
            >
              {claim}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
