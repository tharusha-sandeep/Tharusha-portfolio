import { useState } from 'react';
import { ArrowRight, Mail } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '../components/common/SocialIcons.jsx';
import { profile } from '../data/profile.js';
import { coreStack } from '../data/skills.js';
import TypingText from '../components/interactive/TypingText.jsx';
import DeveloperTerminal from '../components/interactive/DeveloperTerminal.jsx';
import ParticleField from '../components/interactive/ParticleField.jsx';
import Reveal from '../components/common/Reveal.jsx';
import styles from './Hero.module.css';

export default function Hero() {
  const [avatarFailed, setAvatarFailed] = useState(false);

  return (
    <section id="home" className={styles.hero} aria-labelledby="hero-heading">
      <div className={styles.ambientGlow} aria-hidden="true" />
      <ParticleField />

      <div className={`container ${styles.containerInner}`}>
        <div className={styles.grid}>
          <Reveal immediate delay={0} y={14} className={styles.leftColumn}>
            <div className={styles.statusBadge}>
              <span className={styles.statusDot} aria-hidden="true" />
              <span>{profile.currentRole}</span>
            </div>

            <h1 id="hero-heading" className={styles.heading}>
              {profile.fullName}
            </h1>

            <TypingText roles={profile.roles} />

            <p className={styles.bio}>{profile.bio}</p>

            <div className={styles.ctaRow}>
              <a href="#projects" className={styles.primaryCta}>
                <span>Explore Projects</span>
                <ArrowRight size={18} aria-hidden="true" />
              </a>
              <a href="#contact" className={styles.secondaryCta}>
                Contact Me
              </a>
            </div>

            <div className={styles.socialRow} aria-label="Social links">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialButton}
                aria-label="GitHub profile"
              >
                <GitHubIcon size={19} />
              </a>

              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialButton}
                aria-label="LinkedIn profile"
              >
                <LinkedInIcon size={19} />
              </a>

              <a
                href={`mailto:${profile.email}`}
                className={styles.socialButton}
                aria-label={`Email ${profile.fullName}`}
              >
                <Mail size={19} aria-hidden="true" />
              </a>
            </div>
          </Reveal>

          <Reveal immediate delay={0.08} y={14} className={styles.rightColumn}>
            <div className={styles.portraitFrame}>
              <div className={styles.portraitInner}>
                {avatarFailed ? (
                  <div
                    className={styles.portraitFallback}
                    role="img"
                    aria-label={`${profile.monogram} monogram placeholder`}
                  >
                    {profile.monogram}
                  </div>
                ) : (
                  <img
                    src={profile.avatarPath}
                    alt={`Portrait of ${profile.fullName}`}
                    width={1600}
                    height={1600}
                    decoding="async"
                    fetchPriority="high"
                    className={styles.portraitImage}
                    onError={() => setAvatarFailed(true)}
                  />
                )}
              </div>
            </div>

            <DeveloperTerminal />
          </Reveal>
        </div>

        <Reveal
          immediate
          delay={0.14}
          y={14}
          className={`glass-surface ${styles.stackBar}`}
          aria-label="Core stack"
        >
          <span className={styles.stackLabel}>Core Stack</span>
          <ul className={styles.stackList}>
            {coreStack.map((tech) => (
              <li key={tech} className={styles.stackPill}>
                {tech}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
