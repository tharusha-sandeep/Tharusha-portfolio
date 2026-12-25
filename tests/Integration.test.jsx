import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import App from '../src/App.jsx';
import { profile } from '../src/data/profile.js';
import { projects } from '../src/data/projects.js';
import { workExperience, educationHistory } from '../src/data/experience.js';

describe('End-to-end integration user journeys across App', () => {
  beforeEach(() => {
    window.sessionStorage.clear();
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  const renderApp = async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')));
    const view = render(<App />);

    await waitFor(() => {
      expect(
        screen.getByText(/Verified project repositories · @tharusha-sandeep/i)
      ).toBeInTheDocument();
    });

    return view;
  };

  it('verifies every internal anchor link resolves to a matching DOM element id and gates CV download', async () => {
    const { container } = await renderApp();

    const anchorLinks = Array.from(container.querySelectorAll('a[href^="#"]'));
    expect(anchorLinks.length).toBeGreaterThanOrEqual(8);

    anchorLinks.forEach((link) => {
      const targetId = link.getAttribute('href').slice(1);
      expect(targetId.length).toBeGreaterThan(0);
      expect(document.getElementById(targetId)).toBeInTheDocument();
    });

    expect(profile.showCvDownload).toBe(false);
    expect(container.querySelector('a[href*="/cv/"]')).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /Download CV/i })).not.toBeInTheDocument();
  });

  it('supports full Projects filter workflow and modal open/close via Escape', async () => {
    const { container } = await renderApp();
    const projectsSection = container.querySelector('section#projects');

    const filterGroup = within(projectsSection).getByRole('group', {
      name: /Filter projects by scope/i,
    });

    expect(within(projectsSection).getAllByRole('article')).toHaveLength(3);

    fireEvent.click(within(filterGroup).getByRole('button', { name: 'Individual' }));
    expect(within(projectsSection).getAllByRole('article')).toHaveLength(1);
    expect(
      within(projectsSection).getByRole('heading', { level: 3, name: projects[0].title })
    ).toBeInTheDocument();

    fireEvent.click(within(filterGroup).getByRole('button', { name: 'Team' }));
    expect(within(projectsSection).getAllByRole('article')).toHaveLength(2);

    fireEvent.click(within(filterGroup).getByRole('button', { name: 'All' }));
    expect(within(projectsSection).getAllByRole('article')).toHaveLength(3);

    const detailButtons = within(projectsSection).getAllByRole('button', {
      name: /View Details/i,
    });
    fireEvent.click(detailButtons[1]);

    const dialog = screen.getByRole('dialog');
    expect(within(dialog).getByRole('heading', { name: /Team Context/i })).toBeInTheDocument();
    expect(within(dialog).getByRole('heading', { name: /My Contributions/i })).toBeInTheDocument();

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('executes interactive DeveloperTerminal commands synced with src/data and clears cleanly', async () => {
    await renderApp();

    const terminalRegion = screen.getByRole('region', {
      name: /Developer terminal profile preview/i,
    });
    const input = within(terminalRegion).getByLabelText(/Developer terminal command input/i);
    const form = input.closest('form');

    const submit = (cmd) => {
      fireEvent.change(input, { target: { value: cmd } });
      fireEvent.submit(form);
    };

    submit('help');
    expect(within(terminalRegion).getByText(/Available commands:/i)).toBeInTheDocument();

    submit('projects');
    expect(
      within(terminalRegion).getByText((content) => content.includes(projects[2].repoUrl))
    ).toBeInTheDocument();

    submit('experience');
    expect(
      within(terminalRegion).getByText((content) =>
        content.includes(`${workExperience[0].title} — ${workExperience[0].organization}`)
      )
    ).toBeInTheDocument();

    submit('education');
    expect(
      within(terminalRegion).getByText((content) =>
        content.includes(educationHistory[0].organization)
      )
    ).toBeInTheDocument();

    submit('contact');
    expect(
      within(terminalRegion).getByText((content) => content.includes(profile.email))
    ).toBeInTheDocument();

    submit('clear');
    expect(within(terminalRegion).getByText(/Terminal cleared\./i)).toBeInTheDocument();
  });

  it('validates Contact form, copies email, and submits cleanly via mailto handoff', async () => {
    const assignSpy = vi.fn();
    vi.stubGlobal('location', { ...window.location, assign: assignSpy });

    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    });

    const { container } = await renderApp();
    const contactSection = container.querySelector('section#contact');

    fireEvent.click(within(contactSection).getByRole('button', { name: /Copy email address/i }));
    await waitFor(() => {
      expect(writeText).toHaveBeenCalledWith(profile.email);
      expect(
        within(contactSection).getByText(/Email copied to clipboard\./i)
      ).toBeInTheDocument();
    });

    fireEvent.click(within(contactSection).getByRole('button', { name: /Send Message/i }));
    expect(within(contactSection).getByText(/Please enter your name\./i)).toBeInTheDocument();
    expect(assignSpy).not.toHaveBeenCalled();

    fireEvent.change(within(contactSection).getByLabelText(/^Name$/i), {
      target: { value: 'Hiring Manager' },
    });
    fireEvent.change(within(contactSection).getByLabelText(/^Email$/i), {
      target: { value: 'hiring@company.com' },
    });
    fireEvent.change(within(contactSection).getByLabelText(/^Subject$/i), {
      target: { value: 'Software Engineering Inquiry' },
    });
    fireEvent.change(within(contactSection).getByLabelText(/^Message$/i), {
      target: { value: 'Interested in connecting about full-stack software engineering work.' },
    });

    fireEvent.click(within(contactSection).getByRole('button', { name: /Send Message/i }));

    expect(assignSpy).toHaveBeenCalledTimes(1);
    expect(assignSpy.mock.calls[0][0]).toContain(`mailto:${profile.email}?subject=`);
    expect(
      within(contactSection).getByText(/Your email client has been prepared with your message\./i)
    ).toBeInTheDocument();
  });
});
