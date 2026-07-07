'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { gsap, ScrollTrigger } from '@/lib/gsap-config';
import { useCursorContext } from '@/lib/cursor-context';
import styles from './S01Hero.module.css';

/* -------------------------------------------------------
   Plain Weave 1/1 SVG — 3×3 interlaced grid
   Amber stroke, drawn via stroke-dashoffset animation
   ------------------------------------------------------- */
function PlainWeaveSvg({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Plain weave 1/1 pattern"
    >
      {/* Horizontal threads (weft) */}
      <line x1="4" y1="12" x2="44" y2="12" stroke="#B8860B" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="4" y1="24" x2="44" y2="24" stroke="#B8860B" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="4" y1="36" x2="44" y2="36" stroke="#B8860B" strokeWidth="2.5" strokeLinecap="round" />

      {/* Vertical threads (warp) — segments showing over/under interlacing */}
      {/* Column 1 */}
      <line x1="12" y1="4"  x2="12" y2="10" stroke="#B8860B" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="12" y1="14" x2="12" y2="22" stroke="#B8860B" strokeWidth="2.5" strokeLinecap="round" opacity="0.45" />
      <line x1="12" y1="26" x2="12" y2="34" stroke="#B8860B" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="12" y1="38" x2="12" y2="44" stroke="#B8860B" strokeWidth="2.5" strokeLinecap="round" opacity="0.45" />

      {/* Column 2 */}
      <line x1="24" y1="4"  x2="24" y2="10" stroke="#B8860B" strokeWidth="2.5" strokeLinecap="round" opacity="0.45" />
      <line x1="24" y1="14" x2="24" y2="22" stroke="#B8860B" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="24" y1="26" x2="24" y2="34" stroke="#B8860B" strokeWidth="2.5" strokeLinecap="round" opacity="0.45" />
      <line x1="24" y1="38" x2="24" y2="44" stroke="#B8860B" strokeWidth="2.5" strokeLinecap="round" />

      {/* Column 3 */}
      <line x1="36" y1="4"  x2="36" y2="10" stroke="#B8860B" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="36" y1="14" x2="36" y2="22" stroke="#B8860B" strokeWidth="2.5" strokeLinecap="round" opacity="0.45" />
      <line x1="36" y1="26" x2="36" y2="34" stroke="#B8860B" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="36" y1="38" x2="36" y2="44" stroke="#B8860B" strokeWidth="2.5" strokeLinecap="round" opacity="0.45" />
    </svg>
  );
}

/* -------------------------------------------------------
   Hero Keywords
   ------------------------------------------------------- */
const KEYWORDS = ['Balanced', 'Durable', 'Breathable', 'Easy care'] as const;

/* -------------------------------------------------------
   S01 Hero Section
   ------------------------------------------------------- */
export default function S01Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const fabricRef = useRef<HTMLImageElement>(null);
  const { setCursor, resetCursor } = useCursorContext();

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      const section = sectionRef.current!;

      /* ---- Main pinned timeline ---- */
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

      /* 0% → fabric macro settle 1.08 → 1.00 */
      tl.fromTo(
        `.${styles.fabricImage}`,
        { scale: 1.08 },
        { scale: 1.0, duration: 0.15, ease: 'none' },
        0
      );

      /* 10% → logo + label fade in */
      tl.to(
        `.${styles.logo}`,
        { opacity: 1, duration: 0.1, ease: 'power2.out' },
        0.1
      );
      tl.to(
        `.${styles.label}`,
        { opacity: 1, duration: 0.1, ease: 'power2.out' },
        0.12
      );

      /* 20% → headline mask reveal */
      tl.to(
        `.${styles.headline}`,
        { clipPath: 'inset(0% 0 0 0)', duration: 0.15, ease: 'power2.out' },
        0.2
      );

      /* 35% → body copy fade-slide in */
      tl.to(
        `.${styles.bodyCopy}`,
        { opacity: 1, y: 0, duration: 0.12, ease: 'power2.out' },
        0.35
      );

      /* 50% → weave SVG stroke draw */
      const weavePaths = section.querySelectorAll(`.${styles.weaveIcon} line`);
      if (weavePaths.length > 0) {
        weavePaths.forEach((el) => {
          const length = (el as SVGLineElement).getTotalLength?.() || 60;
          gsap.set(el, { strokeDasharray: length, strokeDashoffset: length });
        });
        tl.to(
          weavePaths,
          { strokeDashoffset: 0, duration: 0.15, stagger: 0.008, ease: 'none' },
          0.5
        );
      }

      /* 65-80% → keywords stagger */
      tl.to(
        `.${styles.keyword}`,
        {
          opacity: 1,
          y: 0,
          duration: 0.08,
          stagger: 0.04,
          ease: 'power2.out',
        },
        0.65
      );

      /* 90% → fabric zoom 1.00 → 1.15 for transition feel */
      tl.to(
        `.${styles.fabricImage}`,
        { scale: 1.15, duration: 0.1, ease: 'none' },
        0.9
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  /* ---- Cursor handlers ---- */
  const handleFabricEnter = () => setCursor('magnifier');
  const handleFabricLeave = () => resetCursor();
  const handleWeaveEnter = () => setCursor('icon');
  const handleWeaveLeave = () => resetCursor();

  return (
    <section
      ref={sectionRef}
      className={styles.section}
      id="hero"
      aria-label="Hero — Plain 11092 Material Entry"
    >
      <div className={styles.pinWrapper}>
        <div className={styles.grid}>
          {/* ---- Left Panel ---- */}
          <div className={styles.leftPanel}>
            <Image
              src="/logo/elementa-med.svg"
              alt="ELEMENTA MED logo"
              width={200}
              height={48}
              priority
              className={styles.logo}
            />

            <span className={styles.label}>Hospital Textile Base Fabric</span>

            <div className={styles.headlineWrapper}>
              <h1 className={styles.headline}>Plain 11092</h1>
            </div>

            <p className={styles.bodyCopy}>
              Hospital textile base fabric researched and developed by ELEMENTA.
              Engineered with 80% Polyester&thinsp;/&thinsp;20% Viscose at 110&thinsp;gr/m²
              for balanced performance across medical uniforms, patient apparel,
              and hospital bedding systems.
            </p>
          </div>

          {/* ---- Right Panel ---- */}
          <div
            className={styles.rightPanel}
            onMouseEnter={handleFabricEnter}
            onMouseLeave={handleFabricLeave}
          >
            <div className={styles.fabricImageWrapper}>
              <Image
                src="/images/hero/hero-fabric.png"
                alt="Plain 11092 fabric macro texture"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                priority
                className={styles.fabricImage}
                ref={fabricRef}
              />
              <div className={styles.fabricOverlay} />
            </div>
          </div>
        </div>

        {/* ---- Bottom Strip ---- */}
        <div className={styles.bottomStrip}>
          <div
            className={styles.weaveIconWrapper}
            onMouseEnter={handleWeaveEnter}
            onMouseLeave={handleWeaveLeave}
            role="img"
            aria-label="Plain weave 1/1 structure"
          >
            <PlainWeaveSvg className={styles.weaveIcon} />
          </div>

          <div className={styles.keywordsRow}>
            {KEYWORDS.map((kw) => (
              <span key={kw} className={styles.keyword}>
                {kw}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
