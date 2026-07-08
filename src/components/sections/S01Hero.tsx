'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { gsap, ScrollTrigger } from '@/lib/gsap-config';
import { useCursorContext } from '@/lib/cursor-context';
import { BRAND } from '@/lib/constants';
import styles from './S01Hero.module.css';

/* ── Inline SVG Icons ── */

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

function MedicalCrossIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="7" x2="12" y2="17" />
      <line x1="7" y1="12" x2="17" y2="12" />
    </svg>
  );
}

function LeafIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 22C12 22 4 16 4 10C4 6 7 3 12 2C17 3 20 6 20 10C20 16 12 22 12 22Z" />
      <path d="M12 22V10" />
      <path d="M8 14C9.5 12.5 10.5 11.5 12 10" />
    </svg>
  );
}

function FabricStackIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="14" width="18" height="4" rx="1" />
      <rect x="5" y="9" width="14" height="4" rx="1" />
      <rect x="7" y="4" width="10" height="4" rx="1" />
    </svg>
  );
}

function WeaveGridIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {/* Vertical lines */}
      <line x1="6" y1="3" x2="6" y2="21" />
      <line x1="12" y1="3" x2="12" y2="21" />
      <line x1="18" y1="3" x2="18" y2="21" />
      {/* Horizontal lines */}
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  );
}

/* ── Glass card data ── */
const GLASS_CARDS = [
  {
    id: 'material-science',
    title: 'Material Science',
    subtitle: 'Engineered fiber blend',
    Icon: MedicalCrossIcon,
    posClass: 'cardMaterialScience',
  },
  {
    id: 'sustainable',
    title: 'Sustainable Health',
    subtitle: 'Responsible textile production',
    Icon: LeafIcon,
    posClass: 'cardSustainable',
  },
  {
    id: 'hospital',
    title: 'Hospital Textiles',
    subtitle: 'Multi-product platform',
    Icon: FabricStackIcon,
    posClass: 'cardHospital',
  },
  {
    id: 'weave-structure',
    title: 'Plain Weave Structure',
    subtitle: '1/1 balanced interlace',
    Icon: WeaveGridIcon,
    posClass: 'cardWeaveStructure',
  },
] as const;

const WEAVE_KEYWORDS = ['1/1 Woven', '110×92', '150cm'] as const;

/* ============================================
   S01Hero Component
   ============================================ */
