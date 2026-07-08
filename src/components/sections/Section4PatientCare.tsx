import React, { useRef, useLayoutEffect } from 'react';
import Image from 'next/image';
import { gsap, ScrollTrigger } from '@/lib/gsap-config';
import { useCursorContext } from '@/lib/cursor-context';
import { PATIENT_APPAREL, HOSPITAL_BEDDING } from '@/lib/constants';
import styles from './Section4PatientCare.module.css';

export default function Section4PatientCare() {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const { setCursor, resetCursor } = useCursorContext();

  // Combine PATIENT_APPAREL and HOSPITAL_BEDDING for the 7 cards
  const productCards = [
    ...PATIENT_APPAREL,
    ...HOSPITAL_BEDDING
  ]; // This gives 3 + 4 = 7 cards

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 769px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: '+=220%', // 220vh pin
            pin: true,
            scrub: 1,
          }
        });

        // 0.0-0.2: Fabric pillar scales in
        tl.fromTo(
          `.${styles.centerFabric}`,
          { scaleY: 0, opacity: 0, transformOrigin: "bottom center" },
          { scaleY: 1, opacity: 1, duration: 0.2 }
        );

        // 0.2-0.3: Headline reveals
        tl.fromTo(
          `.${styles.headerLeft}`,
          { opacity: 0, x: -50 },
          { opacity: 1, x: 0, duration: 0.1 },
          ">"
        );

        // 0.3-0.8: 7 product cards stagger in from their respective sides rapidly
        tl.fromTo(
          `.${styles.productCard}`,
          { opacity: 0, x: (i) => (i % 2 === 0 ? 100 : -100), y: 30 },
          { opacity: 1, x: 0, y: 0, duration: 0.5, stagger: 0.05 },
          ">"
        );

        // 0.8-1.0: Value strip rises from bottom
        tl.fromTo(
          `.${styles.valueStrip}`,
          { opacity: 0, y: 80 },
          { opacity: 1, y: 0, duration: 0.2 },
          ">"
        );
      });

      mm.add("(max-width: 768px)", () => {
        gsap.from(`.${styles.headerLeft}`, {
          scrollTrigger: { trigger: `.${styles.headerLeft}`, start: 'top 85%' },
          opacity: 0, y: 20, duration: 0.6
        });
        
        gsap.from(`.${styles.centerFabric}`, {
          scrollTrigger: { trigger: `.${styles.centerFabric}`, start: 'top 85%' },
          opacity: 0, y: 30, duration: 0.8
        });

        gsap.from(`.${styles.productCard}`, {
          scrollTrigger: { trigger: `.${styles.cardsLayer}`, start: 'top 85%' },
          opacity: 0, y: 30, duration: 0.6, stagger: 0.1
        });

        gsap.from(`.${styles.valueStrip}`, {
          scrollTrigger: { trigger: `.${styles.valueStrip}`, start: 'top 85%' },
          opacity: 0, y: 30, duration: 0.6
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className={styles.section} id="section-4-patient-care">
      <div className={styles.container} ref={containerRef}>
        {/* CENTER FABRIC */}
        <div className={styles.centerFabric}>
          <Image 
            src="/images/fabric-drape-flowing.png" 
            alt="Fabric Pillar" 
            fill 
            className={styles.fabricImage} 
          />
        </div>

        {/* TOP LEFT */}
        <div className={styles.headerLeft}>
          <span className="section-label">Scene 05</span>
          <h2 className="section-title">Patient Care &<br />Hospital Bedding</h2>
        </div>

        {/* CARDS */}
        <div className={styles.cardsLayer}>
          {productCards.map((item, index) => {
            const cardClasses = [styles.productCard, styles[`card${index + 1}`]].join(' ');
            const imageMap = [
              '/images/patient-top.png',
              '/images/patient-pants.png',
              '/images/inpatient-set.png',
              '/images/bed-sheet.png',
              '/images/pillowcase.png',
              '/images/cover-sheet.png',
              '/images/mattress-cover.png'
            ];
            
            return (
              <div 
                key={index} 
                className={cardClasses}
                onMouseEnter={() => setCursor('card')}
                onMouseLeave={resetCursor}
              >
                <div className={styles.cardNumber}>0{index + 1}</div>
                <div className={styles.cardContent}>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
                <div className={styles.cardImageWrapper}>
                   <Image 
                     src={imageMap[index]} 
                     alt={item.title} 
                     fill 
                     sizes="(max-width: 768px) 100vw, 300px" 
                     className={styles.cardImage} 
                   />
                </div>
              </div>
            );
          })}
        </div>

        {/* BOTTOM STRIP */}
        <div className={styles.valueStrip}>
          <div className={styles.valueItem}>
            <h4>Coordinated Design</h4>
            <p>Unified hospital look</p>
          </div>
          <div className={styles.valueItem}>
            <h4>Easy to Use</h4>
            <p>For patients & staff</p>
          </div>
          <div className={styles.valueItem}>
            <h4>Suitable for Operations</h4>
            <p>Durable for laundry</p>
          </div>
          <div className={styles.valueItem}>
            <h4>Supports Patient Care</h4>
            <p>Comfort and hygiene</p>
          </div>
        </div>
      </div>
    </section>
  );
}
