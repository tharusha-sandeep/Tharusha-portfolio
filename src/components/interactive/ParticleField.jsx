import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';
import styles from './ParticleField.module.css';

function createParticles(count, width, height) {
  return Array.from({ length: count }, (_, index) => {
    const angle = (index * 137.5 * Math.PI) / 180;
    const speed = 0.22 + (index % 4) * 0.08;
    return {
      x: ((index * 73) % Math.max(width, 1)),
      y: ((index * 47) % Math.max(height, 1)),
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      radius: 1.3 + (index % 3) * 0.45,
      alpha: 0.24 + (index % 4) * 0.08,
    };
  });
}

export default function ParticleField() {
  const canvasRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || typeof window === 'undefined') {
      return undefined;
    }

    const canvas = canvasRef.current;
    if (!canvas) {
      return undefined;
    }

    let ctx = null;
    try {
      ctx = canvas.getContext('2d');
    } catch {
      ctx = null;
    }

    if (!ctx) {
      return undefined;
    }

    let width = canvas.parentElement?.clientWidth || window.innerWidth || 1024;
    let height = canvas.parentElement?.clientHeight || 560;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const configureSize = () => {
      width = canvas.parentElement?.clientWidth || window.innerWidth || 1024;
      height = canvas.parentElement?.clientHeight || 560;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    configureSize();

    const targetCount = width >= 1024 ? 36 : 16;
    const particles = createParticles(targetCount, width, height);
    const maxLinkDist = 115;

    let frameId = null;
    let isInView = true;

    const stopLoop = () => {
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
        frameId = null;
      }
    };

    const drawFrame = () => {
      if (!isInView || document.hidden) {
        frameId = null;
        return;
      }

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) {
          p.vx *= -1;
          p.x = Math.max(0, Math.min(width, p.x));
        }
        if (p.y < 0 || p.y > height) {
          p.vy *= -1;
          p.y = Math.max(0, Math.min(height, p.y));
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(57, 139, 255, ${p.alpha})`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j += 1) {
          const other = particles[j];
          const dx = p.x - other.x;
          const dy = p.y - other.y;
          const dist = Math.hypot(dx, dy);

          if (dist < maxLinkDist) {
            const lineAlpha = (1 - dist / maxLinkDist) * 0.14;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(other.x, other.y);
            ctx.strokeStyle = `rgba(57, 139, 255, ${lineAlpha})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      frameId = window.requestAnimationFrame(drawFrame);
    };

    const startLoop = () => {
      if (frameId === null && isInView && !document.hidden) {
        frameId = window.requestAnimationFrame(drawFrame);
      }
    };

    let observer = null;
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          isInView = Boolean(entry?.isIntersecting);
          if (isInView) {
            startLoop();
          } else {
            stopLoop();
          }
        },
        { threshold: 0.05 }
      );
      observer.observe(canvas);
    }

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopLoop();
      } else {
        startLoop();
      }
    };

    window.addEventListener('resize', configureSize, { passive: true });
    document.addEventListener('visibilitychange', handleVisibilityChange);

    startLoop();

    return () => {
      stopLoop();
      observer?.disconnect();
      window.removeEventListener('resize', configureSize);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [prefersReducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      className={styles.canvas}
      aria-hidden="true"
      data-reduced-motion={String(prefersReducedMotion)}
    />
  );
}
