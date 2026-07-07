'use client';

import { useEffect, useRef, useCallback } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap-config';
import styles from './S03MaterialAnatomy.module.css';

/* ============================================
   TYPES
   ============================================ */

interface Particle {
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  baseX: number;
  baseY: number;
  vx: number;
  vy: number;
  size: number;
  angle: number;
  type: 'polyester' | 'viscose';
  groupIndex: number;
  warpWeft: 'warp' | 'weft';
  weaveRow: number;
  weaveCol: number;
  length: number;
}

interface LabelData {
  text: string;
  x: number;
  y: number;
  opacity: number;
  subItems?: string[];
}

/* ============================================
   CONSTANTS
   ============================================ */

const PARTICLE_COUNT = 200;
const POLYESTER_COUNT = 160; // 80%
const VISCOSE_COUNT = 40; // 20%
const MOUSE_RADIUS = 120;
const MOUSE_FORCE = 18;
const LERP_SPEED = 0.06;
const SPRING_BACK = 0.04;

const AMBER = '#B8860B';
const AMBER_LIGHT = 'rgba(184, 134, 11, 0.6)';
const TEXT_PRIMARY = '#1A1A1A';
const TEXT_MUTED = '#999999';
const POLYESTER_COLOR = '#B8860B';
const VISCOSE_COLOR = '#C49A2C';

/* ============================================
   PARTICLE HELPERS
   ============================================ */

function createParticles(canvasWidth: number, canvasHeight: number): Particle[] {
  const particles: Particle[] = [];
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const isPolyester = i < POLYESTER_COUNT;
    const weaveCol = i % 20;
    const weaveRow = Math.floor(i / 20);
    particles.push({
      x: Math.random() * canvasWidth,
      y: Math.random() * canvasHeight,
      targetX: 0,
      targetY: 0,
      baseX: 0,
      baseY: 0,
      vx: 0,
      vy: 0,
      size: isPolyester ? 2.2 : 2.8,
      angle: Math.random() * Math.PI * 2,
      type: isPolyester ? 'polyester' : 'viscose',
      groupIndex: i,
      warpWeft: weaveCol % 2 === 0 ? 'warp' : 'weft',
      weaveRow,
      weaveCol,
      length: isPolyester ? 8 : 12,
    });
  }
  return particles;
}

function getScatteredTargets(particles: Particle[], w: number, h: number): void {
  const cx = w / 2;
  const cy = h / 2;
  const spreadX = w * 0.38;
  const spreadY = h * 0.32;
  for (const p of particles) {
    p.targetX = cx + (Math.random() - 0.5) * spreadX * 2;
    p.targetY = cy + (Math.random() - 0.5) * spreadY * 2;
  }
}

function getGroupedTargets(particles: Particle[], w: number, h: number): void {
  const leftCx = w * 0.3;
  const rightCx = w * 0.7;
  const cy = h * 0.5;
  const groupRadius = Math.min(w, h) * 0.15;

  for (const p of particles) {
    const cx = p.type === 'polyester' ? leftCx : rightCx;
    const angle = Math.random() * Math.PI * 2;
    const dist = Math.random() * groupRadius;
    p.targetX = cx + Math.cos(angle) * dist;
    p.targetY = cy + Math.sin(angle) * dist;
  }
}

function getYarnTargets(particles: Particle[], w: number, h: number): void {
  const leftCx = w * 0.3;
  const rightCx = w * 0.7;
  const cy = h * 0.5;
  const yarnHeight = h * 0.25;

  let polyIdx = 0;
  let visIdx = 0;

  for (const p of particles) {
    if (p.type === 'polyester') {
      const t = polyIdx / POLYESTER_COUNT;
      const yPos = cy - yarnHeight / 2 + t * yarnHeight;
      const twist = Math.sin(t * Math.PI * 6) * 18;
      p.targetX = leftCx + twist;
      p.targetY = yPos;
      polyIdx++;
    } else {
      const t = visIdx / VISCOSE_COUNT;
      const yPos = cy - yarnHeight / 2 + t * yarnHeight;
      const twist = Math.sin(t * Math.PI * 4) * 14;
      p.targetX = rightCx + twist;
      p.targetY = yPos;
      visIdx++;
    }
  }
}

