'use client';

import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap-config';
import styles from './S10FinalStatement.module.css';

/* ============================================
   TRUST BADGES
   ============================================ */

const TRUST_BADGES = [
  { key: 'trust', label: 'Trusted by Healthcare' },
  { key: 'sustain', label: 'Sustainable by Design' },
  { key: 'perf', label: 'Engineered for Performance' },
  { key: 'people', label: 'Focused on People' },
] as const;

/* ============================================
   INLINE ICONS
   ============================================ */

function ChatIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 3h14a1 1 0 011 1v9a1 1 0 01-1 1H7l-4 3V4a1 1 0 011-1z" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 10h10M11 6l4 4-4 4" />
    </svg>
  );
}

/* Trust badge icons */
function TrustIcon() {
  return (
    <svg viewBox="0 0 22 22" fill="none" className={styles.trustBadgeIcon}>
      <path d="M11 2l3 6h6l-5 4 2 6-6-4-6 4 2-6-5-4h6l3-6z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
    </svg>
  );
}

function SustainIcon() {
  return (
    <svg viewBox="0 0 22 22" fill="none" className={styles.trustBadgeIcon}>
      <circle cx="11" cy="11" r="9" stroke="currentColor" strokeWidth="1.3" />
      <path d="M7 11c0-3 2-5 4-5s4 2 4 5-2 5-4 5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

function PerfIcon() {
  return (
    <svg viewBox="0 0 22 22" fill="none" className={styles.trustBadgeIcon}>
      <circle cx="11" cy="11" r="9" stroke="currentColor" strokeWidth="1.3" />
      <polyline points="8,13 10,9 12,12 14,8" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PeopleIcon() {
  return (
    <svg viewBox="0 0 22 22" fill="none" className={styles.trustBadgeIcon}>
      <circle cx="11" cy="8" r="3" stroke="currentColor" strokeWidth="1.3" />
      <path d="M5 19v-2a4 4 0 018 0v2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      <circle cx="16" cy="9" r="2" stroke="currentColor" strokeWidth="1.3" />
      <path d="M17 19v-1a3 3 0 00-2-2.8" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

const TRUST_ICON_MAP: Record<string, React.FC> = {
  trust: TrustIcon,
  sustain: SustainIcon,
  perf: PerfIcon,
  people: PeopleIcon,
};

/* Molecular graphic (decorative) */
function MolecularGraphic() {
  return (
    <svg viewBox="0 0 120 120" fill="none" stroke="currentColor" strokeWidth="1">
      <circle cx="30" cy="30" r="6" />
      <circle cx="90" cy="30" r="6" />
      <circle cx="60" cy="80" r="6" />
      <circle cx="30" cy="100" r="4" />
      <circle cx="90" cy="100" r="4" />
      <line x1="36" y1="30" x2="84" y2="30" />
      <line x1="33" y1="35" x2="57" y2="75" />
      <line x1="87" y1="35" x2="63" y2="75" />
      <line x1="55" y1="84" x2="33" y2="97" />
      <line x1="65" y1="84" x2="87" y2="97" />
    </svg>
  );
}

/* ============================================
   COMPONENT
   ============================================ */

export default function S10FinalStatement() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      /* --- Amber card scales in --- */
      gsap.fromTo(
        `.${styles.amberCard}`,
        { opacity: 0, scale: 0.88, y: 40 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            end: 'top 30%',
            scrub: 1,
          },
        }
      );

      /* --- Text reveals --- */
      gsap.fromTo(
        `.${styles.cardTagline}`,
        { clipPath: 'inset(100% 0 0 0)', opacity: 0 },
        {
          clipPath: 'inset(0% 0 0 0)',
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 50%',
            end: 'top 25%',
            scrub: 1,
          },
        }
      );

      gsap.fromTo(
        `.${styles.cardSubtext}`,
        { opacity: 0, y: 15 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 45%',
            end: 'top 20%',
            scrub: 1,
          },
        }
      );

      /* --- CTA buttons appear --- */
      gsap.fromTo(
        `.${styles.ctaRow}`,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 35%',
            end: 'top 10%',
            scrub: 1,
          },
        }
      );

      /* --- Footer line + badges --- */
      gsap.fromTo(
        `.${styles.footer}`,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 25%',
            end: 'top 0%',
            scrub: 1,
          },
        }
      );

      /* --- Molecular graphic --- */
      gsap.fromTo(
        `.${styles.molecularGraphic}`,
        { opacity: 0, rotate: -15 },
        {
          opacity: 0.15,
          rotate: 0,
          duration: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 60%',
            end: 'top 20%',
            scrub: 1,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className={styles.section} id="scene-10-final">
      {/* Molecular Graphic */}
      <div className={styles.molecularGraphic}>
        <MolecularGraphic />
      </div>

      {/* Amber Card */}
      <div className={styles.amberCard}>
        <h2 className={styles.cardTagline}>
          Plain 11092. Built for care.<br />
          Backed by science. Partnered for impact.
        </h2>
        <p className={styles.cardSubtext}>
          Let&apos;s shape better healthcare experiences — together.
        </p>
        <div className={styles.ctaRow}>
          <button className={styles.ctaPrimary} type="button">
            <ChatIcon />
            Start a material discussion
            <ArrowIcon />
          </button>
          <button className={styles.ctaSecondary} type="button">
            Request material sample
          </button>
        </div>
      </div>

      {/* Footer */}
      <div className={styles.footer}>
        <div className={styles.trustBadges}>
          {TRUST_BADGES.map((badge) => {
            const IconComp = TRUST_ICON_MAP[badge.key];
            return (
              <div key={badge.key} className={styles.trustBadge}>
                <IconComp />
                <span>{badge.label}</span>
              </div>
            );
          })}
        </div>
        <div className={styles.projectLine}>
          Project ATLAS &nbsp;|&nbsp; Material Intelligence Series
        </div>
      </div>
    </section>
  );
}
