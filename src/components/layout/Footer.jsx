import { Mail } from 'lucide-react';
import { profile } from '../../data/profile.js';
import { GitHubIcon, LinkedInIcon } from '../common/SocialIcons.jsx';
import styles from './Footer.module.css';

const QUICK_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <p className={styles.copyright}>
          &copy; 2026 {profile.fullName}. All rights reserved.
        </p>

        <p className={styles.tagline}>{profile.tagline}</p>

        <div className={styles.right}>
          <nav aria-label="Footer quick links">
            <ul className={styles.quickLinks}>
              {QUICK_LINKS.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className={styles.quickLink}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.socials} aria-label="Footer social links">
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
              aria-label="GitHub profile"
            >
              <GitHubIcon size={16} />
            </a>

            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
              aria-label="LinkedIn profile"
            >
              <LinkedInIcon size={16} />
            </a>

            <a
              href={`mailto:${profile.email}`}
              className={styles.socialLink}
              aria-label={`Email ${profile.fullName}`}
            >
              <Mail size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