function getWarpWeftTargets(particles: Particle[], w: number, h: number): void {
  const cx = w / 2;
  const cy = h / 2;
  const gridW = Math.min(w * 0.5, 440);
  const gridH = Math.min(h * 0.4, 340);
  const startX = cx - gridW / 2;
  const startY = cy - gridH / 2;
  const cols = 20;
  const rows = Math.ceil(PARTICLE_COUNT / cols);
  const cellW = gridW / cols;
  const cellH = gridH / rows;

  for (let i = 0; i < particles.length; i++) {
    const p = particles[i];
    const col = i % cols;
    const row = Math.floor(i / cols);
    if (col % 2 === 0) {
      // warp — vertical lines
      p.targetX = startX + col * cellW;
      p.targetY = startY + row * cellH;
    } else {
      // weft — horizontal lines
      p.targetX = startX + col * cellW;
      p.targetY = startY + row * cellH;
    }
  }
}

function getWeaveTargets(particles: Particle[], w: number, h: number): void {
  const cx = w / 2;
  const cy = h / 2;
  const gridW = Math.min(w * 0.45, 400);
  const gridH = Math.min(h * 0.35, 320);
  const startX = cx - gridW / 2;
  const startY = cy - gridH / 2;
  const cols = 20;
  const rows = Math.ceil(PARTICLE_COUNT / cols);
  const cellW = gridW / cols;
  const cellH = gridH / rows;

  for (let i = 0; i < particles.length; i++) {
    const p = particles[i];
    const col = i % cols;
    const row = Math.floor(i / cols);
    const isOver = (row + col) % 2 === 0;
    p.targetX = startX + col * cellW;
    p.targetY = startY + row * cellH + (isOver ? -1.5 : 1.5);
  }
}

/* ============================================
   DRAW FUNCTIONS
   ============================================ */

function drawParticlesOnCanvas(
  ctx: CanvasRenderingContext2D,
  particles: Particle[],
  progress: number,
  _w: number,
  _h: number,
): void {
  for (const p of particles) {
    const color = p.type === 'polyester' ? POLYESTER_COLOR : VISCOSE_COLOR;
    const alpha = progress < 0.15 ? 0 : Math.min(1, (progress - 0.15) / 0.1);

    ctx.save();
    ctx.globalAlpha = alpha;

    if (progress < 0.45) {
      // Dots / small circles
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();
    } else if (progress < 0.6) {
      // Twisted short lines (yarn)
      const lineProgress = (progress - 0.45) / 0.15;
      const len = p.length * (0.5 + lineProgress * 0.5);
      ctx.beginPath();
      ctx.moveTo(p.x, p.y - len / 2);
      ctx.lineTo(p.x, p.y + len / 2);
      ctx.strokeStyle = color;
      ctx.lineWidth = p.size * 0.8;
      ctx.lineCap = 'round';
      ctx.stroke();
    } else if (progress < 0.75) {
      // Longer lines (warp/weft)
      const lineProgress = (progress - 0.6) / 0.15;
      const len = p.length * (1 + lineProgress * 1.5);
      const col = p.groupIndex % 20;
      const isVertical = col % 2 === 0;
      ctx.beginPath();
      if (isVertical) {
        ctx.moveTo(p.x, p.y - len / 2);
        ctx.lineTo(p.x, p.y + len / 2);
      } else {
        ctx.moveTo(p.x - len / 2, p.y);
        ctx.lineTo(p.x + len / 2, p.y);
      }
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.4;
      ctx.lineCap = 'round';
      ctx.stroke();
    } else {
      // Weave grid — interlaced lines
      const col = p.groupIndex % 20;
      const row = Math.floor(p.groupIndex / 20);
      const isOver = (row + col) % 2 === 0;
      const isVertical = col % 2 === 0;
      const len = p.length * 2;

      ctx.beginPath();
      if (isVertical) {
        ctx.moveTo(p.x, p.y - len / 2);
        ctx.lineTo(p.x, p.y + len / 2);
      } else {
        ctx.moveTo(p.x - len / 2, p.y);
        ctx.lineTo(p.x + len / 2, p.y);
      }
      ctx.strokeStyle = color;
      ctx.lineWidth = isOver ? 2 : 1.2;
      ctx.globalAlpha = alpha * (isOver ? 1 : 0.55);
      ctx.lineCap = 'round';
      ctx.stroke();
    }

    ctx.restore();
  }
}

