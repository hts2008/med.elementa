'use client';

import React, { useRef } from 'react';
import { gsap } from '@/lib/gsap-config';
import { useGSAP } from '@gsap/react';
import { useCursorContext } from '@/lib/cursor-context';
import styles from './Section5Operations.module.css';

const PRODUCTS = [
  'Light Wipe Towel',
  'Cover Towel',
  'Multi-purpose Towel',
  'Linen Bag',
  'Laundry Bag',
  'Equipment Cover',
  'Trolley Cover',
  'Bedside Curtain'
];

const QUALITY_STEPS = [
  'Raw Material Selection',
  'Weave & Finish Control',
  'Performance Testing',
  'Consistency Assurance',
  'Reliable Delivery'
];

const PARTNERSHIP_STEPS = [
  'Understand Your Needs',
  'Recommend Solutions',
  'Sample & Validate',
  'Deliver & Support',
  'Grow Together'
];

export default function Section5Operations() {
  const containerRef = useRef<HTMLElement>(null);
  const { setCursor, resetCursor } = useCursorContext();

  useGSAP(() => {
    // Desktop animation (pinned)
    const mm = gsap.matchMedia();

    mm.add('(min-width: 769px)', () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '+=280%',
          scrub: 1,
          pin: true,
          pinSpacing: true,
        }
      });

      // Initially hide elements that come in later
      gsap.set(`.${styles.headerContent}`, { opacity: 0, y: 30 });
      gsap.set(`.${styles.productCard}`, { opacity: 0 });
      gsap.set(`.${styles.qualityFramework}`, { opacity: 0, x: -50 });
      gsap.set(`.${styles.partnershipModel}`, { opacity: 0, x: 50 });
      gsap.set(`.${styles.footerCardWrapper}`, { opacity: 0, y: '20%' });

      // 0.0-0.1: Fabric image scales in
      tl.fromTo(`.${styles.centerImage}`, 
        { scale: 0.8, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.1 }
      );

      // 0.1-0.2: Headline reveals
      tl.to(`.${styles.headerContent}`,
        { opacity: 1, y: 0, duration: 0.1 },
        '>'
      );

      // 0.2-0.5: 8 product cards stagger in from left/right
      tl.fromTo(`.${styles.productCard}`,
        { opacity: 0, x: (i) => i % 2 === 0 ? -50 : 50, y: 30 },
        { opacity: 1, x: 0, y: 0, stagger: 0.0375, duration: 0.3, ease: 'back.out(1.2)' },
        '>'
      );

      // 0.5-0.6: Products float up slightly as Quality Framework fades and draws in
      tl.to(`.${styles.productsWrapper}`, {
        y: -100,
        opacity: 0.15,
        duration: 0.1,
      }, '>');

      tl.to(`.${styles.qualityFramework}`,
        { opacity: 1, x: 0, duration: 0.1 },
        '<'
      );

      // 0.6-0.8: Quality framework holds, then Partnership Model fades and draws in
      tl.to(`.${styles.qualityFramework}`, {
        opacity: 0,
        x: -50,
        duration: 0.1,
      }, '>+0.1');

      tl.to(`.${styles.partnershipModel}`,
        { opacity: 1, x: 0, duration: 0.1 },
        '<'
      );

      // 0.8-1.0: Final Amber Card slides up from bottom, settling into view
      tl.to(`.${styles.partnershipModel}`, {
        opacity: 0,
        y: -50,
        duration: 0.1
      }, '>+0.05');

      tl.to(`.${styles.footerCardWrapper}`,
        { opacity: 1, y: '0%', duration: 0.15, ease: 'power2.out' },
        '<'
      );
    });

    return () => mm.revert();
  }, { scope: containerRef });

  return (
    <section 
      ref={containerRef} 
      className={styles.section}
      id="section-5-operations"
    >
      <div className={styles.pinContainer}>
        {/* CENTER IMAGE */}
        <div className={styles.centerImage}>
          <img 
            src="/assets/fabric-twisted-column.png" 
            alt="Fabric Centerpiece" 
            style={{ width: '100%', height: '100%', objectFit: 'contain' }}
          />
        </div>

        {/* TOP LEFT HEADER */}
        <div className={styles.headerContent}>
          <div className="section-label">APPLICATION 06</div>
          <h2 className="section-title">Operational Support<br/>with Confidence</h2>
        </div>

        {/* FLOATING PRODUCTS */}
        <div className={styles.productsWrapper}>
          {PRODUCTS.map((prod, index) => {
            const productImages = [
              '/assets/towel-light.png',
              '/assets/towel-cover.png',
              '/assets/towel-multipurpose.png',
              '/assets/linen-bag.png',
              '/assets/laundry-bag.png',
              '/assets/equipment-cover.png',
              '/assets/trolley-cover.png',
              '/assets/bedside-curtain.png'
            ];
            return (
              <div key={index} className={`${styles.productCard} ${styles[`pos${index}`]}`}>
                <div className={styles.prodImagePlaceholder}>
                  <img src={productImages[index]} alt={prod} style={{width: '100%', height: '100%', objectFit: 'cover', borderRadius: '12px'}} />
                </div>
                <div className={styles.prodInfo}>
                  <span className={styles.prodNumber}>{(index + 1).toString().padStart(2, '0')}</span>
                  <span className={styles.prodName}>{prod}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* QUALITY FRAMEWORK */}
        <div className={styles.qualityFramework}>
          <h3 className={styles.subHeading}>Quality Framework</h3>
          <div className={styles.timeline}>
            {QUALITY_STEPS.map((step, index) => (
              <div key={index} className={styles.timelineStep}>
                <div className={styles.stepDot}></div>
                <div className={styles.stepText}>{step}</div>
                {index < QUALITY_STEPS.length - 1 && <div className={styles.stepLine}></div>}
              </div>
            ))}
          </div>
        </div>

        {/* PARTNERSHIP MODEL */}
        <div className={styles.partnershipModel}>
          <h3 className={styles.subHeading}>Partnership Model</h3>
          <div className={styles.timeline}>
            {PARTNERSHIP_STEPS.map((step, index) => (
              <div key={index} className={styles.timelineStep}>
                <div className={styles.stepDot}></div>
                <div className={styles.stepText}>{step}</div>
                {index < PARTNERSHIP_STEPS.length - 1 && <div className={styles.stepLine}></div>}
              </div>
            ))}
          </div>
        </div>

        {/* FOOTER AMBER CARD */}
        <div className={styles.footerCardWrapper}>
          <div className={styles.footerCard}>
            <h2 className={styles.footerTitle}>Ready to upgrade your hospital textiles?</h2>
            <p className={styles.footerDesc}>Experience the Plain 11092 standard today.</p>
            <div className={styles.footerActions}>
              <button 
                className={styles.btnPrimary}
                onMouseEnter={() => setCursor('pill', 'Contact')}
                onMouseLeave={resetCursor}
              >
                Start a discussion
              </button>
              <button 
                className={styles.btnSecondary}
                onMouseEnter={() => setCursor('pill', 'Sample')}
                onMouseLeave={resetCursor}
              >
                Request sample
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
