import { render, screen, within } from '@testing-library/react';
import Experience from '../src/sections/Experience.jsx';

describe('Experience section', () => {
  it('renders semantic section landmark and verified Raxwo internship details', () => {
    const { container } = render(<Experience />);
    const section = container.querySelector('section#experience');

    expect(section).toBeInTheDocument();
    expect(section).toHaveAttribute('aria-labelledby', 'experience-heading');
    expect(
      screen.getByRole('heading', { level: 2, name: /Work Experience/i })
    ).toHaveAttribute('id', 'experience-heading');

    const timeline = screen.getByRole('list', { name: /Work experience timeline/i });
    expect(
      within(timeline).getByRole('heading', {
        level: 3,
        name: /Software Engineering Intern/i,
      })
    ).toBeInTheDocument();
    expect(within(timeline).getByText(/Raxwo \(Pvt\) Ltd/i)).toBeInTheDocument();
    expect(within(timeline).getByText(/Starting 28 Dec 2026/i)).toBeInTheDocument();
    expect(within(timeline).getByText('6-Month Internship')).toBeInTheDocument();
    expect(
      within(timeline).getByText(/6-month internship starting 28 December 2026\./i)
    ).toBeInTheDocument();
  });

  it('excludes phone numbers and outdated seeking-internship copy', () => {
    const { container } = render(<Experience />);
    expect(container.textContent).not.toMatch(/\+94|\b07\d{8}\b/);
    expect(container.textContent).not.toMatch(/\bseeking\b/i);
  });
});
