'use client';

import { useEffect, useRef, useCallback } from 'react';
import { useCursorContext } from '@/lib/cursor-context';
import styles from './CustomCursor.module.css';

export default function CustomCursor() {
  const { cursorState, cursorText } = useCursorContext();
  const cursorRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const mousePos = useRef({ x: -100, y: -100 });
  const cursorPos = useRef({ x: -100, y: -100 });
  const rafRef = useRef<number>(0);
  const isMobile = useRef(false);

  useEffect(() => {
    // Detect mobile/touch device
    isMobile.current = window.matchMedia('(hover: none)').matches || window.innerWidth <= 768;
    if (isMobile.current) return;

    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseLeave = () => {
      mousePos.current = { x: -100, y: -100 };
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  const animate = useCallback(() => {
    if (isMobile.current) return;

    const lerp = 0.12;
    cursorPos.current.x += (mousePos.current.x - cursorPos.current.x) * lerp;
    cursorPos.current.y += (mousePos.current.y - cursorPos.current.y) * lerp;

    if (cursorRef.current) {
      cursorRef.current.style.transform = `translate(${cursorPos.current.x}px, ${cursorPos.current.y}px)`;
    }

    // Dot follows with slightly faster lerp
    if (dotRef.current) {
      const dotLerp = 0.2;
      const dotX = cursorPos.current.x + (mousePos.current.x - cursorPos.current.x) * dotLerp;
      const dotY = cursorPos.current.y + (mousePos.current.y - cursorPos.current.y) * dotLerp;
      dotRef.current.style.transform = `translate(${mousePos.current.x}px, ${mousePos.current.y}px)`;
    }

    rafRef.current = requestAnimationFrame(animate);
  }, []);

  useEffect(() => {
    if (isMobile.current) return;
    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, [animate]);

  // Don't render on mobile
  if (typeof window !== 'undefined' && (window.matchMedia('(hover: none)').matches || window.innerWidth <= 768)) {
    return null;
  }

  const stateClass = styles[cursorState] || '';

  return (
    <>
      <div
        ref={cursorRef}
        className={`${styles.cursor} ${stateClass}`}
        style={{ willChange: 'transform' }}
      >
        {cursorState === 'pill' && cursorText && (
          <span className={styles.pillText}>{cursorText}</span>
        )}
      </div>
      <div
        ref={dotRef}
        className={`${styles.dot} ${cursorState !== 'default' ? styles.dotHidden : ''}`}
        style={{ willChange: 'transform' }}
      />
    </>
  );
}
