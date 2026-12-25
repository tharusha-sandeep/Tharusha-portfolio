import { render, screen, within } from '@testing-library/react';
import App from '../src/App.jsx';
import { profile } from '../src/data/profile.js';

describe('App Phase 5 shell', () => {
  it('renders skip link, main landmark, real sections through Phase 5, and remaining placeholders in order', () => {
    const { container } = render(<App />);

    expect(screen.getByRole('link', { name: /Skip to content/i })).toHaveAttribute(
      'href',
      '#main-content'
    );
    expect(screen.getByRole('main')).toHaveAttribute('id', 'main-content');
    expect(
      screen.getByRole('heading', { level: 1, name: profile.fullName })
    ).toBeInTheDocument();

    const sections = Array.from(container.querySelectorAll('main > section'));
    expect(sections.map((el) => el.id)).toEqual(profile.navLinks.map((link) => link.id));

    const experienceSection = container.querySelector('section#experience');
    expect(
      within(experienceSection).getByRole('heading', { level: 2, name: /Work Experience/i })
    ).toBeInTheDocument();
    expect(within(experienceSection).getByText(/Raxwo \(Pvt\) Ltd/i)).toBeInTheDocument();

    const educationSection = container.querySelector('section#education');
    expect(
      within(educationSection).getByRole('heading', { level: 2, name: /^Education$/i })
    ).toBeInTheDocument();
    expect(within(educationSection).getByText(/SLIIT/i)).toBeInTheDocument();

    const projectsSection = container.querySelector('section#projects');
    expect(within(projectsSection).getByText(/scheduled for Phase 6/i)).toBeInTheDocument();

    const contactSection = container.querySelector('section#contact');
    expect(within(contactSection).getByText(/scheduled for Phase 7/i)).toBeInTheDocument();

    expect(container.textContent).not.toMatch(/scheduled for Phase 5/i);
  });
});
