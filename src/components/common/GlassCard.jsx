import styles from './GlassCard.module.css';

export default function GlassCard({
  as: Component = 'div',
  children,
  className = '',
  hoverable = true,
  ...rest
}) {
  const classes = [
    styles.card,
    hoverable ? styles.hoverable : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <Component className={classes} {...rest}>
      {children}
    </Component>
  );
}
