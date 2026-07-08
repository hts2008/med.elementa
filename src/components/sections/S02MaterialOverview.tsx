'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { gsap, ScrollTrigger } from '@/lib/gsap-config';
import { useCursorContext } from '@/lib/cursor-context';
import { BRAND, MATERIAL_SPECS } from '@/lib/constants';
import styles from './S02MaterialOverview.module.css';

/* ── Inline SVG icons for spec rows (20×20, stroke) ── */
function getSpecIcon(iconName: string) {
  const props = {
    width: 20,
    height: 20,
    viewBox: '0 0 20 20',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.5,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true as const,
    className: styles.specIcon,
  };

  switch (iconName) {
    case 'tag':
      return (
        <svg {...props}>
          <path d="M2 10.5V4a2 2 0 012-2h6.5L18 9.5 10.5 17 2 10.5z" />
          <circle cx="6.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'grid':
      return (
        <svg {...props}>
          <rect x="2" y="2" width="7" height="7" rx="1" />
          <rect x="11" y="2" width="7" height="7" rx="1" />
          <rect x="2" y="11" width="7" height="7" rx="1" />
          <rect x="11" y="11" width="7" height="7" rx="1" />
        </svg>
      );
    case 'hash':
      return (
        <svg {...props}>
          <line x1="5" y1="2" x2="4" y2="18" />
          <line x1="16" y1="2" x2="15" y2="18" />
          <line x1="2" y1="7" x2="18" y2="7" />
          <line x1="2" y1="13" x2="18" y2="13" />
        </svg>
      );
    case 'weave':
      return (
        <svg {...props}>
          <path d="M2 6 Q5 3, 10 6 Q15 9, 18 6" />
          <path d="M2 10 Q5 13, 10 10 Q15 7, 18 10" />
          <path d="M2 14 Q5 11, 10 14 Q15 17, 18 14" />
          <line x1="6" y1="2" x2="6" y2="18" />
          <line x1="14" y1="2" x2="14" y2="18" />
        </svg>
      );
    case 'ruler':
      return (
        <svg {...props}>
          <rect x="2" y="6" width="16" height="8" rx="1" />
          <line x1="5" y1="6" x2="5" y2="9" />
          <line x1="8" y1="6" x2="8" y2="10" />
          <line x1="11" y1="6" x2="11" y2="9" />
          <line x1="14" y1="6" x2="14" y2="10" />
        </svg>
      );
    case 'composition':
      return (
        <svg {...props}>
          <circle cx="10" cy="10" r="7" />
          <path d="M10 3 V10 L15.5 14" />
          <path d="M10 10 L4.5 14" />
        </svg>
      );
    case 'weight':
      return (
        <svg {...props}>
          <path d="M3 17h14l-2-8H5l-2 8z" />
          <path d="M8 9V6a2 2 0 014 0v3" />
          <circle cx="10" cy="4" r="1.5" />
        </svg>
      );
    default:
      return (
        <svg {...props}>
          <circle cx="10" cy="10" r="6" />
        </svg>
      );
  }
}

/* ── Weave Badge SVG (compact) ── */
function WeaveBadgeSVG({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M2 6 Q6 3, 12 6 Q18 9, 22 6" />
      <path d="M2 12 Q6 15, 12 12 Q18 9, 22 12" />
      <path d="M2 18 Q6 15, 12 18 Q18 21, 22 18" />
      <line x1="7" y1="2" x2="7" y2="22" />
      <line x1="17" y1="2" x2="17" y2="22" />
    </svg>
  );
}

const APPLICATIONS = [
  'Medical Uniforms',
  'Patient Apparel',
  'Hospital Bedding',
  'Operational Products',
] as const;

export default function S02MaterialOverview() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinnedRef = useRef<HTMLDivElement>(null);
  const { setCursor, resetCursor } = useCursorContext();

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          pin: pinnedRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1,
        },
      });

      /* ── 0.00–0.15: Decorative bg scales in ── */
      tl.fromTo(
        `.${styles.decorativeBg}`,
        { scale: 0.85, opacity: 0 },
        { scale: 1.0, opacity: 0.5, duration: 0.15, ease: 'none' },
        0
      );

      /* ── 0.15–0.25: Label + title + subtitle fade in ── */
      tl.fromTo(
        `.${styles.label}`,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.05, ease: 'power2.out' },
        0.15
      );
      tl.fromTo(
        `.${styles.headline}`,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.05, ease: 'power2.out' },
        0.18
      );
      tl.fromTo(
        `.${styles.subtitle}`,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.05, ease: 'power2.out' },
        0.22
      );

      /* ── 0.25–0.60: Spec rows stagger in (7 rows) ── */
      tl.fromTo(
        `.${styles.specRow}`,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.04, stagger: 0.05, ease: 'power2.out' },
        0.25
      );

      /* ── 0.60–0.75: Fabric detail card slides in ── */
      tl.fromTo(
        `.${styles.fabricCard}`,
        { opacity: 0, x: 50 },
        { opacity: 1, x: 0, duration: 0.15, ease: 'power2.out' },
        0.60
      );

      /* ── 0.75–0.85: Applications card slides in ── */
      tl.fromTo(
        `.${styles.appCard}`,
        { opacity: 0, x: 50 },
        { opacity: 1, x: 0, duration: 0.10, ease: 'power2.out' },
        0.75
      );

      /* ── 0.85–0.95: Weave badge appears ── */
      tl.fromTo(
        `.${styles.weaveBadge}`,
        { opacity: 0, scale: 0.8 },
        { opacity: 1, scale: 1, duration: 0.10, ease: 'back.out(1.7)' },
        0.85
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
      <div ref={pinnedRef} className={styles.inner}>
        {/* ── Decorative background fabric ── */}
        <div className={styles.decorativeBg}>
          <Image
            src="/assets/fabric-macro-02.png"
            alt=""
            fill
            sizes="65vw"
            style={{ objectFit: 'cover' }}
            aria-hidden="true"
          />
        </div>

        {/* ── Left column: Header + Spec table ── */}
        <div className={styles.leftCol}>
          <p className={styles.label}>Material Overview</p>
          <h2 className={styles.headline}>{BRAND.product}</h2>
          <p className={styles.subtitle}>{BRAND.tagline}</p>

          <div className={styles.specTable}>
            {MATERIAL_SPECS.map((spec) => (
              <div key={spec.label} className={styles.specRow}>
                {getSpecIcon(spec.icon)}
                <span className={styles.specLabel}>{spec.label}</span>
                <span className={styles.specValue}>{spec.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ── Right column: Cards ── */}
        <div className={styles.rightCol}>
          {/* Fabric Detail Card */}
          <div
            className={styles.fabricCard}
            onMouseEnter={() => setCursor('magnifier')}
            onMouseLeave={resetCursor}
          >
            <div className={styles.fabricImageWrap}>
              <Image
                src="/assets/fabric-macro-01.png"
                alt="Plain 11092 fabric structure close-up"
                fill
                sizes="(max-width: 768px) 100vw, 45vw"
                style={{ objectFit: 'cover' }}
              />
            </div>
            <div className={styles.fabricCaption}>
              <span className={styles.fabricTitle}>Fabric Structure</span>
              <span className={styles.fabricDesc}>
                1/1 balanced plain weave — consistent surface, clean drape,
                suitable for healthcare textile applications.
              </span>
            </div>
          </div>

          {/* Applications Card */}
          <div
            className={styles.appCard}
            onMouseEnter={() => setCursor('card')}
            onMouseLeave={resetCursor}
          >
            <span className={styles.cardLabel}>Applications</span>
            <ul className={styles.appList}>
              {APPLICATIONS.map((app) => (
                <li key={app} className={styles.appItem}>
                  <span className={styles.appDot} />
                  {app}
                </li>
              ))}
            </ul>
          </div>

          {/* Plain Weave Badge */}
          <div className={styles.weaveBadge}>
            <WeaveBadgeSVG className={styles.weaveBadgeIcon} />
            <span className={styles.weaveBadgeText}>1/1 Woven</span>
          </div>
        </div>
      </div>
    </section>
  );
}
