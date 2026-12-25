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
import Experience from './sections/Experience.jsx';
import Education from './sections/Education.jsx';
import styles from './App.module.css';

function PlaceholderSection({ id, title, phase }) {
  return (
    <section
      id={id}
      className={`container section ${styles.placeholderSection}`}
      aria-labelledby={`${id}-heading`}
    >
      <div className={`glass-surface ${styles.placeholderCard}`}>
        <span className={styles.placeholderTag}>#{id}</span>
        <h2 id={`${id}-heading`} className={styles.placeholderHeading}>
          {title}
        </h2>
        <p className={styles.placeholderCopy}>
          Section anchor initialized — scheduled for {phase}.
        </p>
      </div>
    </section>
  );
}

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
        <Experience />
        <PlaceholderSection id="projects" title="Featured Projects" phase="Phase 6" />
        <Education />
        <PlaceholderSection id="contact" title="Contact" phase="Phase 7" />
      </main>
    </MotionConfig>
  );
}
