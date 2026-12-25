import { ArrowUpRight, ExternalLink, Layers, User, Users } from 'lucide-react';
import GlassCard from '../common/GlassCard.jsx';
import { GitHubIcon } from '../common/SocialIcons.jsx';
import styles from './ProjectCard.module.css';

export default function ProjectCard({ project, onOpenDetails }) {
  const ScopeIcon = project.scopeType === 'Individual' ? User : Users;

  return (
    <GlassCard as="article" className={styles.card}>
      <div className={styles.cover} data-theme={project.accentTheme}>
        <div className={styles.coverGrid} aria-hidden="true" />
        <svg
          className={styles.coverWireframe}
          viewBox="0 0 132 82"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="4"
            y="8"
            width="124"
            height="70"
            rx="8"
            stroke="#398BFF"
            strokeOpacity="0.45"
          />
          <line x1="4" y1="24" x2="128" y2="24" stroke="#398BFF" strokeOpacity="0.3" />
          <rect x="14" y="34" width="46" height="32" rx="4" fill="#398BFF" fillOpacity="0.16" />
          <rect x="68" y="34" width="50" height="12" rx="3" fill="#94A3B8" fillOpacity="0.2" />
          <rect x="68" y="52" width="36" height="12" rx="3" fill="#94A3B8" fillOpacity="0.14" />
        </svg>

        <div className={styles.coverTop}>
          <span className={styles.scopeBadge}>
            <ScopeIcon size={13} aria-hidden="true" />
            <span>{project.scopeLabel}</span>
          </span>
          <span className={styles.yearBadge}>{project.year}</span>
        </div>

        <span className={styles.coverLabel}>
          <Layers size={14} aria-hidden="true" />
          <span>{project.category}</span>
        </span>
      </div>

      <div className={styles.body}>
        <h3 className={styles.title}>{project.title}</h3>
        <p className={styles.summary}>{project.summary}</p>

        <ul className={styles.techList} aria-label={`${project.title} technologies`}>
          {project.techStack.map((tech) => (
            <li key={tech} className={styles.techPill}>
              {tech}
            </li>
          ))}
        </ul>
      </div>

      <div className={styles.footer}>
        <button
          type="button"
          className={styles.detailsBtn}
          onClick={(event) => onOpenDetails(project, event.currentTarget)}
        >
          <span>View Details</span>
          <ArrowUpRight size={16} aria-hidden="true" />
        </button>

        <a
          href={project.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.repoLink}
          aria-label={`View ${project.title} source code on GitHub`}
        >
          <GitHubIcon size={16} />
          <span>GitHub</span>
          <ExternalLink size={14} aria-hidden="true" />
        </a>
      </div>
    </GlassCard>
  );
}
