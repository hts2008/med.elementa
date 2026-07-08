'use client';

import { useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import { gsap, ScrollTrigger } from '@/lib/gsap-config';
import { useCursorContext } from '@/lib/cursor-context';
import styles from './S07OperationalSupport.module.css';

/* ============================================
   CONSTANTS
   ============================================ */

const OPERATIONAL_PRODUCTS = [
  { id: '01', name: 'Light Wipe Towel', image: '/assets/towel-light.png' },
  { id: '02', name: 'Cover Towel', image: '/assets/towel-cover.png' },
  { id: '03', name: 'Multi-purpose Towel', image: '/assets/towel-multipurpose.png' },
  { id: '04', name: 'Linen Bag', image: '/assets/linen-bag.png' },
  { id: '05', name: 'Laundry Bag', image: '/assets/laundry-bag.png' },
  { id: '06', name: 'Equipment Cover', image: '/assets/equipment-cover.png' },
  { id: '07', name: 'Trolley Cover', image: '/assets/trolley-cover.png' },
  { id: '08', name: 'Bedside Curtain', image: '/assets/bedside-curtain.png' },
] as const;

const QUALITY_STEPS = [
  {
    id: '01',
    title: 'Raw Material Selection',
    description: 'Sourcing and verifying fiber quality before production.',
  },
  {
    id: '02',
    title: 'Weave & Finish Control',
    description: 'Precision weaving and surface finishing for consistency.',
  },
  {
    id: '03',
    title: 'Performance Testing',
    description: 'Validating durability, absorbency, and dimensional stability.',
  },
  {
    id: '04',
    title: 'Consistency Assurance',
    description: 'Batch-to-batch monitoring to ensure uniform output.',
  },
  {
    id: '05',
    title: 'Reliable Delivery',
    description: 'Packaging and logistics tailored for healthcare supply chains.',
  },
] as const;

const PARTNERSHIP_STEPS = [
  {
    id: '01',
    title: 'Understand Your Needs',
    description: 'Define product groups, usage context, and operational requirements.',
  },
  {
    id: '02',
    title: 'Recommend Solutions',
    description: 'Select fabric variant and propose product specifications.',
  },
  {
    id: '03',
    title: 'Sample & Validate',
    description: 'Develop samples, review fit, color, and functional details.',
  },
  {
    id: '04',
    title: 'Deliver & Support',
    description: 'Produce controlled batches, collect feedback, refine standards.',
  },
  {
    id: '05',
    title: 'Grow Together',
    description: 'Scale supply, optimize reorder, and evolve specifications.',
  },
] as const;

/* ============================================
   QUALITY ICONS (inline SVG)
   ============================================ */

function RawMaterialIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2L2 7l10 5 10-5-10-5z" />
      <path d="M2 17l10 5 10-5" />
      <path d="M2 12l10 5 10-5" />
    </svg>
  );
}

function WeaveIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7" />
      <rect x="14" y="3" width="7" height="7" />
      <rect x="14" y="14" width="7" height="7" />
      <rect x="3" y="14" width="7" height="7" />
    </svg>
  );
}

function TestingIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 3h6v6l4 8H5l4-8V3z" />
      <line x1="9" y1="3" x2="15" y2="3" />
    </svg>
  );
}

function ConsistencyIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <polyline points="8,12 11,15 16,9" />
    </svg>
  );
}

function DeliveryIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="1" y="6" width="15" height="12" rx="1" />
      <path d="M16 10h4l3 3v5h-7V10z" />
      <circle cx="5.5" cy="19.5" r="1.5" />
      <circle cx="18.5" cy="19.5" r="1.5" />
    </svg>
  );
}

const QUALITY_ICONS: React.FC[] = [
  RawMaterialIcon,
  WeaveIcon,
  TestingIcon,
  ConsistencyIcon,
  DeliveryIcon,
];

/* ============================================
   PARTNERSHIP ICONS
   ============================================ */