function drawLabels(
  ctx: CanvasRenderingContext2D,
  labels: LabelData[],
  dpr: number,
): void {
  for (const label of labels) {
    if (label.opacity <= 0.01) continue;
    ctx.save();
    ctx.globalAlpha = label.opacity;

    // Main label
    ctx.font = `600 ${14 * dpr}px 'Outfit', sans-serif`;
    ctx.fillStyle = TEXT_PRIMARY;
    ctx.textAlign = 'center';
    ctx.fillText(label.text, label.x, label.y);

    // Sub items
    if (label.subItems) {
      ctx.font = `400 ${11 * dpr}px 'Inter', sans-serif`;
      ctx.fillStyle = TEXT_MUTED;
      label.subItems.forEach((item, idx) => {
        ctx.fillText(item, label.x, label.y + (idx + 1) * 18 * dpr);
      });
    }

    ctx.restore();
  }
}

/* ============================================
   COMPONENT
   ============================================ */

export default function S03MaterialAnatomy() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const progressRef = useRef(0);
  const mouseRef = useRef({ x: -1000, y: -1000 });
  const rafRef = useRef<number>(0);
  const dprRef = useRef(1);

  /* --- Canvas resize --- */
  const resizeCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const parent = canvas.parentElement;
    if (!parent) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    dprRef.current = dpr;
    const rect = parent.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    canvas.style.width = `${rect.width}px`;
    canvas.style.height = `${rect.height}px`;

    // Reinitialize particles if needed
    if (particlesRef.current.length === 0) {
      particlesRef.current = createParticles(canvas.width, canvas.height);
    }
  }, []);

  /* --- Render loop --- */
  const render = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    const dpr = dprRef.current;
    const progress = progressRef.current;
    const particles = particlesRef.current;
    const mouse = mouseRef.current;

    // Clear
    ctx.clearRect(0, 0, w, h);

    // Update particle targets based on progress
    if (progress < 0.15) {
      // Empty — scatter far away
      for (const p of particles) {
        p.targetX = p.baseX || Math.random() * w;
        p.targetY = p.baseY || Math.random() * h;
      }
    } else if (progress < 0.30) {
      getScatteredTargets(particles, w, h);
    } else if (progress < 0.45) {
      getGroupedTargets(particles, w, h);
    } else if (progress < 0.60) {
      getYarnTargets(particles, w, h);
    } else if (progress < 0.75) {
      getWarpWeftTargets(particles, w, h);
    } else {
      getWeaveTargets(particles, w, h);
    }

    // Move particles (lerp + mouse push)
    for (const p of particles) {
      // Lerp to target
      p.x += (p.targetX - p.x) * LERP_SPEED;
      p.y += (p.targetY - p.y) * LERP_SPEED;

      // Mouse proximity push (desktop only)
      const dx = p.x - mouse.x * dpr;
      const dy = p.y - mouse.y * dpr;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < MOUSE_RADIUS * dpr && dist > 0) {
        const force = (1 - dist / (MOUSE_RADIUS * dpr)) * MOUSE_FORCE;
        p.vx += (dx / dist) * force;
        p.vy += (dy / dist) * force;
      }

      // Apply velocity
      p.x += p.vx;
      p.y += p.vy;

      // Spring back
      p.vx *= 1 - SPRING_BACK;
      p.vy *= 1 - SPRING_BACK;
    }

    // Draw particles
    drawParticlesOnCanvas(ctx, particles, progress, w, h);

    // Draw labels based on progress
    const labels: LabelData[] = [];

    // Group labels (0.30 - 0.45)
    if (progress >= 0.30 && progress < 0.60) {
      const labelAlpha = progress < 0.35
        ? (progress - 0.30) / 0.05
        : progress > 0.55
          ? 1 - (progress - 0.55) / 0.05
          : 1;
      labels.push({
        text: '80% Polyester',
        x: w * 0.3,
        y: h * 0.28,
        opacity: labelAlpha,
        subItems: ['Durability', 'Shape stability', 'Easy care'],
      });
      labels.push({
        text: '20% Viscose',
        x: w * 0.7,
        y: h * 0.28,
        opacity: labelAlpha,
        subItems: ['Soft touch', 'Smooth surface', 'Comfort'],
      });
    }

    // Weave label (0.85 - 1.0)
    if (progress >= 0.85) {
      const labelAlpha = Math.min(1, (progress - 0.85) / 0.08);
      labels.push({
        text: 'Plain Weave 1/1',
        x: w / 2,
        y: h * 0.18,
        opacity: labelAlpha,
        subItems: ['Balanced structure', 'Clean surface', 'Stable construction'],
      });
    }

    drawLabels(ctx, labels, dpr);

    rafRef.current = requestAnimationFrame(render);
  }, []);

  /* --- Effects --- */
  useEffect(() => {
    resizeCanvas();

    const ctx = gsap.context(() => {
      // ScrollTrigger for progress
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom top',
        pin: true,
        scrub: 1,
        onUpdate: (self) => {
          progressRef.current = self.progress;
        },
      });

      // Title mask reveal
      gsap.fromTo(
        `.${styles.title}`,
        { clipPath: 'inset(100% 0 0 0)' },
        {
          clipPath: 'inset(0% 0 0 0)',
          duration: 0.5,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: '5% top',
            scrub: 1,
          },
        },
      );

      gsap.fromTo(
        `.${styles.subtitle}`,
        { clipPath: 'inset(100% 0 0 0)', opacity: 0 },
        {
          clipPath: 'inset(0% 0 0 0)',
          opacity: 1,
          duration: 0.5,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: '3% top',
            end: '10% top',
            scrub: 1,
          },
        },
      );
    }, sectionRef);

    // Start render loop
    rafRef.current = requestAnimationFrame(render);

    // Resize listener
    const handleResize = () => {
      resizeCanvas();
      // Reposition particles for new canvas size
      const canvas = canvasRef.current;
      if (canvas) {
        particlesRef.current = createParticles(canvas.width, canvas.height);
      }
    };
    window.addEventListener('resize', handleResize);

    return () => {
      ctx.revert();
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', handleResize);
    };
  }, [resizeCanvas, render]);

  /* --- Mouse tracking on canvas --- */
  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    mouseRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  }, []);

  const handleMouseLeave = useCallback(() => {
    mouseRef.current = { x: -1000, y: -1000 };
  }, []);

  return (
    <section ref={sectionRef} className={styles.section} id="material-anatomy">
      {/* Text overlay */}
      <div className={styles.textOverlay}>
        <span className={styles.label}>MATERIAL ANATOMY</span>
        <h2 className={styles.title}>From fiber to<br />fabric structure.</h2>
        <p className={styles.subtitle}>
          80% Polyester · 20% Viscose · Plain Weave 1/1
        </p>
      </div>

      {/* Canvas container */}
      <div className={styles.canvasContainer}>
        <canvas
          ref={canvasRef}
          className={styles.canvas}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        />
      </div>

      {/* Scroll progress indicator */}
      <div className={styles.progressHint}>
        <span className={styles.progressDot} />
        <span className={styles.progressText}>Scroll to explore</span>
      </div>
    </section>
  );
}
