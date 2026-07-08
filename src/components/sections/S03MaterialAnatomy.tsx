'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { gsap, ScrollTrigger } from '@/lib/gsap-config';
import { useCursorContext } from '@/lib/cursor-context';
import styles from './S03MaterialAnatomy.module.css';

/* ═════════════════════════════════════════════
   Inline SVG illustrations for each stage
   ═════════════════════════════════════════════ */

function FiberSVG({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* Scattered fiber strands */}
      <path d="M30 95 Q35 70, 28 50 Q22 30, 35 15" stroke="#B8860B" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <path d="M45 100 Q50 75, 43 55 Q38 35, 48 12" stroke="#B8860B" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <path d="M60 98 Q58 72, 62 52 Q66 32, 58 10" stroke="#B8860B" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <path d="M75 102 Q80 78, 73 58 Q68 38, 78 18" stroke="#B8860B" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <path d="M90 96 Q88 74, 92 54 Q95 34, 88 14" stroke="#B8860B" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      {/* Cross fibers */}
      <path d="M20 70 Q40 68, 55 72 Q70 76, 100 65" stroke="#D4A84B" strokeWidth="1" fill="none" strokeLinecap="round" opacity="0.6" />
      <path d="M15 45 Q35 50, 55 42 Q75 35, 105 48" stroke="#D4A84B" strokeWidth="1" fill="none" strokeLinecap="round" opacity="0.6" />
    </svg>
  );
}

function YarnSVG({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* Twisted yarn bundle — two helix strands */}
      <path d="M60 10 Q45 25, 60 40 Q75 55, 60 70 Q45 85, 60 100" stroke="#B8860B" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M60 10 Q75 25, 60 40 Q45 55, 60 70 Q75 85, 60 100" stroke="#B8860B" strokeWidth="2" fill="none" strokeLinecap="round" />
      {/* Twist marks */}
      <path d="M50 22 Q60 28, 70 22" stroke="#D4A84B" strokeWidth="1" fill="none" opacity="0.5" />
      <path d="M50 42 Q60 36, 70 42" stroke="#D4A84B" strokeWidth="1" fill="none" opacity="0.5" />
      <path d="M50 62 Q60 68, 70 62" stroke="#D4A84B" strokeWidth="1" fill="none" opacity="0.5" />
      <path d="M50 82 Q60 76, 70 82" stroke="#D4A84B" strokeWidth="1" fill="none" opacity="0.5" />
      {/* Core line */}
      <line x1="60" y1="8" x2="60" y2="112" stroke="#B8860B" strokeWidth="0.5" opacity="0.3" />
    </svg>
  );
}

function WeaveSVG({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* 5×5 plain weave grid */}
      {/* Warp (vertical) */}
      <line x1="20" y1="10" x2="20" y2="110" stroke="#B8860B" strokeWidth="1.5" />
      <line x1="40" y1="10" x2="40" y2="110" stroke="#B8860B" strokeWidth="1.5" />
      <line x1="60" y1="10" x2="60" y2="110" stroke="#B8860B" strokeWidth="1.5" />
      <line x1="80" y1="10" x2="80" y2="110" stroke="#B8860B" strokeWidth="1.5" />
      <line x1="100" y1="10" x2="100" y2="110" stroke="#B8860B" strokeWidth="1.5" />
      {/* Weft (horizontal) — interlaced */}
      <path d="M10 20 Q20 14, 30 20 Q40 26, 50 20 Q60 14, 70 20 Q80 26, 90 20 Q100 14, 110 20" stroke="#B8860B" strokeWidth="1.5" fill="none" />
      <path d="M10 40 Q20 46, 30 40 Q40 34, 50 40 Q60 46, 70 40 Q80 34, 90 40 Q100 46, 110 40" stroke="#B8860B" strokeWidth="1.5" fill="none" />
      <path d="M10 60 Q20 54, 30 60 Q40 66, 50 60 Q60 54, 70 60 Q80 66, 90 60 Q100 54, 110 60" stroke="#B8860B" strokeWidth="1.5" fill="none" />
      <path d="M10 80 Q20 86, 30 80 Q40 74, 50 80 Q60 86, 70 80 Q80 74, 90 80 Q100 86, 110 80" stroke="#B8860B" strokeWidth="1.5" fill="none" />
      <path d="M10 100 Q20 94, 30 100 Q40 106, 50 100 Q60 94, 70 100 Q80 106, 90 100 Q100 94, 110 100" stroke="#B8860B" strokeWidth="1.5" fill="none" />
    </svg>
  );
}

