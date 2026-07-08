import React, { useRef, useLayoutEffect } from 'react';
import Image from 'next/image';
import { gsap, ScrollTrigger } from '@/lib/gsap-config';
import { useCursorContext } from '@/lib/cursor-context';
import { MEDICAL_UNIFORMS } from '@/lib/constants';
import styles from './Section3Uniforms.module.css';

export default function Section3Uniforms() {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const { setCursor, resetCursor } = useCursorContext();

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 769px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: '+=200%',
            pin: true,
            scrub: 1,
          }
        });

        // 0.0-0.2: Fabric drape image scales in / fades in
        tl.fromTo(
          `.${styles.centerFabric}`,
          { scale: 0.8, opacity: 0, y: 50 },
          { scale: 1, opacity: 1, y: 0, duration: 0.2 }
        );

        // 0.2-0.3: Title + Badges reveal
        tl.fromTo(
          [`.${styles.headerLeft}`, `.${styles.headerRight}`],
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.1, stagger: 0.05 },
          ">"
        );

        // 0.3-0.7: The 4 product cards slide in from alternating sides
        tl.fromTo(
          `.${styles.productCard}`,
          { opacity: 0, x: (i) => (i % 2 === 0 ? -100 : 100), y: 50 },
          { opacity: 1, x: 0, y: 0, duration: 0.4, stagger: 0.1 },
          ">"
        );

        // 0.7-0.9: Bottom value strip rises
        tl.fromTo(
          `.${styles.valueStrip}`,
          { opacity: 0, y: 100 },
          { opacity: 1, y: 0, duration: 0.2 },
          ">"
        );

        // 0.9-1.0: Subtle floating of cards
        tl.to(
          `.${styles.productCard}`,
          { y: -10, duration: 0.1, stagger: { each: 0.02, yoyo: true, repeat: 1 } },
          ">"
        );
      });

      mm.add("(max-width: 768px)", () => {
        // Mobile normal scroll animations without pin
        gsap.from(`.${styles.headerLeft}`, {
          scrollTrigger: { trigger: `.${styles.headerLeft}`, start: 'top 85%' },
          opacity: 0, y: 20, duration: 0.6
        });
        
        gsap.from(`.${styles.headerRight}`, {
          scrollTrigger: { trigger: `.${styles.headerRight}`, start: 'top 85%' },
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
    <section ref={sectionRef} className={styles.section} id="section-3-uniforms">
      <div className={styles.container} ref={containerRef}>
        {/* CENTER FABRIC */}
        <div className={styles.centerFabric}>
          <Image 
            src="/assets/fabric-drape-flowing.png" 
            alt="Fabric flowing" 
            fill 
            className={styles.fabricImage} 
          />
        </div>

        {/* TOP LEFT */}
        <div className={styles.headerLeft}>
          <span className="section-label">Application Scene</span>
          <h2 className="section-title">Medical Uniforms</h2>
        </div>

        {/* TOP RIGHT */}
        <div className={styles.headerRight}>
          <div className={styles.badge}>Material Science</div>
          <div className={styles.badge}>Better Health</div>
        </div>

        {/* CARDS */}
        <div className={styles.cardsLayer}>
          {MEDICAL_UNIFORMS.map((item, index) => {
            const cardClasses = [styles.productCard, styles[`card${index + 1}`]].join(' ');
            const imageMap = [
              '/assets/uniform-doctors.png',
              '/assets/uniform-nurses.png',
              '/assets/uniform-technicians.png',
              '/assets/uniform-care-assistants.png'
            ];
            
            return (
              <div 
                key={item.id} 
                className={cardClasses}
                onMouseEnter={() => setCursor('card')}
                onMouseLeave={resetCursor}
              >
                <div className={styles.cardNumber}>{item.id}</div>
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
            <h4>Standardized staff image</h4>
            <p>Aligned with professional standards</p>
          </div>
          <div className={styles.valueItem}>
            <h4>Aligned with unit colors</h4>
            <p>Enhances brand identity</p>
          </div>
          <div className={styles.valueItem}>
            <h4>Easy to manage</h4>
            <p>Efficient laundry & operations</p>
          </div>
        </div>
      </div>
    </section>
  );
}
