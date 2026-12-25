import { useMemo } from 'react';
import { MotionConfig } from 'motion/react';
import { profile } from './data/profile.js';
import { useActiveSection } from './hooks/useActiveSection.js';
import SkipToContent from './components/common/SkipToContent.jsx';
import ScrollProgress from './components/common/ScrollProgress.jsx';
import BackToTop from './components/common/BackToTop.jsx';
import Navbar from './components/layout/Navbar.jsx';
import Footer from './components/layout/Footer.jsx';
import Hero from './sections/Hero.jsx';
import About from './sections/About.jsx';
import Skills from './sections/Skills.jsx';
import Experience from './sections/Experience.jsx';
import Projects from './sections/Projects.jsx';
import Education from './sections/Education.jsx';
import Contact from './sections/Contact.jsx';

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
        <Projects />
        <Education />
        <Contact />
      </main>

      <Footer />
      <BackToTop />
    </MotionConfig>
  );
}
