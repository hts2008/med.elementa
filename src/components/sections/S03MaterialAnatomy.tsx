'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { gsap, ScrollTrigger } from '@/lib/gsap-config';
import { useCursorContext } from '@/lib/cursor-context';
import { BRAND, FEATURES } from '@/lib/constants';
import styles from './S03MaterialAnatomy.module.css';

/* ═════════════════════════════════════════════
   Feature Icon SVGs (24×24, stroke-based)
   ═════════════════════════════════════════════ */

function getFeatureIcon(iconName: string) {
  const props = {
    width: 24,
    height: 24,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'var(--color-amber)',
    strokeWidth: 1.5,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true as const,
    className: styles.featureIcon,
  };

  switch (iconName) {
    case 'soft':
      // Feather
      return (
        <svg {...props}>
          <path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z" />
          <line x1="16" y1="8" x2="2" y2="22" />
          <line x1="17.5" y1="15" x2="9" y2="15" />
        </svg>
      );
    case 'smooth':
      // Wavy horizontal line
      return (
        <svg {...props}>
          <path d="M2 12c2-3 4-3 6 0s4 3 6 0 4-3 6 0" />
          <path d="M2 17c2-3 4-3 6 0s4 3 6 0 4-3 6 0" opacity={0.4} />
        </svg>
      );
    case 'breathable':
      // 3 wind lines
      return (
        <svg {...props}>
          <path d="M9.59 4.59A2 2 0 1 1 11 8H2" />
          <path d="M12.59 19.41A2 2 0 1 0 14 16H2" />
          <path d="M17.73 7.73A2.5 2.5 0 1 1 19.5 12H2" />
        </svg>
      );
    case 'absorbency':
      // Water droplet
      return (
        <svg {...props}>
          <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
        </svg>
      );
    default:
      return null;
  }
}

/* ═════════════════════════════════════════════
   Stage data for Fiber → Yarn → Weave flow
   ═════════════════════════════════════════════ */

const STAGES = [
  {
    label: 'FIBER',
    description: 'Raw material strand',
    image: '/assets/raw-fiber.png',
    alt: 'Raw polyester-viscose fiber strand',
  },
  {
    label: 'YARN',
    description: 'Spun into thread',
    image: '/assets/yarn-bundle.png',
    alt: 'Spun yarn bundle',
  },
  {
    label: 'WEAVE',
    description: 'Interlocked structure',
    image: '/assets/weave-pattern-3d.png',
    alt: '3D weave pattern structure',
  },
] as const;

/* ═════════════════════════════════════════════
   Main Component
   ═════════════════════════════════════════════ */

