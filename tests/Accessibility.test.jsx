import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import App from '../src/App.jsx';
import { profile } from '../src/data/profile.js';

describe('WCAG 2.1 AA accessibility audit across App', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  const renderFullApp = async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')));
    const view = render(<App />);

    await waitFor(() => {
      expect(
        screen.getByText(/Verified project repositories · @tharusha-sandeep/i)
      ).toBeInTheDocument();
    });

    return view;
  };

  it('exposes semantic landmarks, unique nav labels, active nav aria-current, and skip link', async () => {
    await renderFullApp();

    expect(screen.getByRole('link', { name: /Skip to content/i })).toHaveAttribute(
      'href',
      '#main-content'
    );
    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getByRole('main')).toHaveAttribute('id', 'main-content');
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();

    const navElements = screen.getAllByRole('navigation');
    const navLabels = navElements.map((nav) => nav.getAttribute('aria-label'));
    expect(navLabels).toEqual(['Primary navigation', 'Footer quick links']);

    const primaryNav = screen.getByRole('navigation', { name: /Primary navigation/i });
    const homeLink = within(primaryNav).getByRole('link', { name: 'Home' });
    expect(homeLink).toHaveAttribute('aria-current', 'location');
  });

  it('maintains valid sequential heading hierarchy with one H1 and six section H2s', async () => {
    const { container } = await renderFullApp();

    const h1Elements = screen.getAllByRole('heading', { level: 1 });
    expect(h1Elements).toHaveLength(1);
    expect(h1Elements[0]).toHaveTextContent(profile.fullName);

    const h2Elements = screen.getAllByRole('heading', { level: 2 });
    expect(h2Elements).toHaveLength(6);

    const allHeadings = Array.from(container.querySelectorAll('h1, h2, h3, h4, h5, h6'));
    let previousLevel = 0;
    allHeadings.forEach((heading) => {
      const level = Number(heading.tagName.slice(1));
      if (previousLevel > 0) {
        expect(level).toBeLessThanOrEqual(previousLevel + 1);
      }
      previousLevel = level;
    });
  });

  it('ensures accessible images, named controls, rel="noopener noreferrer", labeled inputs, and privacy', async () => {
    const { container } = await renderFullApp();

    const images = Array.from(container.querySelectorAll('img'));
    expect(images.length).toBeGreaterThanOrEqual(1);
    images.forEach((img) => {
      expect(img.getAttribute('alt')?.trim().length).toBeGreaterThan(0);
    });

    const portrait = screen.getByRole('img', { name: `Portrait of ${profile.fullName}` });
    expect(portrait).toHaveAttribute('width', '1600');
    expect(portrait).toHaveAttribute('height', '1600');
    expect(portrait).toHaveAttribute('decoding', 'async');

    const controls = Array.from(container.querySelectorAll('a[href], button'));
    controls.forEach((control) => {
      const text = control.textContent?.trim() ?? '';
      const ariaLabel = control.getAttribute('aria-label')?.trim() ?? '';
      expect(text.length > 0 || ariaLabel.length > 0).toBe(true);
    });

    const externalLinks = Array.from(container.querySelectorAll('a[target="_blank"]'));
    expect(externalLinks.length).toBeGreaterThan(0);
    externalLinks.forEach((link) => {
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    });

    const visibleInputs = Array.from(
      container.querySelectorAll('input, textarea, select')
    ).filter((el) => !el.closest('[aria-hidden="true"]'));
    expect(visibleInputs.length).toBeGreaterThanOrEqual(5);
    visibleInputs.forEach((field) => {
      const hasLabel = (field.labels?.length ?? 0) > 0;
      const hasAriaLabel = Boolean(field.getAttribute('aria-label')?.trim());
      expect(hasLabel || hasAriaLabel).toBe(true);
    });

    expect(container.textContent).not.toMatch(/\+94|\b07\d{8}\b/);
  });

  it('moves focus into MobileMenu when opened and restores focus to toggle button on Escape', async () => {
    await renderFullApp();

    const toggleButton = screen.getByRole('button', { name: /Open navigation menu/i });
    fireEvent.click(toggleButton);

    const drawer = screen.getByRole('dialog', { name: /Mobile navigation/i });
    const firstDrawerLink = within(drawer).getByRole('link', { name: 'Home' });
    expect(firstDrawerLink).toHaveFocus();

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByRole('dialog', { name: /Mobile navigation/i })).not.toBeInTheDocument();
    expect(toggleButton).toHaveFocus();
  });
});
