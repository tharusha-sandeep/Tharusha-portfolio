import { fireEvent, render, screen, within } from '@testing-library/react';
import Navbar from '../src/components/layout/Navbar.jsx';
import { profile } from '../src/data/profile.js';

describe('Navbar component', () => {
  it('renders all 7 navigation links with matching section hash hrefs', () => {
    render(<Navbar activeSection="home" />);
    const primaryNav = screen.getByRole('navigation', { name: /Primary navigation/i });

    profile.navLinks.forEach(({ id, label }) => {
      const link = within(primaryNav).getByRole('link', { name: label });
      expect(link).toHaveAttribute('href', `#${id}`);
    });
  });

  it('hides the Download CV button when showCvDownload is false', () => {
    expect(profile.showCvDownload).toBe(false);
    render(<Navbar activeSection="home" />);
    expect(screen.queryByRole('link', { name: /Download CV/i })).not.toBeInTheDocument();
  });

  it('opens and closes the mobile menu via button click, Escape key, and link click', () => {
    render(<Navbar activeSection="home" />);

    const toggleButton = screen.getByRole('button', {
      name: /Open navigation menu/i,
    });
    expect(toggleButton).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByRole('dialog', { name: /Mobile navigation/i })).not.toBeInTheDocument();

    fireEvent.click(toggleButton);

    expect(toggleButton).toHaveAttribute('aria-expanded', 'true');
    const drawer = screen.getByRole('dialog', { name: /Mobile navigation/i });
    expect(drawer).toBeInTheDocument();

    profile.navLinks.forEach(({ id, label }) => {
      const mobileLink = within(drawer).getByRole('link', { name: label });
      expect(mobileLink).toHaveAttribute('href', `#${id}`);
    });

    fireEvent.keyDown(document, { key: 'Escape' });

    expect(toggleButton).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByRole('dialog', { name: /Mobile navigation/i })).not.toBeInTheDocument();

    fireEvent.click(toggleButton);
    const reopenedDrawer = screen.getByRole('dialog', { name: /Mobile navigation/i });
    fireEvent.click(within(reopenedDrawer).getByRole('link', { name: 'Projects' }));
    expect(screen.queryByRole('dialog', { name: /Mobile navigation/i })).not.toBeInTheDocument();
  });

  it('sets rel="noopener noreferrer" on external social links and omits any phone number', () => {
    const { container } = render(<Navbar activeSection="home" />);

    const githubLink = screen.getByRole('link', { name: /GitHub profile/i });
    const linkedinLink = screen.getByRole('link', { name: /LinkedIn profile/i });

    expect(githubLink).toHaveAttribute('href', profile.githubUrl);
    expect(githubLink).toHaveAttribute('rel', 'noopener noreferrer');
    expect(linkedinLink).toHaveAttribute('href', profile.linkedinUrl);
    expect(linkedinLink).toHaveAttribute('rel', 'noopener noreferrer');
    expect(container.textContent).not.toMatch(/\+94|\b07\d{8}\b/);
  });
});
