import { render, screen, within } from '@testing-library/react';
import Education from '../src/sections/Education.jsx';

describe('Education section', () => {
  it('renders semantic section landmark and verified SLIIT degree details', () => {
    const { container } = render(<Education />);
    const section = container.querySelector('section#education');

    expect(section).toBeInTheDocument();
    expect(section).toHaveAttribute('aria-labelledby', 'education-heading');
    expect(
      screen.getByRole('heading', { level: 2, name: /^Education$/i })
    ).toHaveAttribute('id', 'education-heading');

    const timeline = screen.getByRole('list', { name: /Education timeline/i });
    expect(
      within(timeline).getByRole('heading', {
        level: 3,
        name: /Bachelor of Science \(Honours\) in Information Technology/i,
      })
    ).toBeInTheDocument();
    expect(within(timeline).getByText(/SLIIT/i)).toBeInTheDocument();
    expect(within(timeline).getByText('2023 – 2027')).toBeInTheDocument();
    expect(within(timeline).getByText('4th-Year Undergraduate')).toBeInTheDocument();
  });

  it('does not fabricate GPA or unverified awards', () => {
    const { container } = render(<Education />);
    expect(container.textContent).not.toMatch(/\bGPA\b|\bDean's List\b|\bAward\b/i);
  });
});
