import { useMemo } from 'react';
import { MotionConfig } from 'motion/react';
import { profile } from './data/profile.js';
import { useActiveSection } from './hooks/useActiveSection.js';
import SkipToContent from './components/common/SkipToContent.jsx';
import ScrollProgress from './components/common/ScrollProgress.jsx';
import Navbar from './components/layout/Navbar.jsx';
import Hero from './sections/Hero.jsx';
import About from './sections/About.jsx';
import Skills from './sections/Skills.jsx';
import styles from './App.module.css';

const PLACEHOLDER_SECTIONS = [
  { id: 'experience', title: 'Work Experience', phase: 'Phase 5' },
  { id: 'projects', title: 'Featured Projects', phase: 'Phase 6' },
  { id: 'education', title: 'Education', phase: 'Phase 5' },
  { id: 'contact', title: 'Contact', phase: 'Phase 7' },
];

export default function App() {
  const sectionIds = useMemo(() => profile.navLinks.map((link) => link.id), []);
  const activeSection = useActiveSection(sectionIds);

  return (
    <MotionConfig reducedMotion="user">
      <SkipToContent />
      <ScrollProgress />
      <Navbar activeSection={activeSection} />

      <main id="main-content">
        <Hero />
        <About />
        <Skills />

        {PLACEHOLDER_SECTIONS.map((section) => (
          <section
            key={section.id}
            id={section.id}
            className={`container section ${styles.placeholderSection}`}
            aria-labelledby={`${section.id}-heading`}
          >
            <div className={`glass-surface ${styles.placeholderCard}`}>
              <span className={styles.placeholderTag}>#{section.id}</span>
              <h2 id={`${section.id}-heading`} className={styles.placeholderHeading}>
                {section.title}
              </h2>
              <p className={styles.placeholderCopy}>
                Section anchor initialized — scheduled for {section.phase}.
              </p>
            </div>
          </section>
        ))}
      </main>
    </MotionConfig>
  );
}
