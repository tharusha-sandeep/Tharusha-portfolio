import { render, screen, waitFor, within } from '@testing-library/react';
import App from '../src/App.jsx';
import { profile } from '../src/data/profile.js';

describe('App Phase 7 complete shell', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders skip link, main landmark, all 7 completed sections, and footer with zero placeholders', async () => {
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

    const contactSection = container.querySelector('section#contact');
    expect(
      within(contactSection).getByRole('heading', { level: 2, name: /Get In Touch/i })
    ).toBeInTheDocument();

    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
    expect(container.textContent).not.toMatch(/Section anchor initialized|scheduled for Phase/i);
  });
});
