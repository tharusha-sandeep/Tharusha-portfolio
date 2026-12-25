import { fireEvent, render, screen, within } from '@testing-library/react';
import Hero from '../src/sections/Hero.jsx';
import { profile } from '../src/data/profile.js';
import { coreStack } from '../src/data/skills.js';

describe('Hero section', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders verified name, status badge, bio, portrait image, core stack, and terminal preview', () => {
    const { container } = render(<Hero />);

    expect(
      screen.getByRole('heading', { level: 1, name: profile.fullName })
    ).toBeInTheDocument();
    expect(screen.getAllByText(profile.bio).length).toBeGreaterThanOrEqual(1);

    const portrait = screen.getByRole('img', {
      name: `Portrait of ${profile.fullName}`,
    });
    expect(portrait).toHaveAttribute('src', profile.avatarPath);

    const stackRegion = screen.getByLabelText(/Core stack/i);
    coreStack.forEach((tech) => {
      expect(within(stackRegion).getByText(tech)).toBeInTheDocument();
    });

    const terminalRegion = screen.getByRole('region', {
      name: /Developer terminal profile preview/i,
    });
    expect(within(terminalRegion).getByText('tharusha@portfolio:~')).toBeInTheDocument();
    expect(within(terminalRegion).getAllByText('whoami').length).toBeGreaterThanOrEqual(1);
    expect(within(terminalRegion).getAllByText('about').length).toBeGreaterThanOrEqual(1);
    expect(within(terminalRegion).getAllByText('skills').length).toBeGreaterThanOrEqual(1);
    expect(within(terminalRegion).getByText(/Software Engineering Intern @ Raxwo \(Pvt\) Ltd/i)).toBeInTheDocument();

    expect(container.textContent).not.toMatch(/\+94|\b07\d{8}\b/);
  });

  it('sets rel="noopener noreferrer" on external social links and configures email CTA', () => {
    render(<Hero />);

    const githubLink = screen.getByRole('link', { name: /GitHub profile/i });
    const linkedinLink = screen.getByRole('link', { name: /LinkedIn profile/i });
    const emailLink = screen.getByRole('link', { name: new RegExp(`Email ${profile.fullName}`, 'i') });

    expect(githubLink).toHaveAttribute('rel', 'noopener noreferrer');
    expect(linkedinLink).toHaveAttribute('rel', 'noopener noreferrer');
    expect(emailLink).toHaveAttribute('href', `mailto:${profile.email}`);
  });

  it('falls back to the TR monogram when the portrait image fails to load', () => {
    render(<Hero />);

    const portrait = screen.getByRole('img', {
      name: `Portrait of ${profile.fullName}`,
    });
    fireEvent.error(portrait);

    expect(
      screen.getByRole('img', { name: /TR monogram placeholder/i })
    ).toHaveTextContent(profile.monogram);
  });

  it('keeps the static primary role visible when prefers-reduced-motion is enabled', () => {
    window.matchMedia = vi.fn().mockImplementation((query) => ({
      matches: query === '(prefers-reduced-motion: reduce)',
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }));

    render(<Hero />);
    expect(screen.getByLabelText(profile.roles[0])).toBeInTheDocument();
  });
});