export default function S03MaterialAnatomy() {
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

      /* ── 0.00–0.15: Rolled bolt image scales in ── */
      tl.fromTo(
        `.${styles.boltWrap}`,
        { scale: 0.8, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.15, ease: 'power2.out' },
        0
      );

      /* ── 0.15–0.25: Title area fades in ── */
      tl.fromTo(
        `.${styles.titleArea}`,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.10, ease: 'power2.out' },
        0.15
      );

      /* ── 0.25–0.35: Composition card slides from left ── */
      tl.fromTo(
        `.${styles.compositionCard}`,
        { x: -50, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.10, ease: 'power2.out' },
        0.25
      );

      /* ── 0.33–0.38: "FROM FIBER TO FABRIC" label ── */
      tl.fromTo(
        `.${styles.stageContainerLabel}`,
        { y: 10, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.05, ease: 'power2.out' },
        0.33
      );

      /* ── 0.35–0.45: FIBER stage card ── */
      tl.fromTo(
        `.${styles.stageCard}:nth-child(1)`,
        { x: -40, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.10, ease: 'power2.out' },
        0.35
      );

      /* ── 0.45–0.55: YARN stage card ── */
      tl.fromTo(
        `.${styles.stageCard}:nth-child(2)`,
        { x: -40, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.10, ease: 'power2.out' },
        0.45
      );

      /* ── 0.55–0.65: WEAVE stage card ── */
      tl.fromTo(
        `.${styles.stageCard}:nth-child(3)`,
        { x: -40, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.10, ease: 'power2.out' },
        0.55
      );

      /* ── 0.65–0.75: Plain Weave card from right ── */
      tl.fromTo(
        `.${styles.weaveCard}`,
        { x: 50, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.10, ease: 'power2.out' },
        0.65
      );

      /* ── 0.75–0.85: Features card from right ── */
      tl.fromTo(
        `.${styles.featuresCard}`,
        { x: 50, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.10, ease: 'power2.out' },
        0.75
      );

      /* ── 0.85–0.95: Bottom tagline appears ── */
      tl.fromTo(
        `.${styles.tagline}`,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.10, ease: 'power2.out' },
        0.85
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="scene-03-anatomy"
      className={styles.section}
      aria-label="Material Anatomy — Plain 11092 structural composition"
    >
      <div ref={pinnedRef} className={styles.pinned}>

        {/* ═══ CENTER: Fabric Rolled Bolt ═══ */}
        <div
          className={styles.boltWrap}
          onMouseEnter={() => setCursor('magnifier')}
          onMouseLeave={resetCursor}
        >
          <Image
            src="/assets/fabric-rolled-bolt.png"
            alt="Plain 11092 fabric rolled bolt — dominant vertical centerpiece"
            width={400}
            height={900}
            className={styles.boltImage}
            sizes="(max-width: 768px) 60vw, 30vw"
            priority
          />
        </div>

        {/* ═══ TOP-LEFT: Title Area ═══ */}
        <div className={styles.titleArea}>
          <p className={styles.label}>Material Anatomy</p>
          <h2 className={styles.headline}>{BRAND.product}</h2>
          <p className={styles.bodyCopy}>
            The structural composition of {BRAND.product} — from raw fiber to finished fabric.
          </p>
        </div>

        {/* ═══ LEFT SIDE: Composition + Stage Cards ═══ */}
        <div className={styles.leftColumn}>

          {/* Composition Card */}
          <div
            className={styles.compositionCard}
            onMouseEnter={() => setCursor('card')}
            onMouseLeave={resetCursor}
          >
            <p className={styles.compositionTitle}>Composition</p>
            <div className={styles.compBar}>
              <div className={`${styles.compBarFill} ${styles.compBarFillPoly}`} />
              <span className={styles.compBarLabel}>80% Polyester</span>
            </div>
            <div className={styles.compBar}>
              <div className={`${styles.compBarFill} ${styles.compBarFillVisc}`} />
              <span className={styles.compBarLabel}>20% Viscose</span>
            </div>
            {/* Connecting line toward center bolt */}
            <div className={styles.connectLine} />
          </div>

          {/* From Fiber to Fabric */}
          <p className={styles.stageContainerLabel}>From Fiber to Fabric</p>
          <div className={styles.stageContainer}>
            {STAGES.map((stage) => (
              <div
                key={stage.label}
                className={styles.stageCard}
                onMouseEnter={() => setCursor('card')}
                onMouseLeave={resetCursor}
              >
                <div className={styles.stageImageWrap}>
                  <Image
                    src={stage.image}
                    alt={stage.alt}
                    fill
                    sizes="64px"
                    style={{ objectFit: 'cover' }}
                  />
                </div>
                <div className={styles.stageInfo}>
                  <span className={styles.stageLabel}>{stage.label}</span>
                  <span className={styles.stageDesc}>{stage.description}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ═══ RIGHT SIDE: Plain Weave + Features ═══ */}
        <div className={styles.rightColumn}>

          {/* Plain Weave Card */}
          <div
            className={styles.weaveCard}
            onMouseEnter={() => setCursor('card')}
            onMouseLeave={resetCursor}
          >
            <div className={styles.weaveImageRow}>
              <div className={styles.weaveCircle}>
                <Image
                  src="/assets/weave-closeup.png"
                  alt="Plain weave 1/1 closeup — interlocked warp and weft"
                  fill
                  sizes="72px"
                  style={{ objectFit: 'cover' }}
                />
              </div>
              <div className={styles.weaveTextBlock}>
                <span className={styles.weaveTitle}>Plain Weave</span>
                <span className={styles.weaveSubtitle}>1/1 Woven</span>
              </div>
            </div>
            <p className={styles.weaveDesc}>
              Each warp and weft thread interlocks alternately.
            </p>
          </div>

          {/* Features Card */}
          <div
            className={styles.featuresCard}
            onMouseEnter={() => setCursor('card')}
            onMouseLeave={resetCursor}
          >
            <p className={styles.featuresTitle}>Features</p>
            <div className={styles.featuresList}>
              {FEATURES.map((feature) => (
                <div key={feature.title} className={styles.featureItem}>
                  {getFeatureIcon(feature.icon)}
                  <span className={styles.featureText}>{feature.title}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ═══ BOTTOM-LEFT: Tagline ═══ */}
        <p className={styles.tagline}>
          Advanced Material. Better Care. Built for Healthcare.
        </p>

      </div>
    </section>
  );
}
