import { motion } from 'motion/react';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';

const MOTION_ELEMENTS = {
  div: motion.div,
  section: motion.section,
  article: motion.article,
};

export default function Reveal({
  children,
  delay = 0,
  y = 18,
  immediate = false,
  as = 'div',
  className = '',
  ...rest
}) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    const StaticElement = as;
    return (
      <StaticElement className={className} {...rest}>
        {children}
      </StaticElement>
    );
  }

  const MotionElement = MOTION_ELEMENTS[as] ?? motion.div;
  const targetProps = immediate
    ? { animate: { opacity: 1, y: 0 } }
    : {
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.12 },
      };

  return (
    <MotionElement
      className={className}
      initial={{ opacity: 0, y }}
      transition={{ duration: 0.48, delay, ease: [0.22, 1, 0.36, 1] }}
      {...targetProps}
      {...rest}
    >
      {children}
    </MotionElement>
  );
}
