import { fireEvent, render, screen, within } from '@testing-library/react';
import Footer from '../src/components/layout/Footer.jsx';
import BackToTop from '../src/components/common/BackToTop.jsx';
import { profile } from '../src/data/profile.js';

describe('Footer and BackToTop', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    Object.defineProperty(window, 'scrollY', { value: 0, configurable: true });
  });

  it('renders copyright, tagline, quick links, and external social links with rel="noopener noreferrer"', () => {
    render(<Footer />);

    const footer = screen.getByRole('contentinfo');
    expect(
      within(footer).getByText(new RegExp(`© 2026 ${profile.fullName}\\. All rights reserved\\.`, 'i'))
    ).toBeInTheDocument();
    expect(within(footer).getByText(profile.tagline)).toBeInTheDocument();

    ['Home', 'About', 'Projects', 'Contact'].forEach((label) => {
      const link = within(footer).getByRole('link', { name: label });
      expect(link).toHaveAttribute('href', `#${label.toLowerCase()}`);
    });

    const githubLink = within(footer).getByRole('link', { name: /GitHub profile/i });
    const linkedinLink = within(footer).getByRole('link', { name: /LinkedIn profile/i });
    expect(githubLink).toHaveAttribute('rel', 'noopener noreferrer');
    expect(linkedinLink).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('shows BackToTop after scrolling past threshold and scrolls to top on click', () => {
    const scrollToSpy = vi.fn();
    window.scrollTo = scrollToSpy;
    Object.defineProperty(window, 'scrollY', { value: 0, writable: true, configurable: true });

    render(<BackToTop threshold={400} />);

    expect(screen.queryByRole('button', { name: /Back to top/i })).not.toBeInTheDocument();

    window.scrollY = 500;
    fireEvent.scroll(window);

    const button = screen.getByRole('button', { name: /Back to top/i });
    expect(button).toBeInTheDocument();

    fireEvent.click(button);
    expect(scrollToSpy).toHaveBeenCalledWith({ top: 0, behavior: 'smooth' });
  });

  it('uses instant scroll behavior when prefers-reduced-motion is enabled', () => {
    const scrollToSpy = vi.fn();
    window.scrollTo = scrollToSpy;
    window.matchMedia = vi.fn().mockImplementation((query) => ({
      matches: query === '(prefers-reduced-motion: reduce)',
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }));
    Object.defineProperty(window, 'scrollY', { value: 450, configurable: true });

    render(<BackToTop threshold={400} />);

    fireEvent.click(screen.getByRole('button', { name: /Back to top/i }));
    expect(scrollToSpy).toHaveBeenCalledWith({ top: 0, behavior: 'auto' });
  });
});
