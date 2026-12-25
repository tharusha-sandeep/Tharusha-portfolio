import { MotionConfig } from 'motion/react';
import { Terminal } from 'lucide-react';
import { profile } from './data/profile.js';
import { workExperience, educationHistory } from './data/experience.js';

export default function App() {
  const internship = workExperience[0];
  const degree = educationHistory[0];

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <main id="main-content" className="container section">
        <div className="glass-surface" style={{ padding: '2rem', maxWidth: '720px', marginInline: 'auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem', color: 'var(--accent-primary)' }}>
            <Terminal size={20} aria-hidden="true" />
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-sm)' }}>
              {profile.monogram} · Phase 2 Baseline Initialized
            </span>
          </div>
          <h1 style={{ fontSize: 'var(--text-h2)', marginBottom: '0.75rem' }}>{profile.fullName}</h1>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>{profile.bio}</p>
          <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-sm)' }}>
            {internship.title} — {internship.organization} ({internship.period}) · {degree.title} ({degree.period})
          </p>
        </div>
      </main>
    </MotionConfig>
  );
}
