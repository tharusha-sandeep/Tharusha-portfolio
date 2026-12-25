import { useRef, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';
import styles from './TiltCard.module.css';

export default function TiltCard({ children, className = '', maxTilt = 5 }) {
  const cardRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const [tiltState, setTiltState] = useState({
    rotateX: 0,
    rotateY: 0,
    sheenX: 50,
    sheenY: 50,
    active: false,
  });

  const isTiltDisabled = () => {
    if (prefersReducedMotion) {
      return true;
    }
    if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
      if (window.matchMedia('(pointer: coarse)').matches) {
        return true;
      }
    }
    return false;
  };

  const handlePointerMove = (event) => {
    if (event.pointerType === 'touch' || isTiltDisabled()) {
      return;
    }

    const el = cardRef.current;
    if (!el) {
      return;
    }

    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) {
      return;
    }

    const relX = Math.min(Math.max((event.clientX - rect.left) / rect.width, 0), 1);
    const relY = Math.min(Math.max((event.clientY - rect.top) / rect.height, 0), 1);

    const rotateY = Number(((relX - 0.5) * (maxTilt * 2)).toFixed(2));
    const rotateX = Number(((0.5 - relY) * (maxTilt * 2)).toFixed(2));

    setTiltState({
      rotateX,
      rotateY,
      sheenX: Math.round(relX * 100),
      sheenY: Math.round(relY * 100),
      active: true,
    });
  };

  const handlePointerLeave = () => {
    setTiltState({
      rotateX: 0,
      rotateY: 0,
      sheenX: 50,
      sheenY: 50,
      active: false,
    });
  };

  const transformStyle =
    !prefersReducedMotion && tiltState.active
      ? `perspective(900px) rotateX(${tiltState.rotateX}deg) rotateY(${tiltState.rotateY}deg)`
      : undefined;

  return (
    <div
      ref={cardRef}
      className={`${styles.wrapper} ${className}`.trim()}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        transform: transformStyle,
        '--sheen-x': `${tiltState.sheenX}%`,
        '--sheen-y': `${tiltState.sheenY}%`,
        '--sheen-opacity': !prefersReducedMotion && tiltState.active ? 1 : 0,
      }}
    >
      {children}
      <div className={styles.sheen} aria-hidden="true" />
    </div>
  );
}
