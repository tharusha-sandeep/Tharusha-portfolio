import { render, screen, within } from '@testing-library/react';
import App from '../src/App.jsx';
import { profile } from '../src/data/profile.js';

describe('App Phase 4 shell', () => {
  it('renders skip link, main landmark, hero, About, Skills, and all 7 section anchors', () => {
    const { container } = render(<App />);

    expect(screen.getByRole('link', { name: /Skip to content/i })).toHaveAttribute(
      'href',
      '#main-content'
    );
    expect(screen.getByRole('main')).toHaveAttribute('id', 'main-content');
    expect(
      screen.getByRole('heading', { level: 1, name: profile.fullName })
    ).toBeInTheDocument();

    profile.navLinks.forEach(({ id }) => {
      expect(container.querySelector(`section#${id}`)).toBeInTheDocument();
    });

    const aboutSection = container.querySelector('section#about');
    expect(
      within(aboutSection).getByRole('heading', {
        level: 2,
        name: /Software Engineering & Full-Stack Focus/i,
      })
    ).toBeInTheDocument();

    const skillsSection = container.querySelector('section#skills');
    expect(
      within(skillsSection).getByRole('heading', {
        level: 2,
        name: /Technical Stack & Core Foundations/i,
      })
    ).toBeInTheDocument();
    expect(container.textContent).not.toMatch(/scheduled for Phase 4/i);
  });
});
