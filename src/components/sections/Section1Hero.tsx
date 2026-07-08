'use client';

import React, { useRef, useLayoutEffect } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap-config';
import styles from './Section1Hero.module.css';

export default function Section1Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(min-width: 1025px)', () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top top',
            end: '+=100%',
            pin: true,
            scrub: 1,
          },
        });

        // 0.0-0.2: Fabric twisted column scales from 0.8 to 1.0 and fades in.
        tl.fromTo(
          '.center-image-anim',
          { scale: 0.8, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.2, ease: 'power2.out' }
        );

        // 0.2-0.3: Logo + Label + Headline reveal.
        tl.fromTo(
          '.left-reveal-1',
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.1, stagger: 0.05, ease: 'power2.out' },
          0.2
        );

        // 0.3-0.4: Body text + Weave module reveal.
        tl.fromTo(
          '.left-reveal-2',
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.1, stagger: 0.05, ease: 'power2.out' },
          0.3
        );

        // 0.4-0.8: The 4 glass cards slide in from the right/bottom, staggered.
        tl.fromTo(
          '.glass-card',
          { y: 50, x: 20, opacity: 0 },
          { y: 0, x: 0, opacity: 1, duration: 0.4, stagger: 0.1, ease: 'power2.out' },
          0.4
        );

        // 0.8-1.0: Gentle floating/parallax effect on the cards as user scrubs.
        tl.to(
          '.glass-card',
          { y: -20, duration: 0.2, ease: 'none', stagger: 0.05 },
          0.8
        );
      });

      mm.add('(max-width: 1024px)', () => {
        gsap.to('.center-image-anim, .left-reveal-1, .left-reveal-2, .glass-card', {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          stagger: 0.1,
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 80%',
          }
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="section-1-hero" className={styles.section} ref={containerRef}>
      <div className={styles.pinContainer}>
        {/* Center Fabric */}
        <div className={styles.centerPiece}>
          <img 
            src="/assets/fabric-twisted-column.png" 
            alt="Fabric Twisted Column" 
            className={`${styles.centerImage} center-image-anim`} 
          />
        </div>

        <div className={styles.contentOverlay}>
          {/* Left Content */}
          <div className={styles.leftColumn}>
            <div className={`${styles.logo} left-reveal-1`}>
               <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect width="32" height="32" rx="4" fill="var(--color-amber)"/>
                  <path d="M10 16L16 10L22 16L16 22L10 16Z" fill="white"/>
               </svg>
            </div>
            <div className={`${styles.label} left-reveal-1`}>Material Overview</div>
            <h1 className={`${styles.headline} left-reveal-1`}>Plain 11092</h1>
            <p className={`${styles.bodyCopy} left-reveal-2`}>
              A core healthcare textile engineered for durability, comfort, and operational efficiency. Developed by ELEMENTA MED.
            </p>
            <div className={`${styles.weaveModule} left-reveal-2`}>
              <svg className={styles.weaveIcon} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="0.5" y="0.5" width="39" height="39" rx="7.5" stroke="var(--color-amber)" strokeWidth="1"/>
                <path d="M12 20H28M20 12V28" stroke="var(--color-amber)" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              <span className={styles.weaveText}>1/1 Woven Structure</span>
            </div>
          </div>

          {/* Right Content - Cards */}
          <div className={styles.rightColumn}>
            <div className={`${styles.glassCard} ${styles.cardTop} glass-card`}>
              <h3 className={styles.cardTitle}>Material Science</h3>
              <p className={styles.cardDesc}>Advanced fiber blends designed specifically for demanding healthcare environments.</p>
            </div>
            <div className={`${styles.glassCard} ${styles.cardMid} glass-card`}>
              <h3 className={styles.cardTitle}>Sustainable Health</h3>
              <p className={styles.cardDesc}>Long-lasting durability reduces waste while maintaining clinical standards.</p>
            </div>
            <div className={`${styles.glassCard} ${styles.cardBottom} glass-card`}>
              <h3 className={styles.cardTitle}>Hospital Textiles</h3>
              <p className={styles.cardDesc}>Compatible with industrial laundry and high-temperature sterilization.</p>
            </div>
            <div className={`${styles.glassCard} ${styles.cardLeftNearCenter} glass-card`}>
              <h3 className={styles.cardTitle}>Plain Weave Structure</h3>
              <p className={styles.cardDesc}>Provides a smooth, stable surface that resists pilling and wear.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
