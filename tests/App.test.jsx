import { render, screen } from '@testing-library/react';
import App from '../src/App.jsx';
import { profile } from '../src/data/profile.js';

describe('App Phase 3 shell', () => {
  it('renders skip link, main landmark, hero heading, and all 7 section anchors', () => {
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
  });
});
