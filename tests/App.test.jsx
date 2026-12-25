import { render, screen, waitFor, within } from '@testing-library/react';
import App from '../src/App.jsx';
import { profile } from '../src/data/profile.js';

describe('App Phase 6 shell', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders skip link, main landmark, real sections through Phase 6, and final contact placeholder', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')));

    const { container } = render(<App />);

    await waitFor(() => {
      expect(
        screen.getByText(/Verified project repositories · @tharusha-sandeep/i)
      ).toBeInTheDocument();
    });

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

    const projectsSection = container.querySelector('section#projects');
    expect(
      within(projectsSection).getByRole('heading', { level: 2, name: /Featured Projects/i })
    ).toBeInTheDocument();
    expect(
      within(projectsSection).getByRole('heading', {
        level: 3,
        name: /LibraHub — Library Management System/i,
      })
    ).toBeInTheDocument();

    const contactSection = container.querySelector('section#contact');
    expect(within(contactSection).getByText(/scheduled for Phase 7/i)).toBeInTheDocument();

    expect(container.textContent).not.toMatch(/scheduled for Phase 6/i);
  });
});
