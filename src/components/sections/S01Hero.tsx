'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { gsap, ScrollTrigger } from '@/lib/gsap-config';
import { useCursorContext } from '@/lib/cursor-context';
import { BRAND } from '@/lib/constants';
import styles from './S01Hero.module.css';

/* ── Plain Weave 4×4 SVG ── */
function PlainWeaveSVG({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Warp (vertical) threads */}
      <line x1="10" y1="0" x2="10" y2="80" stroke="#B8860B" strokeWidth="2" strokeLinecap="round" />
      <line x1="30" y1="0" x2="30" y2="80" stroke="#B8860B" strokeWidth="2" strokeLinecap="round" />
      <line x1="50" y1="0" x2="50" y2="80" stroke="#B8860B" strokeWidth="2" strokeLinecap="round" />
      <line x1="70" y1="0" x2="70" y2="80" stroke="#B8860B" strokeWidth="2" strokeLinecap="round" />
      {/* Weft (horizontal) threads — interlaced */}
      <path d="M0 10 Q10 4, 20 10 Q30 16, 40 10 Q50 4, 60 10 Q70 16, 80 10" stroke="#B8860B" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M0 30 Q10 36, 20 30 Q30 24, 40 30 Q50 36, 60 30 Q70 24, 80 30" stroke="#B8860B" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M0 50 Q10 44, 20 50 Q30 56, 40 50 Q50 44, 60 50 Q70 56, 80 50" stroke="#B8860B" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M0 70 Q10 76, 20 70 Q30 64, 40 70 Q50 76, 60 70 Q70 64, 80 70" stroke="#B8860B" strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  );
}

const WEAVE_KEYWORDS = ['Balanced', 'Durable', 'Breathable', 'Easy care'] as const;

export default function S01Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const fabricRef = useRef<HTMLDivElement>(null);
  const weaveModuleRef = useRef<HTMLDivElement>(null);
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

      /* 0.00 — Fabric image scales down gently */
      tl.fromTo(
        `.${styles.fabricImage}`,
        { scale: 1.12 },
        { scale: 1.0, duration: 0.95, ease: 'none' },
        0
      );

      /* 0.10 — Logo fades in */
      tl.fromTo(
        `.${styles.logo}`,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.1, ease: 'power2.out' },
        0.10
      );

      /* 0.20 — Amber label mask-up */
      tl.fromTo(
        `.${styles.label}`,
        { clipPath: 'inset(100% 0 0 0)' },
        { clipPath: 'inset(0% 0 0 0)', duration: 0.1, ease: 'power2.out' },
        0.20
      );

      /* 0.30 — "Plain 11092" headline clip from bottom */
      tl.fromTo(
        `.${styles.headline}`,
        { clipPath: 'inset(100% 0 0 0)' },
        { clipPath: 'inset(0% 0 0 0)', duration: 0.12, ease: 'power2.out' },
        0.30
      );

      /* 0.42 — Body copy fades */
      tl.fromTo(
        `.${styles.body}`,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.1, ease: 'power2.out' },
        0.42
      );

      /* 0.55 — Weave icon stroke draw */
      tl.fromTo(
        `.${styles.weaveIcon} line, .${styles.weaveIcon} path`,
        { strokeDashoffset: 300, strokeDasharray: 300 },
        { strokeDashoffset: 0, duration: 0.12, stagger: 0.015, ease: 'power1.inOut' },
        0.55
      );

      /* 0.65 — "PLAIN WEAVE" label */
      tl.fromTo(
        `.${styles.weaveTitle}`,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.07, ease: 'power2.out' },
        0.65
      );

      /* 0.68 — "1/1 WOVEN STRUCTURE" sublabel */
      tl.fromTo(
        `.${styles.weaveSubtitle}`,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.07, ease: 'power2.out' },
        0.68
      );

      /* 0.72–0.90 — Keywords stagger */
      tl.fromTo(
        `.${styles.keyword}`,
        { opacity: 0, x: -12 },
        { opacity: 1, x: 0, duration: 0.04, stagger: 0.045, ease: 'power2.out' },
        0.72
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="scene-01-hero"
      className={styles.section}
      aria-label="Hero — Plain 11092"
    >
      <div className={styles.inner}>
        {/* ── Left column: Text content ── */}
        <div className={styles.textCol}>
          {/* Logo */}
          <div className={styles.logo}>
            <Image
              src="/logo/elementa-med.svg"
              alt="ELEMENTA MED"
              width={200}
              height={40}
              priority
            />
          </div>

          {/* Label */}
          <p className={styles.label}>Hospital Textile Base Fabric</p>

          {/* Headline */}
          <h1 className={styles.headline}>{BRAND.product}</h1>

          {/* Body */}
          <p className={styles.body}>{BRAND.tagline}</p>

          {/* Plain Weave Module */}
          <div
            ref={weaveModuleRef}
            className={styles.weaveModule}
            onMouseEnter={() => setCursor('icon', 'WEAVE')}
            onMouseLeave={resetCursor}
          >
            <div className={styles.weaveIconWrap}>
              <PlainWeaveSVG className={styles.weaveIcon} />
            </div>
            <div className={styles.weaveText}>
              <span className={styles.weaveTitle}>Plain Weave</span>
              <span className={styles.weaveSubtitle}>1/1 Woven Structure</span>
            </div>
            <ul className={styles.keywordList}>
              {WEAVE_KEYWORDS.map((kw) => (
                <li key={kw} className={styles.keyword}>
                  <span className={styles.keywordDot} />
                  {kw}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ── Right column: Fabric Image ── */}
        <div
          ref={fabricRef}
          className={styles.imageCol}
          onMouseEnter={() => setCursor('magnifier')}
          onMouseLeave={resetCursor}
        >
          <div className={styles.fabricImageWrap}>
            <Image
              className={styles.fabricImage}
              src="/assets/fabric-macro-02.png"
              alt="Plain 11092 fabric texture close-up"
              fill
              sizes="(max-width: 768px) 100vw, 58vw"
              priority
              style={{ objectFit: 'cover' }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
