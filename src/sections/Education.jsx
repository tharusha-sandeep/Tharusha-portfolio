import { GraduationCap } from 'lucide-react';
import { educationHistory } from '../data/experience.js';
import SectionHeader from '../components/common/SectionHeader.jsx';
import Timeline from '../components/common/Timeline.jsx';
import Reveal from '../components/common/Reveal.jsx';
import styles from './Education.module.css';

export default function Education() {
  return (
    <section id="education" className="container section" aria-labelledby="education-heading">
      <Reveal>
        <SectionHeader
          id="education-heading"
          eyebrow="05 / EDUCATION"
          title="Education"
          subtitle="Academic foundation in Information Technology."
        />
      </Reveal>

      <div className={styles.wrapper}>
        <Timeline
          items={educationHistory}
          icon={GraduationCap}
          highlightTone="accent"
          ariaLabel="Education timeline"
        />
      </div>
    </section>
  );
}
