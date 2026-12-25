import { useEffect, useRef } from 'react';
import { Calendar, CheckCircle2, ExternalLink, Layers, User, Users, X } from 'lucide-react';
import { GitHubIcon } from '../common/SocialIcons.jsx';
import styles from './ProjectModal.module.css';

export default function ProjectModal({ project, onClose, returnFocusRef }) {
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!project) {
      return undefined;
    }

    const triggerElement = returnFocusRef?.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll(
          'button, a[href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (!focusable.length) {
          return;
        }
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
      triggerElement?.focus?.();
    };
  }, [project, onClose, returnFocusRef]);

  if (!project) {
    return null;
  }

  const ScopeIcon = project.scopeType === 'Individual' ? User : Users;

  return (
    <div
      className={styles.backdrop}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        ref={dialogRef}
        className={styles.dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
      >
        <div className={styles.header}>
          <div className={styles.headerContent}>
            <div className={styles.metaRow}>
              <span className={styles.metaPill}>
                <Layers size={12} aria-hidden="true" />
                <span>{project.category}</span>
              </span>
              <span className={`${styles.metaPill} ${styles.metaNeutral}`}>
                <ScopeIcon size={12} aria-hidden="true" />
                <span>{project.scopeLabel}</span>
              </span>
              <span className={`${styles.metaPill} ${styles.metaNeutral}`}>
                <Calendar size={12} aria-hidden="true" />
                <span>{project.year}</span>
              </span>
            </div>

            <h3 id="project-modal-title" className={styles.title}>
              {project.title}
            </h3>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            className={styles.closeButton}
            onClick={onClose}
            aria-label="Close project details"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className={styles.body}>
          <div className={styles.block}>
            <h4 className={styles.blockHeading}>Project Overview</h4>
            <p className={styles.overviewText}>{project.summary}</p>
          </div>

          <div className={styles.splitBoxes}>
            <div className={styles.contextBox}>
              <h4 className={styles.blockHeading}>Team Context</h4>
              <p className={styles.contextText}>{project.teamContext}</p>
            </div>

            <div className={styles.contributionsBox}>
              <h4 className={styles.blockHeading}>My Contributions</h4>
              <ul className={styles.contributionsList}>
                {project.myContributions.map((item) => (
                  <li key={item} className={styles.contributionItem}>
                    <CheckCircle2
                      size={16}
                      className={styles.contributionIcon}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className={styles.block}>
            <h4 className={styles.blockHeading}>Technologies Used</h4>
            <ul className={styles.techList}>
              {project.techStack.map((tech) => (
                <li key={tech} className={styles.techPill}>
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className={styles.footer}>
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.repoCta}
          >
            <GitHubIcon size={17} />
            <span>View Repository on GitHub</span>
            <ExternalLink size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
