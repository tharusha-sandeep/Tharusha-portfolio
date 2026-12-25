import { Briefcase } from 'lucide-react';
import { workExperience } from '../data/experience.js';
import SectionHeader from '../components/common/SectionHeader.jsx';
import Timeline from '../components/common/Timeline.jsx';
import Reveal from '../components/common/Reveal.jsx';
import styles from './Experience.module.css';

export default function Experience() {
  return (
    <section id="experience" className="container section" aria-labelledby="experience-heading">
      <Reveal>
        <SectionHeader
          id="experience-heading"
          eyebrow="03 / EXPERIENCE"
          title="Work Experience"
          subtitle="Industry internship and engineering track."
        />
      </Reveal>

      <div className={styles.wrapper}>
        <Timeline
          items={workExperience}
          icon={Briefcase}
          highlightTone="online"
          ariaLabel="Work experience timeline"
        />
      </div>
    </section>
  );
}
