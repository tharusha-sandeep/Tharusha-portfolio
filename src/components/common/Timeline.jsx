import { Briefcase, Calendar, MapPin } from 'lucide-react';
import GlassCard from './GlassCard.jsx';
import styles from './Timeline.module.css';

export default function Timeline({
  items,
  icon: Icon = Briefcase,
  highlightTone = 'accent',
  ariaLabel,
}) {
  const isOnlineTone = highlightTone === 'online';

  return (
    <ol className={styles.timeline} aria-label={ariaLabel}>
      {items.map((item) => (
        <li key={item.id} className={styles.item}>
          <span
            className={`${styles.node} ${isOnlineTone ? styles.nodeOnline : ''}`}
            aria-hidden="true"
          />

          <GlassCard as="article" className={styles.card}>
            <div className={styles.cardHeader}>
              <div className={styles.titleGroup}>
                <div className={styles.iconBox} aria-hidden="true">
                  <Icon size={20} />
                </div>

                <div className={styles.headingText}>
                  <h3 className={styles.title}>{item.title}</h3>
                  <p className={styles.organization}>{item.organization}</p>
                </div>
              </div>

              <div className={styles.badges}>
                {item.status ? (
                  <span
                    className={`${styles.statusBadge} ${isOnlineTone ? styles.statusBadgeOnline : ''}`}
                  >
                    {item.status}
                  </span>
                ) : null}

                {item.period ? (
                  <span className={styles.metaBadge}>
                    <Calendar size={13} aria-hidden="true" />
                    <span>{item.period}</span>
                  </span>
                ) : null}

                {item.location ? (
                  <span className={styles.metaBadge}>
                    <MapPin size={13} aria-hidden="true" />
                    <span>{item.location}</span>
                  </span>
                ) : null}
              </div>
            </div>

            {item.summary ? <p className={styles.summary}>{item.summary}</p> : null}

            {item.details?.length ? (
              <ul className={styles.detailsList}>
                {item.details.map((detail) => (
                  <li key={detail} className={styles.detailItem}>
                    {detail}
                  </li>
                ))}
              </ul>
            ) : null}
          </GlassCard>
        </li>
      ))}
    </ol>
  );
}
