'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { gsap, ScrollTrigger } from '@/lib/gsap-config';
import { useCursorContext } from '@/lib/cursor-context';
import { MATERIAL_SPECS } from '@/lib/constants';
import styles from './S02MaterialOverview.module.css';

/* -------------------------------------------------------
   Plain Weave 1/1 SVG (small diagram for weave card)
   ------------------------------------------------------- */
function PlainWeaveSvg({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 52 52"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Plain weave 1/1 structure diagram"
    >
      {/* Horizontal threads */}
      <line x1="4" y1="13" x2="48" y2="13" stroke="#B8860B" strokeWidth="2" strokeLinecap="round" />
      <line x1="4" y1="26" x2="48" y2="26" stroke="#B8860B" strokeWidth="2" strokeLinecap="round" />
      <line x1="4" y1="39" x2="48" y2="39" stroke="#B8860B" strokeWidth="2" strokeLinecap="round" />

      {/* Vertical interlaced segments — Col 1 (over-under-over) */}
      <line x1="13" y1="4"  x2="13" y2="11" stroke="#B8860B" strokeWidth="2" strokeLinecap="round" />
      <line x1="13" y1="15" x2="13" y2="24" stroke="#B8860B" strokeWidth="2" strokeLinecap="round" opacity="0.4" />
      <line x1="13" y1="28" x2="13" y2="37" stroke="#B8860B" strokeWidth="2" strokeLinecap="round" />
      <line x1="13" y1="41" x2="13" y2="48" stroke="#B8860B" strokeWidth="2" strokeLinecap="round" opacity="0.4" />

      {/* Col 2 (under-over-under) */}
      <line x1="26" y1="4"  x2="26" y2="11" stroke="#B8860B" strokeWidth="2" strokeLinecap="round" opacity="0.4" />
      <line x1="26" y1="15" x2="26" y2="24" stroke="#B8860B" strokeWidth="2" strokeLinecap="round" />
      <line x1="26" y1="28" x2="26" y2="37" stroke="#B8860B" strokeWidth="2" strokeLinecap="round" opacity="0.4" />
      <line x1="26" y1="41" x2="26" y2="48" stroke="#B8860B" strokeWidth="2" strokeLinecap="round" />

      {/* Col 3 (over-under-over) */}
      <line x1="39" y1="4"  x2="39" y2="11" stroke="#B8860B" strokeWidth="2" strokeLinecap="round" />
      <line x1="39" y1="15" x2="39" y2="24" stroke="#B8860B" strokeWidth="2" strokeLinecap="round" opacity="0.4" />
      <line x1="39" y1="28" x2="39" y2="37" stroke="#B8860B" strokeWidth="2" strokeLinecap="round" />
      <line x1="39" y1="41" x2="39" y2="48" stroke="#B8860B" strokeWidth="2" strokeLinecap="round" opacity="0.4" />
    </svg>
  );
}

/* -------------------------------------------------------
   Application tags
   ------------------------------------------------------- */
const APPLICATIONS = [
  'Medical Uniforms',
  'Patient Apparel',
  'Hospital Bedding',
  'Operational Textiles',
] as const;

/* -------------------------------------------------------
   S02 Material Overview Section
   ------------------------------------------------------- */
