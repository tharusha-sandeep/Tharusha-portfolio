import { useEffect, useMemo, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';
import styles from './TypingText.module.css';

export default function TypingText({
  roles,
  typingSpeed = 65,
  deletingSpeed = 35,
  pauseDuration = 1800,
}) {
  const prefersReducedMotion = useReducedMotion();
  const safeRoles = useMemo(
    () => (roles?.length ? roles : ['Software Engineering Intern']),
    [roles]
  );

  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState(safeRoles[0]);
  const [phase, setPhase] = useState('pausing');

  useEffect(() => {
    if (prefersReducedMotion || safeRoles.length <= 1) {
      return undefined;
    }

    const currentRole = safeRoles[roleIndex % safeRoles.length];
    let delay = typingSpeed;

    if (phase === 'pausing') {
      delay = pauseDuration;
    } else if (phase === 'deleting') {
      delay = deletingSpeed;
    }

    const timer = window.setTimeout(() => {
      if (phase === 'pausing') {
        setPhase('deleting');
        return;
      }

      if (phase === 'deleting') {
        if (displayText.length > 0) {
          setDisplayText(currentRole.slice(0, displayText.length - 1));
        } else {
          setRoleIndex((prev) => (prev + 1) % safeRoles.length);
          setPhase('typing');
        }
        return;
      }

      if (displayText.length < currentRole.length) {
        setDisplayText(currentRole.slice(0, displayText.length + 1));
      } else {
        setPhase('pausing');
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [
    displayText,
    phase,
    roleIndex,
    prefersReducedMotion,
    safeRoles,
    typingSpeed,
    deletingSpeed,
    pauseDuration,
  ]);

  const shownText = prefersReducedMotion ? safeRoles[0] : displayText;
  const activeRole = safeRoles[roleIndex % safeRoles.length];

  return (
    <p className={styles.wrapper} aria-label={prefersReducedMotion ? safeRoles[0] : activeRole}>
      <span className={styles.prompt} aria-hidden="true">
        &gt;
      </span>
      <span className={styles.text} aria-hidden="true">
        {shownText}
      </span>
      {!prefersReducedMotion ? <span className={styles.cursor} aria-hidden="true" /> : null}
      <span className="sr-only">{safeRoles[0]}</span>
    </p>
  );
}