/* ── Arrow connector SVG ── */
function ArrowSVG({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <line x1="0" y1="12" x2="38" y2="12" stroke="#B8860B" strokeWidth="1.5" strokeLinecap="round" />
      <polyline points="34,6 42,12 34,18" stroke="#B8860B" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ═════════════════════════════════════════════
   Data for composition cards
   ═════════════════════════════════════════════ */
const COMPOSITION_CARDS = [
  {
    title: '80% Polyester',
    traits: ['Durability', 'Shape stability', 'Easy care'],
    color: 'var(--color-amber)',
  },
  {
    title: '20% Viscose',
    traits: ['Soft touch', 'Smooth surface', 'Comfort'],
    color: 'var(--color-amber-light)',
  },
  {
    title: 'Plain Weave 1/1',
    traits: ['Balanced structure', 'Clean surface', 'Stable construction'],
    color: 'var(--color-amber-dark)',
  },
] as const;

/* ═════════════════════════════════════════════
   Main Component
   ═════════════════════════════════════════════ */
export default function S03MaterialAnatomy() {
  const sectionRef = useRef<HTMLElement>(null);
  const { setCursor, resetCursor } = useCursorContext();

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
          pin: true,
          anticipatePin: 1,
        },
      });

      /* 0.00–0.06 — Label mask-up */
      tl.fromTo(
        `.${styles.label}`,
        { clipPath: 'inset(100% 0 0 0)' },
        { clipPath: 'inset(0% 0 0 0)', duration: 0.06, ease: 'power2.out' },
        0
      );

      /* 0.06–0.12 — Title */
      tl.fromTo(
        `.${styles.title}`,
        { clipPath: 'inset(100% 0 0 0)' },
        { clipPath: 'inset(0% 0 0 0)', duration: 0.06, ease: 'power2.out' },
        0.06
      );

      /* 0.14–0.22 — FIBER stage */
      tl.fromTo(
        `.${styles.stageCard}:nth-child(1)`,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.08, ease: 'power2.out' },
        0.14
      );
      tl.fromTo(
        `.${styles.stageSvg}:nth-child(1) path, .${styles.stageSvg}:nth-child(1) line`,
        { strokeDashoffset: 200, strokeDasharray: 200 },
        { strokeDashoffset: 0, duration: 0.08, stagger: 0.01, ease: 'power1.inOut' },
        0.14
      );

      /* 0.22–0.27 — Arrow 1 draws */
      tl.fromTo(
        `.${styles.arrow}:nth-child(2)`,
        { opacity: 0, scaleX: 0 },
        { opacity: 1, scaleX: 1, duration: 0.05, ease: 'power2.out', transformOrigin: 'left center' },
        0.22
      );

      /* 0.27–0.35 — YARN stage */
      tl.fromTo(
        `.${styles.stageCard}:nth-child(3)`,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.08, ease: 'power2.out' },
        0.27
      );

      /* 0.35–0.40 — Arrow 2 draws */
      tl.fromTo(
        `.${styles.arrow}:nth-child(4)`,
        { opacity: 0, scaleX: 0 },
        { opacity: 1, scaleX: 1, duration: 0.05, ease: 'power2.out', transformOrigin: 'left center' },
        0.35
      );

      /* 0.40–0.48 — WEAVE stage */
      tl.fromTo(
        `.${styles.stageCard}:nth-child(5)`,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.08, ease: 'power2.out' },
        0.40
      );

      /* 0.48–0.53 — Arrow 3 draws */
      tl.fromTo(
        `.${styles.arrow}:nth-child(6)`,
        { opacity: 0, scaleX: 0 },
        { opacity: 1, scaleX: 1, duration: 0.05, ease: 'power2.out', transformOrigin: 'left center' },
        0.48
      );

      /* 0.53–0.62 — FABRIC stage (image card) */
      tl.fromTo(
        `.${styles.stageCard}:nth-child(7)`,
        { opacity: 0, y: 30, scale: 0.9 },
        { opacity: 1, y: 0, scale: 1, duration: 0.09, ease: 'power2.out' },
        0.53
      );

      /* 0.68–0.90 — 3 composition cards stagger */
      tl.fromTo(
        `.${styles.compCard}`,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.06, stagger: 0.06, ease: 'power2.out' },
        0.68
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="scene-03-anatomy"
      className={styles.section}
      aria-label="Material Anatomy — From fiber to fabric structure"
    >
      <div className={styles.inner}>
        {/* ── Header ── */}
        <header className={styles.header}>
          <p className={styles.label}>Material Anatomy</p>
          <h2 className={styles.title}>From fiber to fabric structure.</h2>
        </header>

        {/* ── 4-Stage Flow ── */}
        <div className={styles.stageFlow}>
          {/* Stage 1: FIBER */}
          <div className={styles.stageCard}>
            <div className={styles.stageVisual}>
              <FiberSVG className={styles.stageSvg} />
            </div>
            <span className={styles.stageLabel}>Fiber</span>
          </div>

          {/* Arrow 1 */}
          <div className={styles.arrow}>
            <ArrowSVG />
          </div>

          {/* Stage 2: YARN */}
          <div className={styles.stageCard}>
            <div className={styles.stageVisual}>
              <YarnSVG className={styles.stageSvg} />
            </div>
            <span className={styles.stageLabel}>Yarn</span>
          </div>

          {/* Arrow 2 */}
          <div className={styles.arrow}>
            <ArrowSVG />
          </div>

          {/* Stage 3: WEAVE */}
          <div className={styles.stageCard}>
            <div className={styles.stageVisual}>
              <WeaveSVG className={styles.stageSvg} />
            </div>
            <span className={styles.stageLabel}>Weave</span>
          </div>

          {/* Arrow 3 */}
          <div className={styles.arrow}>
            <ArrowSVG />
          </div>

          {/* Stage 4: FABRIC */}
          <div
            className={`${styles.stageCard} ${styles.fabricStage}`}
            onMouseEnter={() => setCursor('magnifier')}
            onMouseLeave={resetCursor}
          >
            <div className={styles.fabricCircle}>
              <Image
                src="/assets/fabric-macro-01.png"
                alt="Plain 11092 finished fabric"
                fill
                sizes="140px"
                style={{ objectFit: 'cover' }}
              />
            </div>
            <span className={styles.stageLabel}>Fabric</span>
          </div>
        </div>

        {/* ── Composition Cards ── */}
        <div className={styles.compRow}>
          {COMPOSITION_CARDS.map((card) => (
            <div key={card.title} className={styles.compCard}>
              <div
                className={styles.compAccent}
                style={{ background: card.color }}
              />
              <h3 className={styles.compTitle}>{card.title}</h3>
              <ul className={styles.compTraits}>
                {card.traits.map((trait) => (
                  <li key={trait} className={styles.compTrait}>
                    <span className={styles.traitDot} style={{ background: card.color }} />
                    {trait}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