function NeedsIcon() {
  return (
    <svg viewBox="0 0 22 22" fill="none" className={styles.stepIcon}>
      <circle cx="11" cy="11" r="9" stroke="currentColor" strokeWidth="1.3" />
      <path d="M11 7v4l3 2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function SolutionIcon() {
  return (
    <svg viewBox="0 0 22 22" fill="none" className={styles.stepIcon}>
      <path d="M11 2a7 7 0 014 12.7V17a1 1 0 01-1 1H8a1 1 0 01-1-1v-2.3A7 7 0 0111 2z" stroke="currentColor" strokeWidth="1.3" />
      <line x1="8" y1="20" x2="14" y2="20" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

function SampleIcon() {
  return (
    <svg viewBox="0 0 22 22" fill="none" className={styles.stepIcon}>
      <rect x="3" y="3" width="16" height="16" rx="2" stroke="currentColor" strokeWidth="1.3" />
      <line x1="3" y1="9" x2="19" y2="9" stroke="currentColor" strokeWidth="1.3" />
      <line x1="9" y1="3" x2="9" y2="19" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

function DeliverIcon() {
  return (
    <svg viewBox="0 0 22 22" fill="none" className={styles.stepIcon}>
      <path d="M3 11h16M14 6l5 5-5 5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function GrowIcon() {
  return (
    <svg viewBox="0 0 22 22" fill="none" className={styles.stepIcon}>
      <path d="M11 18V8" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M11 8c0-3 3-5 6-5-1 3-3 5-6 5z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M11 12c0-3-3-5-6-5 1 3 3 5 6 5z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
    </svg>
  );
}

const PARTNERSHIP_ICONS: React.FC[] = [
  NeedsIcon,
  SolutionIcon,
  SampleIcon,
  DeliverIcon,
  GrowIcon,
];

/* ============================================
   CARD POSITION MAP
   ============================================ */

const CARD_POSITIONS = [
  styles.card01, styles.card02, styles.card03, styles.card04,
  styles.card05, styles.card06, styles.card07, styles.card08,
] as const;

/* ============================================
   COMPONENT
   ============================================ */

export default function S07OperationalSupport() {
  const sectionRef = useRef<HTMLElement>(null);
  const { setCursor, resetCursor } = useCursorContext();

  const handleCardEnter = useCallback(() => {
    setCursor('card');
  }, [setCursor]);

  const handleCardLeave = useCallback(() => {
    resetCursor();
  }, [resetCursor]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          pin: true,
          scrub: 1,
        },
      });

      /* --- 0.00–0.12: Fabric image appears --- */
      tl.fromTo(
        `.${styles.fabricWrap}`,
        { opacity: 0, scale: 0.85, rotate: -5 },
        { opacity: 1, scale: 1, rotate: 0, duration: 0.12, ease: 'power2.out' },
        0
      );

      /* --- 0.12–0.22: Title + headline --- */
      tl.fromTo(
        `.${styles.label}`,
        { clipPath: 'inset(100% 0 0 0)', opacity: 0 },
        { clipPath: 'inset(0% 0 0 0)', opacity: 1, duration: 0.04 },
        0.12
      );

      tl.fromTo(
        `.${styles.headline}`,
        { clipPath: 'inset(100% 0 0 0)', opacity: 0 },
        { clipPath: 'inset(0% 0 0 0)', opacity: 1, duration: 0.05 },
        0.14
      );

      tl.fromTo(
        `.${styles.bodyText}`,
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.04 },
        0.17
      );

      tl.fromTo(
        `.${styles.badges}`,
        { opacity: 0, x: 20 },
        { opacity: 1, x: 0, duration: 0.05 },
        0.16
      );

      /* --- 0.22–0.50: Product cards stagger in waves --- */
      const productCards = section.querySelectorAll(`.${styles.productCard}`);
      tl.fromTo(
        productCards,
        { opacity: 0, y: 40, scale: 0.9 },
        { opacity: 1, y: 0, scale: 1, duration: 0.04, stagger: 0.035, ease: 'power2.out' },
        0.22
      );

      /* --- 0.50–0.60: Fade out products + fabric, reveal Quality --- */
      tl.to(
        `.${styles.productsLayer}`,
        { opacity: 0, duration: 0.06 },
        0.50
      );

      tl.to(
        `.${styles.fabricWrap}`,
        { opacity: 0, scale: 0.9, duration: 0.06 },
        0.50
      );

      tl.to(
        `.${styles.header}`,
        { opacity: 0, y: -20, duration: 0.04 },
        0.50
      );

      tl.to(
        `.${styles.badges}`,
        { opacity: 0, duration: 0.04 },
        0.50
      );

      /* Show subsections layer */
      tl.to(
        `.${styles.subsectionsLayer}`,
        { opacity: 1, duration: 0.06 },
        0.52
      );

      /* --- 0.56–0.60: Quality section label + title --- */
      tl.fromTo(
        `.${styles.qualitySectionLabel}`,
        { clipPath: 'inset(100% 0 0 0)', opacity: 0 },
        { clipPath: 'inset(0% 0 0 0)', opacity: 1, duration: 0.04 },
        0.56
      );

      tl.fromTo(
        `.${styles.qualitySectionTitle}`,
        { clipPath: 'inset(100% 0 0 0)', opacity: 0 },
        { clipPath: 'inset(0% 0 0 0)', opacity: 1, duration: 0.05 },
        0.58
      );

      /* --- 0.60–0.70: Quality timeline nodes light up --- */
      const qualityNodes = section.querySelectorAll(`.${styles.qualityNode}`);
      tl.fromTo(
        qualityNodes,
        { opacity: 0, y: 25, scale: 0.92 },
        { opacity: 1, y: 0, scale: 1, duration: 0.03, stagger: 0.02 },
        0.60
      );

      /* --- 0.70–0.80: Partnership Model appears --- */
      tl.fromTo(
        `.${styles.qualitySection}`,
        { y: 0 },
        { y: -40, duration: 0.06 },
        0.70
      );

      tl.fromTo(
        `.${styles.partnershipSectionLabel}`,
        { clipPath: 'inset(100% 0 0 0)', opacity: 0 },
        { clipPath: 'inset(0% 0 0 0)', opacity: 1, duration: 0.04 },
        0.72
      );

      tl.fromTo(
        `.${styles.partnershipSectionTitle}`,
        { clipPath: 'inset(100% 0 0 0)', opacity: 0 },
        { clipPath: 'inset(0% 0 0 0)', opacity: 1, duration: 0.05 },
        0.74
      );

      /* --- 0.80–0.90: Partnership steps stagger --- */
      const partnershipSteps = section.querySelectorAll(`.${styles.partnershipStep}`);
      tl.fromTo(
        partnershipSteps,
        { opacity: 0, y: 25, scale: 0.92 },
        { opacity: 1, y: 0, scale: 1, duration: 0.03, stagger: 0.02 },
        0.80
      );

      /* --- 0.90–1.0: Hold / settle --- */
      tl.to({}, { duration: 0.1 }, 0.90);
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className={styles.section} id="scene-07-operations">
      <div className={styles.viewport}>
        {/* Header */}
        <div className={styles.header}>
          <span className={styles.label}>APPLICATION 06</span>
          <h2 className={styles.headline}>
            Operational Support<br />with Confidence
          </h2>
          <p className={styles.bodyText}>
            From daily wipe towels to equipment covers and bedside curtains — Plain 11092 supports the full operational textile ecosystem of modern hospitals.
          </p>
        </div>

        {/* Badges */}
        <div className={styles.badges}>
          <span className={styles.badge}>Material Science</span>
          <span className={styles.badge}>For Sustainable Health</span>
        </div>

        {/* Central Fabric Image */}
        <div className={styles.fabricWrap}>
          <Image
            src="/assets/fabric-drape-flowing.png"
            alt="Flowing fabric drape"
            width={600}
            height={750}
            quality={90}
            priority
            className={styles.fabricImage}
          />
        </div>

        {/* 8 Floating Product Cards */}
        <div className={styles.productsLayer}>
          {OPERATIONAL_PRODUCTS.map((product, i) => (
            <div
              key={product.id}
              className={`${styles.productCard} ${CARD_POSITIONS[i]}`}
              onMouseEnter={handleCardEnter}
              onMouseLeave={handleCardLeave}
            >
              <span className={styles.cardNumber}>{product.id}</span>
              <div className={styles.productImageWrap}>
                <Image
                  src={product.image}
                  alt={product.name}
                  width={120}
                  height={140}
                  quality={85}
                  className={styles.productImage}
                />
              </div>
              <span className={styles.productName}>{product.name}</span>
            </div>
          ))}
        </div>

        {/* Quality Framework + Partnership Model (hidden initially) */}
        <div className={styles.subsectionsLayer}>
          {/* Quality Framework */}
          <div className={styles.qualitySection}>
            <span className={styles.qualitySectionLabel}>Quality Framework</span>
            <h3 className={styles.qualitySectionTitle}>
              Built on Verified Standards
            </h3>
            <div className={styles.qualityTimeline}>
              {QUALITY_STEPS.map((step, i) => {
                const IconComp = QUALITY_ICONS[i];
                return (
                  <div key={step.id} className={styles.qualityNode}>
                    <div className={styles.qualityNodeIcon}>
                      <IconComp />
                    </div>
                    <span className={styles.qualityNodeTitle}>{step.title}</span>
                    <span className={styles.qualityNodeDesc}>{step.description}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Partnership Model */}
          <div className={styles.partnershipSection}>
            <span className={styles.partnershipSectionLabel}>Partnership Model</span>
            <h3 className={styles.partnershipSectionTitle}>
              Working Together, Step by Step
            </h3>
            <div className={styles.partnershipTimeline}>
              {PARTNERSHIP_STEPS.map((step, i) => {
                const IconComp = PARTNERSHIP_ICONS[i];
                return (
                  <div key={step.id} className={styles.partnershipStep}>
                    <div className={styles.stepNumber}>
                      <IconComp />
                    </div>
                    <span className={styles.stepTitle}>{step.title}</span>
                    <span className={styles.stepDesc}>{step.description}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
