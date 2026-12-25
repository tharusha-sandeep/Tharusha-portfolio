import { Briefcase, GraduationCap, Languages, MapPin } from 'lucide-react';
import { profile } from '../data/profile.js';
import { educationHistory, workExperience } from '../data/experience.js';
import SectionHeader from '../components/common/SectionHeader.jsx';
import GlassCard from '../components/common/GlassCard.jsx';
import Reveal from '../components/common/Reveal.jsx';
import styles from './About.module.css';

export default function About() {
  const internship = workExperience[0];
  const degree = educationHistory[0];

  const quickFacts = [
    {
      id: 'role',
      icon: Briefcase,
      label: 'Current Role',
      value: `${internship.title} — ${internship.organization}`,
      meta: `${internship.period} · 6 Months`,
    },
    {
      id: 'education',
      icon: GraduationCap,
      label: 'Education',
      value: 'BSc (Hons) IT — SLIIT (Kandy Uni)',
      meta: degree.period,
    },
    {
      id: 'location',
      icon: MapPin,
      label: 'Location',
      value: profile.location,
      meta: null,
    },
    {
      id: 'languages',
      icon: Languages,
      label: 'Languages',
      value: profile.spokenLanguages
        .map((item) => `${item.language} (${item.proficiency})`)
        .join(', '),
      meta: null,
    },
  ];

  return (
    <section id="about" className="container section" aria-labelledby="about-heading">
      <Reveal>
        <SectionHeader
          id="about-heading"
          eyebrow="01 / ABOUT ME"
          title="Software Engineering & Full-Stack Focus"
          subtitle="Grounded in computer science fundamentals, clean object-oriented design, and end-to-end web development."
        />
      </Reveal>

      <Reveal delay={0.08} className={styles.grid}>
        <GlassCard className={styles.narrativeCard} hoverable={false}>
          <p className={styles.paragraph}>
            I am <span className={styles.highlight}>{profile.fullName}</span>, a 4th-year{' '}
            <span className={styles.highlight}>{degree.title}</span> undergraduate at{' '}
            <span className={styles.highlight}>
              Sri Lanka Institute of Information Technology (SLIIT – Kandy Uni)
            </span>{' '}
            ({degree.period}), based in {profile.location}.
          </p>

          <p className={styles.paragraph}>
            I am joining <span className={styles.highlight}>{internship.organization}</span> as a{' '}
            <span className={styles.highlight}>{internship.title}</span> starting 28 December 2026
            for a 6-month internship, building toward a career in{' '}
            <span className={styles.highlight}>{profile.careerFocus}</span>.
          </p>

          <p className={styles.paragraph}>
            Across individual and collaborative university projects, I have worked across React.js,
            JavaScript, Python, Flask, Node.js, and Spring Boot, applying object-oriented
            programming, REST APIs, MVC architecture, and relational and NoSQL database design with
            PostgreSQL, MongoDB, and SQLite.
          </p>
        </GlassCard>

        <div className={styles.factsGrid} aria-label="Verified profile highlights">
          {quickFacts.map((fact) => {
            const IconComponent = fact.icon;
            return (
              <GlassCard key={fact.id} as="article" className={styles.factCard}>
                <div className={styles.factIcon} aria-hidden="true">
                  <IconComponent size={18} />
                </div>
                <span className={styles.factLabel}>{fact.label}</span>
                <h3 className={styles.factValue}>{fact.value}</h3>
                {fact.meta ? <p className={styles.factMeta}>{fact.meta}</p> : null}
              </GlassCard>
            );
          })}
        </div>
      </Reveal>
    </section>
  );
}
