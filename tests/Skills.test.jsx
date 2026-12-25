import { render, screen, within } from '@testing-library/react';
import Skills from '../src/sections/Skills.jsx';
import { skillCategories } from '../src/data/skills.js';

describe('Skills section', () => {
  it('renders semantic section landmark and all 6 verified skill categories with their items', () => {
    const { container } = render(<Skills />);
    const section = container.querySelector('section#skills');

    expect(section).toBeInTheDocument();
    expect(section).toHaveAttribute('aria-labelledby', 'skills-heading');
    expect(
      screen.getByRole('heading', { level: 2, name: /Technical Stack & Core Foundations/i })
    ).toHaveAttribute('id', 'skills-heading');

    expect(skillCategories).toHaveLength(6);

    skillCategories.forEach((category) => {
      expect(
        screen.getByRole('heading', { level: 3, name: category.title })
      ).toBeInTheDocument();

      const list = screen.getByRole('list', { name: category.title });
      category.items.forEach((item) => {
        expect(within(list).getByText(item)).toBeInTheDocument();
      });
    });
  });

  it('excludes unverified technologies and fake progress bars', () => {
    const { container } = render(<Skills />);
    expect(screen.queryByText(/TypeScript/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/XGBoost/i)).not.toBeInTheDocument();
    expect(screen.queryByRole('progressbar')).not.toBeInTheDocument();
    expect(container.textContent).not.toMatch(/\d+%/);
  });
});
