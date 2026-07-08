'use client';

import React, { useRef, useLayoutEffect } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap-config';
import styles from './Section2Anatomy.module.css';
import { FEATURES } from '@/lib/constants';

export default function Section2Anatomy() {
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

        // 0.0-0.2: Rolled bolt image rises from bottom center
        tl.fromTo(
          '.center-piece',
          { y: '30vh', x: '-50%', opacity: 0 },
          { y: '0', x: '-50%', opacity: 1, duration: 0.2, ease: 'power2.out' }
        );

        // 0.2-0.3: Headline + Label reveals.
        tl.fromTo(
          '.header-reveal',
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.1, stagger: 0.05, ease: 'power2.out' },
          0.2
        );

        // 0.3-0.5: Composition card slides in from left.
        tl.fromTo(
          '.comp-card',
          { x: -50, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.2, ease: 'power2.out' },
          0.3
        );

        // 0.5-0.7: Fiber to Fabric flow draws down.
        tl.fromTo(
          '.flow-item',
          { y: -20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.2, stagger: 0.05, ease: 'power2.out' },
          0.5
        );

        // 0.7-0.9: Plain weave + Features cards slide in from right.
        tl.fromTo(
          '.right-card',
          { x: 50, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.2, stagger: 0.1, ease: 'power2.out' },
          0.7
        );

        // 0.9-1.0: Bottom tagline fades in.
        tl.fromTo(
          '.bottom-tagline',
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.1, ease: 'power2.out' },
          0.9
        );
      });

      mm.add('(max-width: 1024px)', () => {
        gsap.to('.center-piece', {
          opacity: 1, y: 0, x: 0, duration: 0.8,
          scrollTrigger: { trigger: containerRef.current, start: 'top 80%' }
        });
        
        gsap.to('.header-reveal, .comp-card, .flow-item, .right-card, .bottom-tagline', {
          opacity: 1,
          y: 0,
          x: 0,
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
    <section id="section-2-anatomy" className={styles.section} ref={containerRef}>
      <div className={styles.pinContainer}>
        {/* Center Fabric */}
        <div className={`${styles.centerPiece} center-piece`}>
          <img src="/assets/fabric-rolled-bolt.png" alt="Fabric Rolled Bolt" className={styles.centerImage} />
        </div>

        <div className={styles.contentOverlay}>
          {/* Header */}
          <div className={styles.header}>
            <div className={`${styles.label} header-reveal`}>Material Anatomy</div>
            <h2 className={`${styles.headline} header-reveal`}>Plain 11092</h2>
          </div>

          {/* Left Cards */}
          <div className={`${styles.solidCard} ${styles.compCard} comp-card`}>
            <h3 className={styles.cardTitle}>Composition</h3>
            <div className={styles.barGroup}>
              <div className={styles.barLabel}>
                <span>Polyester</span>
                <span>80%</span>
              </div>
              <div className={styles.barTrack}>
                <div className={styles.barFill} style={{ width: '80%' }}></div>
              </div>
            </div>
            <div className={styles.barGroup}>
              <div className={styles.barLabel}>
                <span>Viscose</span>
                <span>20%</span>
              </div>
              <div className={styles.barTrack}>
                <div className={styles.barFill} style={{ width: '20%' }}></div>
              </div>
            </div>
          </div>

          <div className={`${styles.solidCard} ${styles.flowCard}`}>
            <div className={`${styles.flowItem} flow-item`}>
              <div className={styles.flowIcon}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/></svg>
              </div>
              <span className={styles.flowText}>Premium Fibers</span>
            </div>
            <div className={`${styles.flowLine} flow-item`}></div>
            <div className={`${styles.flowItem} flow-item`}>
              <div className={styles.flowIcon}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
              </div>
              <span className={styles.flowText}>Engineered Yarn</span>
            </div>
            <div className={`${styles.flowLine} flow-item`}></div>
            <div className={`${styles.flowItem} flow-item`}>
              <div className={styles.flowIcon}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="9" y1="3" x2="9" y2="21"/><line x1="15" y1="3" x2="15" y2="21"/></svg>
              </div>
              <span className={styles.flowText}>1/1 Woven Fabric</span>
            </div>
          </div>

          {/* Right Cards */}
          <div className={`${styles.solidCard} ${styles.weaveCard} right-card`}>
            <div className={styles.weaveCrop}>
              <img src="/assets/weave-closeup.png" alt="Weave Closeup" />
            </div>
            <div className={styles.weaveContent}>
              <h3>Plain Weave</h3>
              <p>Simple, tight, and highly stable structure for longevity.</p>
            </div>
          </div>

          <div className={`${styles.solidCard} ${styles.featuresCard} right-card`}>
            <h3 className={styles.cardTitle}>Key Features</h3>
            <div className={styles.featureList}>
              {FEATURES.map((feature, idx) => (
                <div key={idx} className={styles.featureItem}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span>{feature.title}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Tagline */}
          <div className={`${styles.bottomTagline} bottom-tagline`}>
            ADVANCED MATERIAL. BETTER CARE. BUILT FOR HEALTHCARE.
          </div>
        </div>
      </div>
    </section>
  );
}
