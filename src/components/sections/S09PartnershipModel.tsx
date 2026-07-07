'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap-config';
import { useCursorContext } from '@/lib/cursor-context';
import { PARTNERSHIP_STEPS } from '@/lib/constants';
import styles from './S09PartnershipModel.module.css';

export default function S09PartnershipModel() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const lineWrapRef = useRef<HTMLDivElement>(null);
  const lineFillRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);
  const finalRef = useRef<HTMLDivElement>(null);
  const highlightRef = useRef<HTMLSpanElement>(null);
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

      // 15% — Empty timeline line appears
      if (lineWrapRef.current) {
        tl.fromTo(
          lineWrapRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.1, ease: 'power2.out' },
          0.15
        );
      }

      // Steps animate progressively: 25%, 40%, 55%, 70%
      const stepPositions = [0.25, 0.40, 0.55, 0.70];
      const lineFillPositions = [0.25, 0.40, 0.55, 0.70];

      stepRefs.current.forEach((step, i) => {
        if (!step) return;
        const circle = step.querySelector(`.${styles.stepCircle}`);
        const titleEl = step.querySelector(`.${styles.stepTitle}`);
        const pos = stepPositions[i];

        // Line extends to this node
        if (lineFillRef.current) {
          const fillAmount = (i + 1) / PARTNERSHIP_STEPS.length;
          tl.to(
            lineFillRef.current,
            { scaleX: fillAmount, duration: 0.12, ease: 'power1.inOut' },
            lineFillPositions[i]
          );
        }

        // Circle appears
        if (circle) {
          tl.fromTo(
            circle,
            { opacity: 0, scale: 0.6 },
            { opacity: 1, scale: 1, duration: 0.08, ease: 'back.out(1.7)' },
            pos
          );
        }

        // Title appears
        if (titleEl) {
          tl.fromTo(
            titleEl,
            { opacity: 0, y: 12 },
            { opacity: 1, y: 0, duration: 0.08, ease: 'power2.out' },
            pos + 0.03
          );
        }

        // Add active class
        tl.call(
          () => step.classList.add(styles.stepActive),
          [],
          pos + 0.05
        );
      });

      // 85% — Final statement mask reveal
      if (finalRef.current) {
        tl.fromTo(
          finalRef.current,
          { clipPath: 'inset(100% 0 0 0)' },
          { clipPath: 'inset(0% 0 0 0)', duration: 0.15, ease: 'power2.out' },
          0.85
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  const handleNodeEnter = () => {
    if (!isMobile) {
      setCursor('magnifier', 'DETAILS');
    }
  };

  const handleNodeLeave = () => {
    if (!isMobile) {
      resetCursor();
    }
  };

  const handleHighlightEnter = () => {
    if (!isMobile) {
      setCursor('icon', '');
    }
  };

  const handleHighlightLeave = () => {
    if (!isMobile) {
      resetCursor();
    }
  };

  return (
    <section ref={sectionRef} className={styles.section} aria-label="Partnership Model">
      {/* Header */}
      <div className={styles.header}>
        <p className={styles.label}>Partnership Model</p>
        <h2 ref={titleRef} className={styles.title}>
          From material to product deployment.
        </h2>
      </div>

      {/* Timeline */}
      <div className={styles.timelineContainer}>
        <div className={styles.timelineTrack}>
          {/* Background line */}
          <div ref={lineWrapRef} className={styles.timelineLine}>
            <div ref={lineFillRef} className={styles.timelineLineFill} />
          </div>

          {/* Step nodes */}
          {PARTNERSHIP_STEPS.map((item, index) => (
            <div
              key={item.step}
              ref={(el) => { stepRefs.current[index] = el; }}
              className={styles.stepNode}
              onMouseEnter={handleNodeEnter}
              onMouseLeave={handleNodeLeave}
            >
              <div className={styles.stepCircle}>{item.step}</div>
              <div className={styles.stepContent}>
                <h3 className={styles.stepTitle}>{item.title}</h3>
                <p className={styles.stepDescription}>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Final Statement */}
      <div ref={finalRef} className={styles.finalStatement}>
        <p className={styles.finalText}>
          ELEMENTA is a{' '}
          <span
            ref={highlightRef}
            className={styles.highlight}
            onMouseEnter={handleHighlightEnter}
            onMouseLeave={handleHighlightLeave}
          >
            material and product development partner
          </span>
          , not only a fabric supplier.
        </p>
      </div>
    </section>
  );
}
