import { useEffect } from 'react';
import { Download } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '../common/SocialIcons.jsx';
import styles from './MobileMenu.module.css';

export default function MobileMenu({
  isOpen,
  onClose,
  navLinks,
  activeSection,
  githubUrl,
  linkedinUrl,
  showCvDownload,
  cvPath,
  triggerRef,
}) {
  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
        triggerRef?.current?.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, triggerRef]);

  if (!isOpen) {
    return null;
  }

  return (
    <>
      <div
        className={styles.backdrop}
        onClick={onClose}
        aria-hidden="true"
        data-testid="mobile-menu-backdrop"
      />
      <div
        id="mobile-navigation-drawer"
        className={styles.drawer}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
      >
        <nav aria-label="Mobile navigation links">
          <ul className={styles.list}>
            {navLinks.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`${styles.link} ${isActive ? styles.linkActive : ''}`}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={onClose}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className={styles.actions}>
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.socialLink}
            aria-label="GitHub profile"
          >
            <GitHubIcon size={18} />
            <span>GitHub</span>
          </a>

          <a
            href={linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.socialLink}
            aria-label="LinkedIn profile"
          >
            <LinkedInIcon size={18} />
            <span>LinkedIn</span>
          </a>

          {showCvDownload ? (
            <a
              href={cvPath}
              download
              className={styles.cvButton}
              onClick={onClose}
            >
              <Download size={16} aria-hidden="true" />
              <span>Download CV</span>
            </a>
          ) : null}
        </div>
      </div>
    </>
  );
}
