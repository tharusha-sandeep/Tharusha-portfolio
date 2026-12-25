import styles from './SectionHeader.module.css';

export default function SectionHeader({
  id,
  eyebrow,
  title,
  subtitle,
  align = 'left',
}) {
  return (
    <header className={`${styles.header} ${align === 'center' ? styles.centered : ''}`}>
      {eyebrow ? <span className={styles.eyebrow}>{eyebrow}</span> : null}
      <h2 id={id} className={styles.title}>
        {title}
      </h2>
      {subtitle ? <p className={styles.subtitle}>{subtitle}</p> : null}
    </header>
  );
}
