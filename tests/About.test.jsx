import { render, screen, within } from '@testing-library/react';
import About from '../src/sections/About.jsx';
import { profile } from '../src/data/profile.js';

describe('About section', () => {
  it('renders semantic section landmark, verified internship, degree, location, and languages', () => {
    const { container } = render(<About />);
    const section = container.querySelector('section#about');

    expect(section).toBeInTheDocument();
    expect(section).toHaveAttribute('aria-labelledby', 'about-heading');

    const heading = screen.getByRole('heading', {
      level: 2,
      name: /Software Engineering & Full-Stack Focus/i,
    });
    expect(heading).toHaveAttribute('id', 'about-heading');

    const highlights = screen.getByLabelText(/Verified profile highlights/i);
    expect(within(highlights).getByText(/Software Engineering Intern — Raxwo \(Pvt\) Ltd/i)).toBeInTheDocument();
    expect(within(highlights).getByText(/Starting 28 Dec 2026 · 6 Months/i)).toBeInTheDocument();
    expect(within(highlights).getByText(/BSc \(Hons\) IT — SLIIT \(Kandy Uni\)/i)).toBeInTheDocument();
    expect(within(highlights).getByText(/2023 – 2027/)).toBeInTheDocument();
    expect(within(highlights).getByText(profile.location)).toBeInTheDocument();
    expect(within(highlights).getByText(/Sinhala \(Native\), English \(Intermediate\)/i)).toBeInTheDocument();

    expect(screen.getByText(/28 December 2026/i)).toBeInTheDocument();
  });

  it('excludes phone numbers and outdated seeking-internship copy', () => {
    const { container } = render(<About />);
    expect(container.textContent).not.toMatch(/\+94|\b07\d{8}\b/);
    expect(container.textContent).not.toMatch(/\bseeking\b/i);
  });
});
