import { Code2, Cpu, Database, Layout, Server, Wrench } from 'lucide-react';
import { skillCategories } from '../data/skills.js';
import SectionHeader from '../components/common/SectionHeader.jsx';
import GlassCard from '../components/common/GlassCard.jsx';
import Reveal from '../components/common/Reveal.jsx';
import styles from './Skills.module.css';

const SKILL_ICON_MAP = {
  Code2,
  Layout,
  Server,
  Database,
  Cpu,
  Wrench,
};

export default function Skills() {
  return (
    <section id="skills" className="container section" aria-labelledby="skills-heading">
      <Reveal>
        <SectionHeader
          id="skills-heading"
          eyebrow="02 / TECHNICAL SKILLS"
          title="Technical Stack & Core Foundations"
          subtitle="Languages, frameworks, databases, and software engineering practices verified across academic and project work."
        />
      </Reveal>

      <div className={styles.grid}>
        {skillCategories.map((category, index) => {
          const IconComponent = SKILL_ICON_MAP[category.icon] ?? Code2;
          return (
            <Reveal key={category.id} delay={index * 0.05}>
              <GlassCard as="article" className={styles.card}>
                <div className={styles.cardHeader}>
                  <div className={styles.iconBox} aria-hidden="true">
                    <IconComponent size={20} />
                  </div>
                  <h3 className={styles.cardTitle}>{category.title}</h3>
                </div>

                <ul className={styles.pillList} aria-label={category.title}>
                  {category.items.map((skill) => (
                    <li key={skill} className={styles.skillPill}>
                      {skill}
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