export default function S02MaterialOverview() {
  const sectionRef = useRef<HTMLElement>(null);
  const { setCursor, resetCursor } = useCursorContext();

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      const section = sectionRef.current!;
      const triggerConfig = {
        trigger: section,
        start: 'top 80%',
        end: 'bottom 20%',
        scrub: 1,
      };

      /* ---- Master timeline ---- */
      const tl = gsap.timeline({ scrollTrigger: triggerConfig });

      /* 0% → label + title fade in */
      tl.to(
        `.${styles.label}`,
        { opacity: 1, duration: 0.1, ease: 'power2.out' },
        0
      );
      tl.to(
        `.${styles.title}`,
        { opacity: 1, scale: 1, duration: 0.12, ease: 'power2.out' },
        0.05
      );

      /* 15% → subtitle */
      tl.to(
        `.${styles.subtitle}`,
        { opacity: 1, y: 0, duration: 0.1, ease: 'power2.out' },
        0.15
      );

      /* 25% → table container clip reveal left→right */
      tl.to(
        `.${styles.tableContainer}`,
        { clipPath: 'inset(0 0% 0 0)', duration: 0.2, ease: 'power2.inOut' },
        0.25
      );

      /* 35% → table rows stagger */
      tl.to(
        `.${styles.specRow}`,
        {
          opacity: 1,
          y: 0,
          duration: 0.08,
          stagger: 0.03,
          ease: 'power2.out',
        },
        0.35
      );

      /* 55% → fabric card slide up */
      tl.to(
        `.${styles.fabricCard}`,
        { opacity: 1, y: 0, duration: 0.15, ease: 'power2.out' },
        0.55
      );

      /* 70% → weave card SVG stroke draw */
      const weavePaths = section.querySelectorAll(`.${styles.weaveSvg} line`);
      if (weavePaths.length > 0) {
        weavePaths.forEach((el) => {
          const length = (el as SVGLineElement).getTotalLength?.() || 50;
          gsap.set(el, { strokeDasharray: length, strokeDashoffset: length });
        });
        tl.to(
          weavePaths,
          { strokeDashoffset: 0, duration: 0.12, stagger: 0.006, ease: 'none' },
          0.7
        );
      }

      /* 85% → applications block */
      tl.to(
        `.${styles.applications}`,
        { opacity: 1, y: 0, duration: 0.1, ease: 'power2.out' },
        0.85
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  /* ---- Cursor handlers ---- */
  const handleFabricEnter = () => setCursor('magnifier');
  const handleFabricLeave = () => resetCursor();

  return (
    <section
      ref={sectionRef}
      className={styles.section}
      id="material-overview"
      aria-label="Material Overview — Plain 11092"
    >
      <div className={styles.grid}>
        {/* ---- Left Column ---- */}
        <div className={styles.leftColumn}>
          {/* Header */}
          <div className={styles.header}>
            <span className={styles.label}>Material Overview</span>
            <h2 className={styles.title}>Plain 11092</h2>
            <p className={styles.subtitle}>
              A foundational woven fabric designed for hospital textile systems —
              balancing comfort, durability, and operational efficiency across
              multiple product categories.
            </p>
          </div>

          {/* Spec Table */}
          <div className={styles.tableContainer}>
            <table className={styles.specTable}>
              <tbody>
                {MATERIAL_SPECS.map((spec) => (
                  <tr key={spec.label} className={styles.specRow}>
                    <td className={styles.specIcon}>
                      <span className={styles.specIconDot} aria-hidden="true" />
                    </td>
                    <td className={styles.specLabel}>{spec.label}</td>
                    <td className={styles.specValue}>{spec.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Applications */}
          <div className={styles.applications}>
            <span className={styles.applicationsLabel}>Applications</span>
            <div className={styles.applicationsTags}>
              {APPLICATIONS.map((app) => (
                <span key={app} className={styles.tag}>
                  {app}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* ---- Right Column ---- */}
        <div className={styles.rightColumn}>
          {/* Fabric Image Card */}
          <div
            className={styles.fabricCard}
            onMouseEnter={handleFabricEnter}
            onMouseLeave={handleFabricLeave}
          >
            <Image
              src="/images/hero/material-overview.png"
              alt="Plain 11092 fabric close-up texture"
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              className={styles.fabricImage}
            />
            <div className={styles.fabricCardCaption}>
              <span className={styles.fabricCardLabel}>Base Fabric</span>
              <span className={styles.fabricCardTitle}>110 gr/m² · 1/1 Woven</span>
            </div>
          </div>

          {/* Weave Diagram Card */}
          <div className={styles.weaveCard}>
            <div className={styles.weaveSvgWrapper}>
              <PlainWeaveSvg className={styles.weaveSvg} />
            </div>
            <div className={styles.weaveInfo}>
              <span className={styles.weaveTitle}>Plain Weave 1/1</span>
              <span className={styles.weaveDesc}>
                Each warp thread crosses alternately over and under each weft
                thread, creating the most balanced and durable interlacing structure.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