export default function S01Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinnedRef = useRef<HTMLDivElement>(null);
  const fabricWrapRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLParagraphElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const weaveModuleRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const { setCursor, resetCursor } = useCursorContext();

  useEffect(() => {
    const section = sectionRef.current;
    const pinned = pinnedRef.current;
    if (!section || !pinned) return;

    // Skip GSAP animations on mobile
    const mm = gsap.matchMedia();

    mm.add('(min-width: 769px)', () => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom bottom',
            pin: pinned,
            scrub: 1,
          },
        });

        /* 0.00–0.15: Fabric image scales in */
        tl.fromTo(
          fabricWrapRef.current,
          { scale: 0.8, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.15, ease: 'power2.out' },
          0
        );

        /* 0.15–0.25: Logo fades in */
        tl.fromTo(
          logoRef.current,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.1, ease: 'power2.out' },
          0.15
        );

        /* 0.25–0.35: Label + headline reveal */
        tl.fromTo(
          labelRef.current,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.1, ease: 'power2.out' },
          0.25
        );
        tl.fromTo(
          headlineRef.current,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.1, ease: 'power2.out' },
          0.28
        );

        /* 0.35–0.45: Body copy fades in */
        tl.fromTo(
          bodyRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.1, ease: 'power2.out' },
          0.35
        );

        /* 0.45–0.55: Weave module + keywords */
        tl.fromTo(
          weaveModuleRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.1, ease: 'power2.out' },
          0.45
        );

        /* Weave icon stroke draw */
        tl.fromTo(
          `.${styles.weaveIcon} line, .${styles.weaveIcon} path`,
          { strokeDashoffset: 300, strokeDasharray: 300 },
          { strokeDashoffset: 0, duration: 0.1, stagger: 0.01, ease: 'power1.inOut' },
          0.45
        );

        /* 0.55–0.65: Glass card 1 — Material Science */
        if (cardRefs.current[0]) {
          tl.fromTo(
            cardRefs.current[0],
            { opacity: 0, x: 60 },
            { opacity: 1, x: 0, duration: 0.1, ease: 'power2.out' },
            0.55
          );
        }

        /* 0.65–0.75: Glass card 2 — Sustainable Health */
        if (cardRefs.current[1]) {
          tl.fromTo(
            cardRefs.current[1],
            { opacity: 0, x: 60 },
            { opacity: 1, x: 0, duration: 0.1, ease: 'power2.out' },
            0.65
          );
        }

        /* 0.75–0.85: Glass card 3 — Hospital Textiles */
        if (cardRefs.current[2]) {
          tl.fromTo(
            cardRefs.current[2],
            { opacity: 0, x: 60 },
            { opacity: 1, x: 0, duration: 0.1, ease: 'power2.out' },
            0.75
          );
        }

        /* 0.85–0.95: Glass card 4 — Plain Weave Structure (from bottom) */
        if (cardRefs.current[3]) {
          tl.fromTo(
            cardRefs.current[3],
            { opacity: 0, y: 40 },
            { opacity: 1, y: 0, duration: 0.1, ease: 'power2.out' },
            0.85
          );
        }

        /* 0.95–1.0: Subtle fabric parallax */
        tl.to(
          fabricWrapRef.current,
          { y: -20, duration: 0.05, ease: 'none' },
          0.95
        );
      }, section);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="scene-01-hero"
      className={styles.section}
      aria-label="Hero — Plain 11092"
    >
      <div ref={pinnedRef} className={styles.pinned}>
        {/* ── Left column: Text content ── */}
        <div className={styles.textCol}>
          {/* Logo */}
          <div ref={logoRef} className={styles.logo}>
            <Image
              src="/logo/elementa-med.svg"
              alt="ELEMENTA MED"
              width={200}
              height={40}
              priority
            />
          </div>

          {/* Label */}
          <p ref={labelRef} className={styles.label}>Material Overview</p>

          {/* Headline */}
          <h1 ref={headlineRef} className={styles.headline}>{BRAND.product}</h1>

          {/* Body */}
          <p ref={bodyRef} className={styles.body}>{BRAND.tagline}</p>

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
            <div className={styles.weaveTextGroup}>
              <span className={styles.weaveTitle}>Plain Weave</span>
              <span className={styles.weaveSubtitle}>1/1 Woven Structure</span>
              <div className={styles.keywordRow}>
                {WEAVE_KEYWORDS.map((kw) => (
                  <span key={kw} className={styles.keywordTag}>{kw}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ── Center-right: Fabric Image ── */}
        <div
          className={styles.imageCol}
          onMouseEnter={() => setCursor('magnifier')}
          onMouseLeave={resetCursor}
        >
          <div ref={fabricWrapRef} className={styles.fabricImageWrap}>
            <Image
              className={styles.fabricImage}
              src="/assets/hero-twisted-fabric.png"
              alt="Plain 11092 twisted fabric — dominant hero visual"
              width={600}
              height={900}
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
              style={{ objectFit: 'contain', height: '100%', width: 'auto' }}
            />
          </div>
        </div>

        {/* ── Glass cards layer ── */}
        <div className={styles.cardsLayer}>
          {GLASS_CARDS.map((card, i) => (
            <div
              key={card.id}
              ref={(el) => { cardRefs.current[i] = el; }}
              className={`${styles.glassCard} ${styles[card.posClass]}`}
              onMouseEnter={() => setCursor('card')}
              onMouseLeave={resetCursor}
            >
              <div className={styles.cardIconWrap}>
                <card.Icon />
              </div>
              <div className={styles.cardTextGroup}>
                <span className={styles.cardTitle}>{card.title}</span>
                <span className={styles.cardSub}>{card.subtitle}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
