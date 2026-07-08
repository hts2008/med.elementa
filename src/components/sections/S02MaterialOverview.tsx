'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { gsap, ScrollTrigger } from '@/lib/gsap-config';
import { useCursorContext } from '@/lib/cursor-context';
import { BRAND, MATERIAL_SPECS } from '@/lib/constants';
import styles from './S02MaterialOverview.module.css';

/* ── Spec row icon: amber dot ── */
function SpecDot() {
  return (
    <svg
      className={styles.specDot}
      width="8"
      height="8"
      viewBox="0 0 8 8"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="4" cy="4" r="4" fill="#B8860B" />
    </svg>
  );
}

/* ── Plain Weave Badge SVG (compact 3×3 grid) ── */
function WeaveBadgeSVG({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 60 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Vertical warp */}
      <line x1="10" y1="2" x2="10" y2="58" stroke="#B8860B" strokeWidth="1.5" />
      <line x1="30" y1="2" x2="30" y2="58" stroke="#B8860B" strokeWidth="1.5" />
      <line x1="50" y1="2" x2="50" y2="58" stroke="#B8860B" strokeWidth="1.5" />
      {/* Horizontal weft — interlace */}
      <path d="M2 10 Q10 5, 20 10 Q30 15, 40 10 Q50 5, 58 10" stroke="#B8860B" strokeWidth="1.5" fill="none" />
      <path d="M2 30 Q10 35, 20 30 Q30 25, 40 30 Q50 35, 58 30" stroke="#B8860B" strokeWidth="1.5" fill="none" />
      <path d="M2 50 Q10 45, 20 50 Q30 55, 40 50 Q50 45, 58 50" stroke="#B8860B" strokeWidth="1.5" fill="none" />
    </svg>
  );
}

export default function S02MaterialOverview() {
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

      /* 0.00–0.05 — Label */
      tl.fromTo(
        `.${styles.label}`,
        { clipPath: 'inset(100% 0 0 0)' },
        { clipPath: 'inset(0% 0 0 0)', duration: 0.06, ease: 'power2.out' },
        0
      );

      /* 0.06–0.14 — Headline */
      tl.fromTo(
        `.${styles.headline}`,
        { clipPath: 'inset(100% 0 0 0)' },
        { clipPath: 'inset(0% 0 0 0)', duration: 0.08, ease: 'power2.out' },
        0.06
      );

      /* 0.14–0.20 — Subtitle */
      tl.fromTo(
        `.${styles.subtitle}`,
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.06, ease: 'power2.out' },
        0.14
      );

      /* 0.22–0.28 — Table border draw */
      tl.fromTo(
        `.${styles.specTable}`,
        { opacity: 0 },
        { opacity: 1, duration: 0.06, ease: 'power2.out' },
        0.22
      );

      /* 0.28–0.60 — Table rows stagger */
      tl.fromTo(
        `.${styles.specRow}`,
        { opacity: 0, x: -20 },
        { opacity: 1, x: 0, duration: 0.04, stagger: 0.04, ease: 'power2.out' },
        0.28
      );

      /* 0.62–0.72 — Fabric card slides up */
      tl.fromTo(
        `.${styles.fabricCard}`,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.1, ease: 'power2.out' },
        0.62
      );

      /* 0.74–0.82 — Applications card */
      tl.fromTo(
        `.${styles.appCard}`,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.08, ease: 'power2.out' },
        0.74
      );

      /* 0.84–0.92 — Weave badge card */
      tl.fromTo(
        `.${styles.weaveCard}`,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.08, ease: 'power2.out' },
        0.84
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="scene-02-overview"
      className={styles.section}
      aria-label="Material Overview — Plain 11092"
    >
      <div className={styles.inner}>
        {/* ── Header ── */}
        <header className={styles.header}>
          <p className={styles.label}>Material Overview</p>
          <h2 className={styles.headline}>{BRAND.product}</h2>
          <p className={styles.subtitle}>
            Base fabric for hospital textiles — designed for comfort, clarity, and everyday use.
          </p>
        </header>

        {/* ── Content grid ── */}
        <div className={styles.grid}>
          {/* Left: Spec table + Applications */}
          <div className={styles.leftCol}>
            <div className={styles.specTable}>
              {MATERIAL_SPECS.map((spec) => (
                <div key={spec.label} className={styles.specRow}>
                  <div className={styles.specLabel}>
                    <SpecDot />
                    <span>{spec.label}</span>
                  </div>
                  <div className={styles.specValue}>{spec.value}</div>
                </div>
              ))}
            </div>

            <div className={styles.appCard}>
              <span className={styles.cardLabel}>Applications</span>
              <p className={styles.cardDesc}>
                Developed for medical uniforms, patient apparel, hospital bed linen, and operational support textiles.
              </p>
              <div className={styles.tagRow}>
                {['Uniforms', 'Patient wear', 'Bed linen', 'Operations'].map((tag) => (
                  <span key={tag} className={styles.tag}>{tag}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Fabric card + Weave badge */}
          <div className={styles.rightCol}>
            <div
              className={styles.fabricCard}
              onMouseEnter={() => setCursor('magnifier')}
              onMouseLeave={resetCursor}
            >
              <div className={styles.fabricImageWrap}>
                <Image
                  src="/assets/fabric-macro-01.png"
                  alt="Plain 11092 fabric macro texture"
                  fill
                  sizes="(max-width: 768px) 100vw, 45vw"
                  style={{ objectFit: 'cover' }}
                />
              </div>
              <div className={styles.fabricCaption}>
                <span>Base Fabric</span>
                <span className={styles.captionDivider}>·</span>
                <span>110 gr/m²</span>
                <span className={styles.captionDivider}>·</span>
                <span>1/1 Woven</span>
              </div>
            </div>

            <div className={styles.weaveCard}>
              <div className={styles.weaveIconWrap}>
                <WeaveBadgeSVG className={styles.weaveSvg} />
              </div>
              <div className={styles.weaveInfo}>
                <span className={styles.weaveTitle}>Plain Weave</span>
                <span className={styles.weaveDesc}>
                  1/1 balanced interlace — clean surface, consistent structure.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
