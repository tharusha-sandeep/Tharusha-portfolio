import { useRef, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '../common/SocialIcons.jsx';
import { profile } from '../../data/profile.js';
import MobileMenu from './MobileMenu.jsx';
import styles from './Navbar.module.css';

export default function Navbar({ activeSection }) {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const menuButtonRef = useRef(null);

  const toggleMobileMenu = () => setIsMobileOpen((prev) => !prev);
  const closeMobileMenu = () => setIsMobileOpen(false);

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <a
          href="#home"
          className={styles.brand}
          aria-label={`${profile.fullName} — Back to top`}
        >
          <span className={styles.monogram} aria-hidden="true">
            {profile.monogram}
          </span>
          <span className={styles.wordmark}>{profile.shortName}</span>
        </a>

        <nav className={styles.pillNav} aria-label="Primary navigation">
          <ul className={styles.navList}>
            {profile.navLinks.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`${styles.navLink} ${isActive ? styles.navLinkActive : ''}`}
                    aria-current={isActive ? 'location' : undefined}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className={styles.rightActions}>
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.iconLink}
            aria-label="GitHub profile"
          >
            <GitHubIcon size={18} />
          </a>

          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.iconLink}
            aria-label="LinkedIn profile"
          >
            <LinkedInIcon size={18} />
          </a>

          {profile.showCvDownload ? (
            <a href={profile.cvPath} download className={styles.cvButton}>
              <Download size={16} aria-hidden="true" />
              <span>Download CV</span>
            </a>
          ) : null}
        </div>

        <button
          ref={menuButtonRef}
          type="button"
          className={styles.menuButton}
          onClick={toggleMobileMenu}
          aria-expanded={isMobileOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={isMobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {isMobileOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </div>

      <MobileMenu
        isOpen={isMobileOpen}
        onClose={closeMobileMenu}
        navLinks={profile.navLinks}
        activeSection={activeSection}
        githubUrl={profile.githubUrl}
        linkedinUrl={profile.linkedinUrl}
        showCvDownload={profile.showCvDownload}
        cvPath={profile.cvPath}
        triggerRef={menuButtonRef}
      />
    </header>
  );
}
